const { whisperLanguage, spokenStop } = require("./languages");
const { cleanTranscript, local } = require("./commands");
const { soundsLike } = require("./accents");
const { translate } = require("./i18n");
const { isLoopback } = require("./gateway-url");
// The only configurable part of a local endpoint is its TCP port. Never follow
// redirects, send API credentials or route local requests through a hosted fallback.
const ports = {
  studio: 8080,
  whisper: 8178,
  minicpm: 9060,
  ollama: 11434,
  lmstudio: 1234,
};
function endpoint(name, env = process.env) {
  if (!Object.hasOwn(ports, name)) throw Error("Unknown local service.");
  const port =
    env["POUNCE_" + name.toUpperCase() + "_PORT"] || String(ports[name]);
  if (!/^[1-9]\d{0,4}$/.test(port) || Number(port) > 65535)
    throw Error("Invalid local port for " + name + ".");
  return "http://127.0.0.1:" + port;
}
// The speech server packaged with Pounce. Without it, people run their own.
let packaged = null;
function usePackagedWhisper(server) {
  packaged = server;
}
function canPreviewSpeech(intervalMs) {
  // The packaged server transcribes silence at startup. Use its time until
  // a real clip gives us a better estimate. Keep neither clip.
  return (packaged?.inferenceMs ?? 0) < intervalMs;
}
class WhisperUnavailable extends Error {
  constructor(
    text = "The service at {url} did not report ready. Check the whisper-server port and model.",
  ) {
    super(translate("en", text, { url: endpoint("whisper") }));
    this.text = text;
  }
}
const probeTimeout = 3000;
const loadTimeout = 120000;
// Room for 20 screenshots and the instructions. Without it, a server can
// reserve a model's full length, such as 262144, and move half the model off the
// graphics card.
const contextLength = 32768;
async function get(
  service,
  path,
  request = fetch,
  signal,
  data,
  timeout = probeTimeout,
) {
  const url = endpoint(service) + path;
  const res = await request(url, {
    ...(data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : {}),
    redirect: "error",
    signal: AbortSignal.any([
      AbortSignal.timeout(timeout),
      ...(signal ? [signal] : []),
    ]),
  });
  if (!res.ok) {
    if (service === "whisper") throw new WhisperUnavailable();
    throw Error(service + " returned " + res.status);
  }
  return res.json();
}
function localModel(model) {
  return (
    typeof model === "string" &&
    /^[\w][\w.:/-]{0,159}$/.test(model) &&
    !/(?:^|[-:/.])cloud(?:$|[:/.-])/i.test(model)
  );
}
// Whether an address someone entered is Ollama's or LM Studio's own on this
// computer. Their OpenAI-compatible route can't set the context length. See
// local-vision.js.
function serviceHere(root, model) {
  if (!localModel(model)) return null;
  try {
    const { protocol, hostname, port, pathname } = new URL(root);
    if (
      protocol !== "http:" ||
      !isLoopback(hostname) ||
      !/^\/v1\/?$/.test(pathname)
    )
      return null;
    return (
      ["ollama", "lmstudio"].find(
        (name) => port === new URL(endpoint(name)).port,
      ) ?? null
    );
  } catch {
    return null;
  }
}
function studioId(id) {
  return (
    typeof id === "string" &&
    /^[\p{L}\p{N}][\p{L}\p{N} ._+:()/-]{0,159}$/u.test(id)
  );
}
async function studioModel(request = fetch, signal) {
  const fail =
    "Load a vision model in MonstarX Studio and check its local API on " +
    endpoint("studio") +
    ".";
  const data = await get("studio", "/v1/models", request, signal).catch(() => {
    throw Error(fail);
  });
  const entry = Array.isArray(data?.data) ? data.data[0] : null;
  if (entry?.owned_by !== "monstarx-studio" || !studioId(entry.id))
    throw Error(fail);
  if (entry.capabilities?.vision === false)
    throw Error(
      "This Studio model can’t see the screen. For Qwen4, choose 10 GB Memory Saver or turn it off.",
    );
  return entry.id;
}
async function verifyOllama(model, request = fetch, signal) {
  if (!localModel(model))
    throw Error("Choose a locally installed Ollama model.");
  const info = await get("ollama", "/api/show", request, signal, {
    model,
  }).catch(() => {
    throw Error(
      "Start Ollama and install " + model + " before sending a screenshot.",
    );
  });
  if (info?.remote_host || info?.remote_model)
    throw Error("Ollama cloud models are disabled in local mode.");
  if (
    !Array.isArray(info?.capabilities) ||
    !info.capabilities.includes("vision")
  )
    throw Error("Choose an installed Ollama model with vision support.");
}
// The models that Ollama or LM Studio says can't see pictures. Asking loads
// nothing. No answer about a model isn't a no.
async function blindModels(service, ids, request = fetch) {
  const signal = AbortSignal.timeout(probeTimeout);
  const blind = (capabilities) =>
    Array.isArray(capabilities)
      ? !capabilities.includes("vision")
      : capabilities?.vision === false;
  if (service === "lmstudio") {
    const list = await get(service, "/api/v1/models", request, signal).catch(
      () => {},
    );
    const models = Array.isArray(list?.models) ? list.models : [];
    return models.filter((m) => blind(m?.capabilities)).map((m) => m.key);
  }
  const asked = await Promise.all(
    ids.map((model) =>
      get(service, "/api/show", request, signal, { model }).then(
        (info) => blind(info?.capabilities) && model,
        () => false,
      ),
    ),
  );
  return asked.filter(Boolean);
}
// LM Studio would load the model by itself on the first request, with whatever
// length it was last given. One that is loaded already stays as it is.
async function prepareLMStudio(model, request = fetch, signal) {
  const list = await get("lmstudio", "/api/v1/models", request, signal).catch(
    (error) => {
      signal?.throwIfAborted();
      // Before 0.4 it had no such list. The request itself still works.
      if (error.message === "lmstudio returned 404") return null;
      throw Error(
        "Start the local server in LM Studio before sending a screenshot.",
      );
    },
  );
  if (!Array.isArray(list?.models)) return {};
  const found = list.models.find(
    (m) =>
      m?.key === model || m?.loaded_instances?.some(({ id }) => id === model),
  );
  if (!found) throw Error("Choose a model that is installed in LM Studio.");
  if (found.capabilities?.vision !== true)
    throw Error("Choose an LM Studio model with vision support.");
  // Thinking would use up the room for the reply.
  const settings = found.capabilities.reasoning?.allowed_options?.includes(
    "off",
  )
    ? { reasoning_effort: "none" }
    : {};
  if (found.loaded_instances?.length) return settings;
  await get(
    "lmstudio",
    "/api/v1/models/load",
    request,
    signal,
    {
      model,
      context_length: Math.min(
        contextLength,
        found.max_context_length || contextLength,
      ),
    },
    loadTimeout,
  ).catch(() => {
    signal?.throwIfAborted();
    throw Error("LM Studio couldn’t load this model. Try a smaller one.");
  });
  return settings;
}
// Load the model while someone types, so it's there when they press Enter. This
// sends no words and no picture.
async function warmModel(mode, model, request = fetch) {
  if (mode === "lmstudio") return prepareLMStudio(model, request);
  if (mode !== "ollama") return;
  await verifyOllama(model, request);
  const options = { num_ctx: contextLength };
  const body = { model, options };
  await get("ollama", "/api/generate", request, undefined, body, loadTimeout);
}
async function ready(name, request = fetch, signal) {
  if (name === "whisper" && packaged) {
    // Never look for another speech server when this installation is damaged.
    if (packaged.incomplete)
      throw new WhisperUnavailable(
        "Part of Pounce’s voice is missing. Install Pounce again to use it. You can still type.",
      );
    const url = await packaged.start().catch(() => {
      throw new WhisperUnavailable(
        "Voice couldn’t start. Try again, or reopen Pounce. You can still type.",
      );
    });
    signal?.throwIfAborted();
    return url;
  }
  const health = await get(name, "/health", request, signal).catch((error) => {
    if (name !== "whisper") return null;
    signal?.throwIfAborted();
    if (error instanceof WhisperUnavailable) throw error;
    if (error instanceof SyntaxError) throw new WhisperUnavailable();
    throw new WhisperUnavailable(
      error.name === "TimeoutError"
        ? "whisper-server at {url} timed out. Wait for the model to load, then refresh."
        : "Cannot reach whisper-server at {url}. Start it on this computer. You can still type.",
    );
  });
  if (name === "whisper") {
    if (health?.status !== "ok") throw new WhisperUnavailable();
    return;
  }
  if (
    health?.status !== "ok" ||
    (name === "minicpm" &&
      (health.engine !== "comni" ||
        // Studio marks a server that only listens on this computer.
        !Object.entries(health).some(
          ([key, value]) => key.endsWith("_local") && value === true,
        )))
  ) {
    throw Error(
      "Start Studio’s loopback-only MiniCPM server on " +
        endpoint(name) +
        " first. See the local setup guide.",
    );
  }
}
// Only probe metadata when someone asks for a local recommendation. Listing
// tags alone cannot tell us whether a model is installed and vision-capable.
async function localSetup(request = fetch) {
  const [ollama, studio, speech] = await Promise.all([
    discover("ollama", request, false),
    discover("studio", request, false),
    whisperReady(request),
  ]);
  const preferred = ["qwen3-vl:2b-instruct", "qwen3-vl:4b-instruct"];
  const tags = [
    ...new Set([
      ...preferred.filter((id) => ollama.models.includes(id)),
      ...ollama.models,
    ]),
  ];
  // Keep the original concurrency and time budget across all batches.
  const deadline = AbortSignal.timeout(probeTimeout);
  const batchSize = 4;
  let model;
  for (let i = 0; i < tags.length && !deadline.aborted; i += batchSize) {
    const batch = tags.slice(i, i + batchSize);
    const checked = await Promise.allSettled(
      batch.map((id) => verifyOllama(id, request, deadline)),
    );
    model = batch.find((_, i) => checked[i].status === "fulfilled");
    if (model) break;
  }
  return {
    speech,
    ollama: model || "",
    studio: studio.models[0] || "",
  };
}
function whisperReady(request) {
  return ready("whisper", request).then(
    () => true,
    () => false,
  );
}
async function discover(provider, request = fetch, checkSpeech = true) {
  if (!["ollama", "studio", "minicpm"].includes(provider))
    throw Error("Unknown local provider.");
  const speech = provider !== "minicpm" && checkSpeech && whisperReady(request);
  const result = { models: [], error: "" };
  try {
    if (provider === "studio") result.models = [await studioModel(request)];
    else if (provider === "ollama") {
      const list = await get("ollama", "/api/tags", request);
      const models = Array.isArray(list?.models) ? list.models : [];
      result.models = models
        .filter(
          (m) =>
            m &&
            typeof m === "object" &&
            localModel(m.name) &&
            !m.remote_host &&
            !m.remote_model,
        )
        .map((m) => m.name);
      if (!result.models.length)
        result.error = "Install a local vision model in Ollama.";
    } else await ready("minicpm", request);
  } catch (e) {
    result.error =
      provider === "ollama"
        ? "Start Ollama to list installed models."
        : e.message;
  }
  return {
    ...result,
    speech: provider === "minicpm" ? !result.error : await speech,
  };
}
// Short utterances in these scripts are prone to homophones and romanization.
// Use nouns only. An echoed hint must never be an executable command. Words of
// one language pull a clip towards it, so they only go with that language.
const vocabulary = {
  en: "Chrome, Gmail, Google Docs, Excel, Slack, YouTube, Spotify, browser, tab, window, folder, desktop, spreadsheet, document, calendar, settings, button, workflow.",
  ar: "الحاسوب، الآلة الحاسبة، المتصفح، البريد، الإعدادات، التقويم.",
  hi: "डेस्कटॉप, कैलकुलेटर, ब्राउज़र, ईमेल, सेटिंग्स, कैलेंडर।",
  ja: "デスクトップ、電卓、ブラウザ、メール、設定、カレンダー。",
  ko: "데스크톱, 계산기, 브라우저, 메일, 설정, 달력.",
};
// A request that hit its own deadline, not a turn the person cancelled.
// The message reports the limit, so it can't drift from the timer.
function timeoutError(error, signal, ms, text, tr) {
  if (error?.name !== "TimeoutError" || signal?.aborted) return error;
  const values = { seconds: ms / 1000 };
  return Error(tr ? tr(text, values) : translate("en", text, values), {
    cause: error,
  });
}
const whisperTimeout = 30000;
// Whisper normally encodes up to 30 seconds, even for a short command.
// Keep the whole clip plus at least 512 positions of padding on slower
// machines. Only shorten the bundled server's window for our mono PCM16.
function speechWindow(audio) {
  if (
    audio.length <= 44 ||
    audio.toString("latin1", 0, 4) !== "RIFF" ||
    audio.toString("latin1", 8, 16) !== "WAVEfmt " ||
    audio.readUInt32LE(16) !== 16 ||
    audio.readUInt16LE(20) !== 1 ||
    audio.readUInt16LE(22) !== 1 ||
    audio.readUInt32LE(24) !== 16000 ||
    audio.readUInt16LE(34) !== 16 ||
    audio.toString("latin1", 36, 40) !== "data" ||
    audio.readUInt32LE(40) !== audio.length - 44
  )
    return;
  // One position per 20 ms at 16 kHz.
  const positions = Math.max(896, Math.ceil((audio.length - 44) / 640) + 512);
  if (positions < 1500) return String(positions);
}
// Half that window reads a clip in half the time and still gets a whole command
// right, but it garbles names and longer sentences. Try it on clips of up to
// three seconds, and only believe a command without free words, or Stop.
const quickWindow = "512";
const fixed = ["scroll", "press", "open", "copy_region"];
const isQuick = (audio) => audio.length - 44 <= 3 * 32000;
// The languages this computer is set to, as Whisper names them.
let own = [];
function expectLanguages(tags) {
  const known = tags.map((tag) => whisperLanguage(tag.split("-")[0]));
  own = [...new Set(known)].filter((token) => token && token !== "auto");
}
// The small model easily takes a short request for another language: it hears
// Polish in "Abre Chrome". So this computer's own languages count for ten times
// as much, and English for three times, since most apps have English names. On
// an English computer that would drown out every other language.
function likeliest(odds) {
  const weighed = own.some((token) => token !== "en");
  const weight = (token) =>
    !weighed ? 1 : token === "en" ? 3 : own.includes(token) ? 10 : 1;
  let best = null,
    most = 0;
  for (const [token, odd] of Object.entries(odds ?? {}))
    if (odd * weight(token) > most) {
      best = token;
      most = odd * weight(token);
    }
  return best;
}
const command = (text) => !!(local(text) || soundsLike(text));
async function transcribe(wav, request, signal, language, tr) {
  const token = whisperLanguage(language);
  if (!token)
    throw Error(
      "Whisper has no speech model for this language. Type a command or choose another connection.",
    );
  // Start the server before the time limit for this clip begins.
  const server = packaged;
  const url = server
    ? await ready("whisper", request, signal)
    : endpoint("whisper");
  const audio = Buffer.from(wav.split(",")[1], "base64");
  const window = server?.slow && speechWindow(audio);
  async function read(spoken, report, size = window) {
    const form = new FormData();
    form.append(
      "file",
      new Blob([audio], { type: "audio/wav" }),
      "command.wav",
    );
    if (size) form.append("audio_ctx", size);
    // Unsure about such a short window, Whisper guesses again up to five times.
    // That takes far longer than the longer window, and hears no better.
    if (size === quickWindow) form.append("temperature_inc", "0");
    form.append("response_format", report ? "verbose_json" : "json");
    form.append("temperature", "0");
    form.append("language", spoken);
    form.append("translate", "false");
    const hint = vocabulary[spoken];
    if (hint) form.append("prompt", hint);
    const requestSignal = AbortSignal.any([
      signal,
      AbortSignal.timeout(whisperTimeout),
    ]);
    const timeout = (error) => {
      if (server && !signal.aborted && error?.name === "TimeoutError") {
        server.inferenceMs = whisperTimeout;
        server.slow = true;
      }
      return timeoutError(
        error,
        signal,
        whisperTimeout,
        "Local Whisper took more than {seconds} seconds. Try a shorter command or a smaller Whisper model.",
        tr,
      );
    };
    const res = await request(url + "/inference", {
      method: "POST",
      body: form,
      redirect: "error",
      signal: requestSignal,
    }).catch((error) => {
      if (error.message === "fetch failed")
        throw Error(
          server
            ? "Voice stopped unexpectedly. Try again."
            : "Local Whisper disconnected. Restart whisper-server and try again.",
        );
      throw timeout(error);
    });
    if (requestSignal.aborted) throw timeout(requestSignal.reason);
    if (!res.ok)
      throw Error("Local speech recognition failed. Check whisper-server.");
    const data = await res.json().catch((error) => {
      if (requestSignal.aborted || error?.name === "TimeoutError")
        throw timeout(requestSignal.reason ?? error);
      throw Error("Local speech recognition failed. Check whisper-server.");
    });
    if (requestSignal.aborted) throw timeout(requestSignal.reason);
    if (typeof data?.text !== "string")
      throw Error("Missing local transcript.");
    // A longer request can come back in several lines.
    const line = data.text.replace(/\s+/g, " ");
    const trimmed = cleanTranscript(line, language);
    const empty =
      (hint && hint.replace(/[.。]+$/u, "") === trimmed) ||
      /^(?:\[.*\]|\(.*\)|♪.*|you|thank you|thanks for watching)$/i.test(
        trimmed,
      );
    return { text: empty ? "" : trimmed, odds: data.language_probabilities };
  }
  const started = performance.now();
  let text;
  if (window && isQuick(audio)) {
    const spoken = token === "auto" ? (server.spoken ?? own[0] ?? "en") : token;
    const quick = await read(spoken, false, quickWindow);
    const english = token === "auto" || token === "en";
    if (
      fixed.includes(local(quick.text, language)?.action) ||
      spokenStop(quick.text) ||
      (english && soundsLike(quick.text))
    )
      text = quick.text;
  }
  if (text !== undefined) {
    // The quick reading was enough.
  } else if (server && token === "auto") {
    // Whisper can write one language and say how likely each one is, for the
    // same work as finding the language first. Start with the one that was
    // spoken last, and read again only if it was another.
    const guess = server.spoken ?? own[0] ?? "en";
    const first = await read(guess, true);
    // With an accent, the odds can name the speaker's first language. A whole
    // command in the words settles it.
    const spoken = command(first.text) ? guess : likeliest(first.odds);
    text =
      spoken === guess
        ? first.text
        : (await read(spoken ?? "auto", false)).text;
    if (text && spoken) server.spoken = spoken;
  } else ({ text } = await read(token, false));
  if (server) {
    server.inferenceMs = performance.now() - started;
    // How long a shortened clip takes says nothing about a full one.
    if (!window) server.slow = server.inferenceMs >= 300;
  }
  return (token === "auto" || token === "en") && !local(text, language)
    ? (soundsLike(text) ?? text)
    : text;
}
module.exports = {
  WhisperUnavailable,
  usePackagedWhisper,
  expectLanguages,
  canPreviewSpeech,
  studioId,
  endpoint,
  localModel,
  serviceHere,
  prepareLMStudio,
  warmModel,
  contextLength,
  ready,
  whisperReady,
  discover,
  localSetup,
  studioModel,
  verifyOllama,
  blindModels,
  transcribe,
  timeoutError,
};
