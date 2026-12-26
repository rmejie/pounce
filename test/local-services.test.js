const test = require("node:test");
const assert = require("node:assert/strict");
const {
  studioModel,
  verifyOllama,
  discover,
  transcribe,
} = require("../app/local-services");

const ok = (data) => ({ ok: true, json: async () => data });
const wav = "data:audio/wav;base64,UklGRg==";

test("studioModel and verifyOllama reject JSON null and non-array metadata cleanly", async () => {
  await assert.rejects(
    studioModel(async () => ok(null)),
    /MonstarX Studio/,
  );
  await assert.rejects(
    studioModel(async () => ok({ data: "bad" })),
    /MonstarX Studio/,
  );
  await assert.rejects(
    verifyOllama("qwen3-vl:2b", async () => ok(null)),
    /vision support/,
  );
  await assert.rejects(
    verifyOllama("qwen3-vl:2b", async () => ok({ capabilities: "vision" })),
    /vision support/,
  );
});

test("discover skips null or malformed Ollama model entries instead of failing discovery", async () => {
  const result = await discover(
    "ollama",
    async () =>
      ok({
        models: [
          null,
          { name: 123 },
          { name: "qwen3-vl:2b-instruct" },
          { name: "remote-tag", remote_host: "https://example.com" },
        ],
      }),
    false,
  );
  assert.equal(result.error, "");
  assert.deepEqual(result.models, ["qwen3-vl:2b-instruct"]);

  const nonArray = await discover(
    "ollama",
    async () => ok({ models: "bad" }),
    false,
  );
  assert.deepEqual(nonArray.models, []);
  assert.match(nonArray.error, /Install a local vision model/);
});

test("transcribe reports clean errors on JSON null and non-JSON 200 responses", async () => {
  await assert.rejects(
    transcribe(wav, async () => ok(null), new AbortController().signal, "en"),
    /Missing local transcript/,
  );
  await assert.rejects(
    transcribe(
      wav,
      async () => ({
        ok: true,
        json: async () => {
          throw new SyntaxError("Unexpected token <");
        },
      }),
      new AbortController().signal,
      "en",
    ),
    /Local speech recognition failed/,
  );
});

test("transcribe explains a Whisper timeout instead of the abort message", async () => {
  const timedOut = async () => {
    throw new DOMException(
      "The operation was aborted due to timeout",
      "TimeoutError",
    );
  };
  await assert.rejects(
    transcribe(wav, timedOut, new AbortController().signal, "en"),
    /Local Whisper took more than 30 seconds/,
  );
});

test("Whisper can time out while reading the response body", async () => {
  const request = async () => ({
    ok: true,
    async json() {
      throw new DOMException("deadline", "TimeoutError");
    },
  });
  await assert.rejects(
    transcribe(wav, request, new AbortController().signal, "en"),
    /Local Whisper took more than 30 seconds/,
  );
});

test("an expired Whisper request cannot return a command even when the body resolves", async (t) => {
  const original = AbortSignal.timeout;
  let deadline;
  t.mock.method(AbortSignal, "timeout", (ms) =>
    ms === 30000 ? deadline.signal : original(ms),
  );
  for (const phase of ["headers", "body"]) {
    deadline = new AbortController();
    const expire = () =>
      deadline.abort(new DOMException("deadline", "TimeoutError"));
    let reads = 0;
    const request = async () => {
      if (phase === "headers") expire();
      return {
        ok: true,
        async json() {
          reads++;
          if (phase === "body") expire();
          return { text: "Scroll down." };
        },
      };
    };
    await assert.rejects(
      transcribe(wav, request, new AbortController().signal, "en"),
      /Local Whisper took more than 30 seconds/,
    );
    assert.equal(reads, phase === "headers" ? 0 : 1);
  }
});

test("transcribe keeps the original error when the caller cancelled", async () => {
  const controller = new AbortController();
  controller.abort();
  const timedOut = new DOMException(
    "The operation was aborted due to timeout",
    "TimeoutError",
  );
  await assert.rejects(
    transcribe(
      wav,
      async () => {
        throw timedOut;
      },
      controller.signal,
      "en",
    ),
    (error) => error === timedOut,
  );
});

test("the English hint has no commands in it and never affects another language", async () => {
  const { LocalCommands } = require("../app/commands");
  const hints = {};
  for (const language of ["en", "en-GB", "auto", "es"])
    await transcribe(
      wav,
      async (_, { body }) => {
        hints[language] = body.get("prompt");
        return ok({ text: "Scroll down" });
      },
      new AbortController().signal,
      language,
    );
  assert.match(hints.en, /tab, window/);
  // Without this word "Run workflow daily report" becomes one made-up name.
  assert.match(hints.en, /workflow/);
  assert.equal(hints.auto, null);
  assert.equal(hints.es, null);
  const commands = new LocalCommands();
  for (const noun of [hints.en, ...hints.en.split(/[,.] ?/)].filter(Boolean))
    assert.equal(commands.match(noun, "en"), undefined, noun);
  assert.equal(
    await transcribe(
      wav,
      async () => ok({ text: hints.en }),
      new AbortController().signal,
      "en",
    ),
    "",
  );
});

