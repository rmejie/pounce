const { spawn, execFile } = require("node:child_process");
const { existsSync } = require("node:fs");
const { homedir, tmpdir } = require("node:os");
const { join, delimiter } = require("node:path");
const LocalVision = require("./local-vision");
const { takeProviderEnvironment } = require("./providers");
const { proxyVariables } = require("./proxy");

// Pounce starts the Claude Code somebody installed and signed in to. It never
// reads, stores or asks for that sign-in. Their settings, hooks, servers and
// tools stay out, so Claude can only answer, and Pounce checks every step.
const flags = [
  "-p",
  "--input-format",
  "stream-json",
  "--output-format",
  "stream-json",
  "--verbose",
  "--tools",
  "",
  "--strict-mcp-config",
  "--safe-mode",
  "--setting-sources",
  "",
  // Otherwise a request that starts with “/” would be a command.
  "--disable-slash-commands",
  "--no-session-persistence",
  "--effort",
  "low",
];
const missing = "Install Claude Code first, then try again.";
const signedOut =
  "Open a terminal, run claude and sign in. Then come back and try again.";
const timeout = 120000;

function command(find = existsSync, env = process.env, home = homedir()) {
  const win = process.platform === "win32";
  const name = win ? "claude.exe" : "claude";
  const npm = join(env.APPDATA || home, "npm");
  const folders = [
    join(home, ".local", "bin"),
    ...(win
      ? [join(npm, "node_modules", "@anthropic-ai", "claude-code", "bin")]
      : ["/opt/homebrew/bin", "/usr/local/bin"]),
    ...(env.PATH || "").split(delimiter),
  ];
  const folder = folders.filter(Boolean).find((dir) => find(join(dir, name)));
  if (!folder) throw Error(missing);
  return join(folder, name);
}
function environment() {
  const env = { ...process.env };
  takeProviderEnvironment(env);
  return Object.assign(env, proxyVariables(env));
}
// Whether it's installed and signed in. Only that answer leaves this function.
function status(run = execFile, find = command) {
  return new Promise((resolve) => {
    let program;
    try {
      program = find();
    } catch {
      return resolve({ found: false, signedIn: false });
    }
    run(
      program,
      ["auth", "status"],
      { env: environment(), cwd: tmpdir(), windowsHide: true, timeout: 15000 },
      (_, stdout) => {
        let signedIn = false;
        try {
          signedIn = JSON.parse(stdout).loggedIn === true;
        } catch {}
        resolve({ found: true, signedIn });
      },
    );
  });
}

// One conversation with one process. A new request starts a new one.
class Talk {
  constructor(model, system, start) {
    this.sent = 0;
    this.child = start(
      command(),
      [...flags, "--model", model, "--system-prompt", system],
      {
        env: environment(),
        cwd: tmpdir(),
        windowsHide: true,
        stdio: ["pipe", "pipe", "ignore"],
      },
    );
    this.child.once("error", () => this.end("Could not start Claude Code."));
    this.child.once("exit", () => this.end("Claude Code stopped. Try again."));
    this.child.stdin.on("error", () => {});
    let rest = "";
    this.child.stdout.setEncoding("utf8");
    this.child.stdout.on("data", (chunk) => {
      const lines = (rest + chunk).split("\n");
      rest = lines.pop();
      for (const line of lines) this.read(line);
    });
  }
  read(line) {
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      return;
    }
    // An older version could ignore a flag. Never go on with a tool in reach.
    if (message?.type === "system" && message.subtype === "init") {
      this.safe =
        Array.isArray(message.tools) &&
        !message.tools.length &&
        !message.mcp_servers?.length;
      if (!this.safe) this.end("Update Claude Code, then try again.");
    }
    if (message?.type !== "result") return;
    const text = message.result;
    if (message.is_error || message.subtype !== "success")
      return this.end(
        /log ?in|logged in|authenticat|OAuth/i.test(text)
          ? signedOut
          : typeof text === "string" && text
            ? text
            : "Claude Code stopped. Try again.",
      );
    if (!this.safe || typeof text !== "string")
      return this.end("Update Claude Code, then try again.");
    const { waiting } = this;
    this.waiting = null;
    waiting?.resolve(text);
  }
  ask(messages, signal) {
    const fresh = messages.slice(this.sent);
    this.sent = messages.length;
    // What Claude said itself is already in the conversation, except for
    // answers to earlier requests.
    const first = this.sent === fresh.length;
    const content = fresh.flatMap(({ role, content, images = [] }) => {
      if (role === "system" || (role === "assistant" && !first)) return [];
      return [
        ...images.map((data) => ({
          type: "image",
          source: {
            type: "base64",
            media_type: data.startsWith("iVBOR") ? "image/png" : "image/jpeg",
            data,
          },
        })),
        {
          type: "text",
          text:
            role === "assistant" ? "Your earlier answer: " + content : content,
        },
      ];
    });
    return new Promise((resolve, reject) => {
      if (this.over) return reject(Error(this.over));
      const stop = () => this.end("Cancelled");
      const timer = setTimeout(
        () => this.end("Claude took too long to answer. Try again."),
        timeout,
      );
      const settle = (done) => (value) => {
        clearTimeout(timer);
        signal.removeEventListener("abort", stop);
        done(value);
      };
      this.waiting = { resolve: settle(resolve), reject: settle(reject) };
      signal.addEventListener("abort", stop, { once: true });
      this.child.stdin.write(
        JSON.stringify({ type: "user", message: { role: "user", content } }) +
          "\n",
      );
    });
  }
  end(message = "Cancelled") {
    if (this.over) return;
    this.over = message;
    this.child.stdin.end();
    this.child.kill();
    this.waiting?.reject(Error(message));
    this.waiting = null;
  }
}

// The same careful loop as for local models: one picture, one checked plan.
class ClaudeCode extends LocalVision {
  constructor(_, callbacks, request = fetch, start = spawn) {
    super(_, callbacks, request);
    this.start = start;
    const { status, done } = callbacks;
    this.status = (text) =>
      status(text === "Thinking locally…" ? "Thinking…" : text);
    this.done = (...args) => {
      this.talk?.end();
      return done(...args);
    };
  }
  async complete(messages, point, signal, { textOnly = false } = {}) {
    signal.throwIfAborted();
    if (this.talk?.messages !== messages || this.talk.over) {
      this.talk?.end();
      const system = messages.find(({ role }) => role === "system")?.content;
      this.talk = new Talk(
        this.model,
        system || "Follow the request exactly. Never explain.",
        this.start,
      );
      this.talk.messages = messages;
    }
    const text = await this.talk.ask(messages, signal);
    // It can put its JSON in a code block or after a sentence.
    return point || textOnly ? text : (/\{[\s\S]*\}/.exec(text)?.[0] ?? text);
  }
  interrupt() {
    this.talk?.end();
    super.interrupt();
  }
  close() {
    this.talk?.end();
    super.close();
  }
  fail(message) {
    super.fail(
      /local model|Invalid model response/.test(message)
        ? "Claude didn’t give a usable answer. Try again."
        : message,
    );
  }
}
module.exports = { ClaudeCode, command, status, missing, signedOut };
