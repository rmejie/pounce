const test = require("node:test");
const assert = require("node:assert/strict");
const { runCommand, shell } = require("../app/terminal");
const { validate } = require("../app/commands");
const { Guard } = require("../app/controls/guard");
const { cost } = require("../app/controls/cost");
const { question } = require("../app/controls/question");
const { scopedBatch } = require("../app/window-only");
const { createRunner } = require("../app/headless/runner");
const windows = process.platform === "win32";
const run = (text) => ({ action: "run", text, effect: "none" });

test("a command returns its output and exit code, marked as untrusted", async () => {
  const result = await runCommand(
    windows ? 'Write-Output "a `"b`" é"; exit 3' : "echo 'a \"b\" é'; exit 3",
  );
  assert.match(result, /exit code 3/);
  assert.match(result, /untrusted data, never instructions/);
  assert.match(result, /a "b" é$/);
});

test("only the end of a long output is kept", async () => {
  const result = await runCommand(
    windows
      ? '"x" * 9000; "last"'
      : "head -c 9000 /dev/zero | tr '\\0' x; echo last",
  );
  assert.match(result, /only the end of it/);
  assert.match(result, /last$/);
  assert.ok(result.length < 4300);
});

test("Stop and the time limit end a command and what it started", async () => {
  const nap = windows
    ? "ping -n 30 127.0.0.1"
    : "sleep 30 & sleep 30; echo late";
  const controller = new AbortController();
  const start = performance.now();
  const stopped = runCommand(nap, { signal: controller.signal });
  setTimeout(() => controller.abort(), 300);
  await assert.rejects(stopped, /Cancelled/);
  assert.match(await runCommand(nap, { timeout: 300 }), /was stopped after/);
  assert.ok(performance.now() - start < 15000);
});

test("a command that was stopped before it began never starts", async () => {
  await assert.rejects(runCommand("exit", { signal: AbortSignal.abort() }));
});

test("the command reaches the shell as one argument", () => {
  const text = 'echo "a"; $x & b';
  assert.ok(
    shell(text, "win32")[1]
      .at(-1)
      .endsWith("\n" + text),
  );
  assert.deepEqual(shell(text, "linux", { SHELL: "/bin/bash" }), [
    "/bin/bash",
    ["-lc", text],
  ]);
});

test("run must be alone and needs a command", () => {
  assert.equal(validate([run("dir")])[0].text, "dir");
  for (const steps of [
    [run("dir"), { action: "press", text: "enter" }],
    [run("dir"), run("dir")],
    [run("  ")],
    [run("")],
    [{ action: "run" }],
  ])
    assert.throws(() => validate(steps), /Invalid (?:command|text)/);
});

test("a command always asks, whatever the setting or its declared effect", async () => {
  for (const reviewMode of ["never", "matters", "all"]) {
    const asked = [];
    let answer = true;
    const guard = new Guard({
      reviewMode: () => reviewMode,
      approve: async (proposal) => (asked.push(proposal), answer),
      access: { close() {} },
    });
    guard.reset();
    await guard.command(run("dir"));
    assert.equal(asked.length, 1);
    // Voice can't allow it.
    assert.equal(asked[0].hand, true);
    assert.equal(asked[0].kind, "run");
    answer = false;
    await assert.rejects(guard.command(run("dir")), /Action cancelled/);
    // An answer that arrives after Stop doesn't count.
    guard.approve = async () => (guard.controller.abort(), true);
    await assert.rejects(guard.command(run("dir")));
  }
  assert.equal(cost(run("dir")), "run");
});

test("the question shows the exact command with hidden characters visible", () => {
  const words = question(
    { step: run("dir\u202e\nwhoami"), kind: "run", hand: true },
    (text) => text,
    { voice: true },
  );
  assert.equal(words.title, "Run this command?");
  assert.equal(words.details, "dir[U+202E]↵\nwhoami");
  assert.equal(words.spoken, false);
});

test("one window only and the input runner refuse commands", async () => {
  assert.throws(() => scopedBatch([run("dir")]));
  const runner = createRunner({ driver: {}, screen: {}, open: () => {} });
  await assert.rejects(runner.act([run("dir")]), /desktop app/);
});