test("a request that Whisper splits into lines stays one line", async () => {
  const text = await transcribe(
    wav,
    async () => ok({ text: " Relabel the axes to\n month and signups.\n" }),
    new AbortController().signal,
    "en",
  );
  assert.equal(text, "Relabel the axes to month and signups");
});
test("only their own address on this computer counts as Ollama or LM Studio", () => {
  const { serviceHere } = require("../app/local-services");
  const model = "qwen3-vl:2b-instruct";
  for (const [root, name] of [
    ["http://localhost:11434/v1", "ollama"],
    ["http://127.0.0.1:11434/v1", "ollama"],
    ["http://localhost:1234/v1", "lmstudio"],
  ])
    assert.equal(serviceHere(root, model), name, root);
  for (const root of [
    "http://localhost:8080/v1",
    "http://192.168.1.5:11434/v1",
    "http://192.168.1.5:1234/v1",
    "https://localhost:11434/v1",
    "http://localhost:11434/proxy/v1",
    "http://ollama.example.com:11434/v1",
    "",
    undefined,
  ])
    assert.equal(serviceHere(root, model), null, root);
  // A cloud model isn't on this computer. It keeps the ordinary connection.
  assert.equal(serviceHere("http://localhost:11434/v1", "gemma4:cloud"), null);
});
test("LM Studio loads a vision model once, with a length that fits", async () => {
  const { prepareLMStudio } = require("../app/local-services");
  const sent = [];
  const prepare = (models, status = 200) =>
    prepareLMStudio("qwen/qwen3-vl-4b", async (url, options) => {
      sent.push([url, options.body && JSON.parse(options.body)]);
      assert.equal(options.redirect, "error");
      return Response.json(url.endsWith("/load") ? {} : { models }, { status });
    });
  const model = {
    key: "qwen/qwen3-vl-4b",
    capabilities: { vision: true, reasoning: { allowed_options: ["off"] } },
    loaded_instances: [],
    max_context_length: 262144,
  };
  const list = "http://127.0.0.1:1234/api/v1/models";
  assert.deepEqual(await prepare([model]), { reasoning_effort: "none" });
  assert.deepEqual(sent.splice(0), [
    [list, undefined],
    [list + "/load", { model: model.key, context_length: 32768 }],
  ]);
  await prepare([{ ...model, max_context_length: 8192 }]);
  assert.equal(sent.splice(0)[1][1].context_length, 8192);
  // Somebody loaded it their own way. Leave that alone.
  const loaded = { ...model, capabilities: { vision: true } };
  loaded.loaded_instances = [{ id: model.key }];
  assert.deepEqual(await prepare([loaded]), {});
  assert.equal(sent.splice(0).length, 1);
  await assert.rejects(
    prepare([{ ...model, capabilities: { vision: false } }]),
    /vision support/,
  );
  await assert.rejects(prepare([]), /installed in LM Studio/);
  await assert.rejects(prepare([], 500), /Start the local server/);
  // Older versions have no such list.
  assert.deepEqual(await prepare([], 404), {});
});
test("connecting LM Studio loads the model before the test picture", async () => {
  const { inspectServer } = require("../app/connections");
  const sent = [];
  const connect = (vision) =>
    inspectServer(
      "http://localhost:1234/v1",
      "",
      async (url) => {
        sent.push(new URL(url).pathname);
        if (url.endsWith("/api/v1/models"))
          return Response.json({
            models: [{ key: "sees", capabilities: { vision } }],
          });
        if (url.endsWith("/load")) return Response.json({});
        const message = { role: "assistant", content: "Red, blue" };
        return Response.json({ choices: [{ message, finish_reason: "stop" }] });
      },
      "sees",
    );
  assert.equal((await connect(true)).models[0].sees, true);
  assert.deepEqual(sent.splice(0), [
    "/api/v1/models",
    "/api/v1/models/load",
    "/v1/chat/completions",
  ]);
  await assert.rejects(connect(false), /vision support/);
  assert.deepEqual(sent, ["/api/v1/models"]);
});
test("typing loads a local model without sending words or pictures", async () => {
  const { warmModel } = require("../app/local-services");
  const sent = [];
  const request = async (url, options) => {
    sent.push([new URL(url).pathname, JSON.parse(options.body)]);
    return Response.json({ capabilities: ["vision"] });
  };
  await warmModel("ollama", "qwen3-vl:2b-instruct", request);
  const model = "qwen3-vl:2b-instruct";
  assert.deepEqual(sent.splice(0), [
    ["/api/show", { model }],
    ["/api/generate", { model, options: { num_ctx: 32768 } }],
  ]);
  for (const mode of ["custom", "openrouter", "here", "studio"])
    await warmModel(mode, model, request);
  await assert.rejects(warmModel("ollama", "gemma4:cloud", request), /locally/);
  assert.deepEqual(sent, []);
});
