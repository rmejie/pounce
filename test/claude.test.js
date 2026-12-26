const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { PassThrough } = require("node:stream");
const path = require("node:path");
const { ClaudeCode, command, status } = require("../app/claude");

const picture = "data:image/jpeg;base64,/9j/AAAA";
// Answers each message like the real program would, without starting one.
function program(replies, { tools = [], error } = {}) {
  const started = [];
  const start = (file, args, options) => {
    const child = Object.assign(new EventEmitter(), {
      stdin: new PassThrough(),
      stdout: new PassThrough(),
      asked: [],
      args,
      options,
      kill() {
        child.killed = true;
      },
    });
    started.push(child);
    const say = (data) => child.stdout.write(JSON.stringify(data) + "\n");
    child.stdin.on("data", (line) => {
      child.asked.push(JSON.parse(line).message.content);
      const result = replies.shift();
      if (result === undefined) return;
      say({ type: "system", subtype: "init", tools, mcp_servers: [] });
      say({ type: "result", subtype: "success", is_error: !!error, result });
    });
    return child;
  };
  return { start, started };
}
function client(replies, options) {
  const { start, started } = program(replies, options);
  const acts = [];
  const statuses = [];
  let finish;
  const ended = new Promise((resolve) => (finish = resolve));
  const live = new ClaudeCode(
    null,
    {
      provider: "claude",
      model: "sonnet",
      preferences: "",
      language: "en",
      prepare() {},
      cancel() {},
      arm() {},
      working: () => false,
      status: (text) => statuses.push(text),
      frame: async () => picture,
      observe: async () => ({ image: picture }),
      act: async (steps) => void acts.push(steps),
      done: (text) => finish({ done: text }),
      error: (text) => finish({ error: text }),
    },
    () => assert.fail("Claude Code needs no request to a local server"),
    start,
  );
  return { live, started, acts, statuses, ended };
}
const installed = (() => {
  try {
    return !!command();
  } catch {
    return false;
  }
})();
const skip = !installed && "Claude Code isn’t installed here";

test("Claude is told that a word can be misheard", { skip }, async () => {
  const { live, started, ended } = client(['{"answer":"Done","steps":[]}']);
  live.ask("Gmail is open on micro. I want to write an email");
  assert.deepEqual(await ended, { done: "Done" });
  const { args } = started[0];
  const system = args[args.indexOf("--system-prompt") + 1];
  assert.match(system, /recognizer mishears words/);
  assert.match(system, /“write an email” means the button Compose/);
});

test("Claude acts only through Pounce’s checked steps", { skip }, async () => {
  const { live, started, acts, statuses, ended } = client([
    'Sure.\n```json\n{"answer":"","steps":[{"action":"scroll","dy":600,"effect":"none"}]}\n```',
    '{"answer":"Scrolled","steps":[]}',
  ]);
  live.ask("/compact scroll down");
  assert.deepEqual(await ended, { done: "Scrolled" });
  assert.equal(acts.length, 1);
  assert.equal(acts[0][0].action, "scroll");
  // One process for the whole request, with nothing of its own to act with.
  assert.equal(started.length, 1);
  const [{ args, asked, killed, options }] = started;
  assert.equal(args[args.indexOf("--tools") + 1], "");
  for (const flag of [
    "--safe-mode",
    "--strict-mcp-config",
    "--disable-slash-commands",
    "--no-session-persistence",
  ])
    assert.ok(args.includes(flag), flag);
  assert.ok(!Object.keys(options.env).some((name) => /_API_KEY$/i.test(name)));
  assert.equal(asked.length, 2);
  // The first turn has the picture and the request, the second only what's new.
  assert.deepEqual(
    asked.map((content) => content.map(({ type }) => type)),
    [
      ["image", "text"],
      ["image", "text"],
    ],
  );
  assert.ok(killed);
  assert.ok(!statuses.includes("Thinking locally…"));
});

test("a Claude Code that still has tools is stopped", { skip }, async () => {
  const { live, acts, ended, started } = client(
    ['{"answer":"","steps":[{"action":"scroll","dy":600,"effect":"none"}]}'],
    { tools: ["Bash"] },
  );
  live.ask("scroll down please");
  assert.deepEqual(await ended, {
    error: "Update Claude Code, then try again.",
  });
  assert.equal(acts.length, 0);
  assert.ok(started[0].killed);
});

test("a signed-out Claude Code says how to sign in", { skip }, async () => {
  const { live, ended } = client(["Not logged in · Please run /login"], {
    error: true,
  });
  live.ask("scroll down please");
  assert.match((await ended).error, /run claude and sign in/);
});

test("Stop ends Claude Code at once", { skip }, async () => {
  const { live, started, acts } = client([]);
  const asked = live.ask("scroll down please");
  while (!started[0]?.asked.length)
    await new Promise((resolve) => setImmediate(resolve));
  live.interrupt();
  await asked;
  assert.ok(started[0].killed);
  assert.equal(acts.length, 0);
});

test("only the sign-in state leaves the status check", async () => {
  const answer = (stdout) => (_file, args, _options, reply) => {
    assert.deepEqual(args, ["auth", "status"]);
    reply(null, stdout);
  };
  const find = () => "claude";
  const full = JSON.stringify({ loggedIn: true, email: "person@example.com" });
  assert.deepEqual(await status(answer(full), find), {
    found: true,
    signedIn: true,
  });
  assert.deepEqual(await status(answer("not json"), find), {
    found: true,
    signedIn: false,
  });
  assert.deepEqual(
    await status(assert.fail, () => {
      throw Error("missing");
    }),
    { found: false, signedIn: false },
  );
});

test("Claude Code is found where its installers put it", () => {
  const home = path.resolve("home");
  const own = path.join(home, ".local", "bin");
  const file = command((name) => path.dirname(name) === own, {}, home);
  assert.equal(path.dirname(file), own);
  assert.throws(() => command(() => false, {}, home), /Install Claude Code/);
});
