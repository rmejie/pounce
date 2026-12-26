// The desktop reviews guarded steps in its own window. Headless, the only
// channel the model and a pipe can't answer is the controlling terminal, so
// approval is read from /dev/tty, or from the console on Windows, and never from
// stdin. Each prompt shows a new
// code, so keys typed before it appeared, including by the model, don't count.
const fs = require("node:fs");
const tty = require("node:tty");
const { randomInt } = require("node:crypto");
const { createInterface } = require("node:readline");

// Windows has one name for each direction. They reach the console itself, also
// when stdin or stdout is a pipe.
const terminalFiles =
  process.platform === "win32"
    ? ["\\\\.\\CONIN$", "\\\\.\\CONOUT$"]
    : ["/dev/tty"];
function openTerminal(file = terminalFiles[0], screen = terminalFiles[1]) {
  const fds = [];
  try {
    for (const name of screen ? [file, screen] : [file])
      fds.push(fs.openSync(name, "r+"));
    if (!fds.every((fd) => tty.isatty(fd))) throw Error("Not a terminal");
  } catch {
    for (const fd of fds) fs.closeSync(fd);
    return null;
  }
  const [fd, out = fd] = fds;
  return {
    input: new tty.ReadStream(fd),
    write: (text) => fs.writeSync(out, text),
    // Windows can't cancel a read of a whole line, so the next question would
    // hang. With an output, readline takes single keys and shows them itself.
    ...(screen && { output: new tty.WriteStream(out) }),
  };
}

// Escape control and format characters so model text can't move the cursor,
// clear a line or reorder what the terminal shows. Newlines and tabs stay.
const escapeCodeUnit = (u) =>
  "\\u" + u.charCodeAt(0).toString(16).padStart(4, "0");
const printable = (text) =>
  String(text).replace(/(?![\n\t])\p{C}/gu, (c) =>
    c.length === 1
      ? escapeCodeUnit(c)
      : escapeCodeUnit(c[0]) + escapeCodeUnit(c[1]),
  );
// Match the desktop approval's hidden characters. Keep the quoted text
// reversible, including a literal backslash followed by an escape.
const quote = (text) =>
  printable(JSON.stringify(text)).replace(
    /[\p{Zl}\p{Zp}\u115f\u1160\u3164\uffa0]/gu,
    escapeCodeUnit,
  );
const pointer = (a) => a === "move" || a.includes("click") || a === "scroll";

// Only the fields the runner uses for this action, already validated.
function describe({ action, x, y, dy, text }) {
  return [
    action.replaceAll("_", " "),
    pointer(action) && x != null && `at ${x / 10}% across, ${y / 10}% down`,
    action === "scroll" && `by ${dy}`,
    ["type", "press", "open", "label", "run"].includes(action) && quote(text),
  ]
    .filter(Boolean)
    .join(" ");
}

function answer(lines, signal) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const cleanup = () => {
      signal?.removeEventListener("abort", abort);
      lines.removeListener("line", onLine);
      lines.removeListener("close", onClose);
    };
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      cleanup();
      fn(value);
    };
    const onLine = (line) => finish(resolve, line);
    const onClose = () => finish(resolve, "");
    const abort = () => finish(reject, Error("Cancelled"));
    if (signal?.aborted) return abort();
    signal?.addEventListener("abort", abort, { once: true });
    lines.once("line", onLine);
    lines.once("close", onClose);
  });
}

function terminalApprover({
  open = openTerminal,
  code = () => String(randomInt(1000, 10000)),
} = {}) {
  return async function approve(steps, signal) {
    // A cancelled batch must not show its prompt over the next request's.
    if (signal?.aborted) throw Error("Cancelled");
    const terminal = open();
    if (!terminal)
      throw Error(
        "Paused · Clicks and typing need approval in a terminal. Nothing was sent.",
      );
    const expected = code();
    const lines = createInterface({
      input: terminal.input,
      output: terminal.output,
      terminal: !!terminal.output,
      historySize: 0,
    });
    // Ctrl+C arrives as a key then. It refuses.
    lines.on("SIGINT", () => lines.close());
    try {
      terminal.write(
        "\nPounce wants to:\n" +
          steps.map((s) => "  " + describe(s) + "\n").join("") +
          `Type ${expected} and press Enter to allow, anything else to refuse: ` +
          (terminal.output ? "\n" : ""),
      );
      if ((await answer(lines, signal)).trim() !== expected)
        throw Error("Action cancelled");
    } finally {
      lines.close();
      terminal.input.destroy();
      terminal.output?.destroy();
    }
  };
}

module.exports = { terminalApprover, openTerminal, describe, printable };
