const test = require("node:test");
const assert = require("node:assert/strict");
const { setTimeout: delay } = require("node:timers/promises");
const { Speech } = require("../app/speech");
const { Dictation, startsDictation } = require("../app/dictation");

// Loud and quiet 20 ms blocks at 16 kHz.
const block = (loud) => Buffer.alloc(640, loud ? 20 : 0);

function setup(texts, options = {}) {
  const typed = [],
    ended = [],
    errors = [],
    commands = [];
  let starts = 0,
    stops = 0,
    clips = 0;
  const speech = new Speech(
    () => starts++,
    (audio, pending) => commands.push(pending),
    undefined,
    16000,
    () => options.busy ?? false,
  );
  speech.useLocalTranscription(async (_audio, signal) => {
    const text = texts[clips++];
    if (text instanceof Error) throw text;
    if (options.slow) await delay(options.slow, null, { signal });
    return text ?? "";
  });
  const dictation = new Dictation(speech, {
    type: async (text) => {
      await options.type?.(text);
      typed.push(text);
    },
    end: () => ended.push(true),
    stop: () => stops++,
    fail: (error) => errors.push(error.message),
  });
  // Someone says a few words, then pauses for as long as a comma takes.
  const say = (loud = 20, quiet = 36) => {
    for (let i = 0; i < loud; i++) speech.push(block(true));
    for (let i = 0; i < quiet; i++) speech.push(block(false));
  };
  return {
    speech,
    dictation,
    say,
    typed,
    ended,
    errors,
    commands,
    counts: () => ({ starts, stops }),
  };
}
const settle = () => delay(30);

test("only a whole request starts dictation", () => {
  for (const text of [
    "Start dictation.",
    "start dictating",
    "Take dictation",
    "Hey Pounce, please start dictation",
  ])
    assert.equal(startsDictation(text), true, text);
  for (const text of [
    "start dictation and send it",
    "dictation",
    "stop dictation",
    "how do I start dictation",
  ])
    assert.equal(startsDictation(text), false, text);
});

test("everything read aloud is typed in order, even words that look like commands", async () => {
  const t = setup(["Dear John,", "scroll down\nand open Chrome.", "Thanks."]);
  t.say();
  await settle();
  t.say();
  await settle();
  t.say();
  await settle();
  assert.deepEqual(t.typed, [
    "Dear John,",
    " scroll down and open Chrome.",
    " Thanks.",
  ]);
  assert.deepEqual(t.commands, []);
  assert.equal(t.counts().starts, 0);
});

test("reading on while the last words are typed interrupts nothing and loses nothing", async () => {
  const t = setup(["One.", "Two.", "Three."], {
    busy: true,
    type: () => delay(20),
  });
  t.say();
  t.say();
  t.say();
  // Wait for the result, not a fixed time: a busy computer is slower.
  for (let i = 0; i < 250 && t.typed.length < 3; i++) await delay(20);
  assert.deepEqual(t.typed, ["One.", " Two.", " Three."]);
  assert.equal(t.counts().starts, 0);
  assert.deepEqual(t.commands, []);
});

test("languages without spaces get none between phrases", async () => {
  const t = setup(["你好。", "谢谢。"]);
  t.say();
  await settle();
  t.say();
  await settle();
  assert.deepEqual(t.typed, ["你好。", "谢谢。"]);
});

test("“stop dictation” types what came before it and drops what came after", async () => {
  const t = setup(["See you at five. Stop dictation.", "scroll down"]);
  t.say();
  t.say();
  await settle();
  assert.deepEqual(t.typed, ["See you at five."]);
  assert.equal(t.ended.length, 1);
  assert.deepEqual(t.commands, []);
  // The next request is an ordinary one again.
  t.say(20, 70);
  assert.equal(t.commands.length, 1);
});

test("words that only mention stopping are typed", async () => {
  const t = setup(["Press the button to stop dictation."]);
  t.say();
  await settle();
  assert.deepEqual(t.typed, ["Press the button to stop dictation."]);
  assert.equal(t.ended.length, 0);
});

test("a standalone “stop” ends the session without typing", async () => {
  const t = setup(["Stop."]);
  t.say();
  await settle();
  assert.deepEqual(t.typed, []);
  assert.equal(t.counts().stops, 1);
});

test("a noise without words types nothing", async () => {
  const t = setup(["", ""]);
  t.say();
  await settle();
  assert.deepEqual(t.typed, []);
  assert.deepEqual(t.errors, []);
});

test("Stop drops words that weren't typed yet", async () => {
  const t = setup(["Never typed."], { slow: 20 });
  t.say();
  t.speech.reset();
  await delay(60);
  assert.deepEqual(t.typed, []);
  assert.deepEqual(t.errors, []);
  assert.equal(t.speech.dictation, null);
});

test("a changed window or failed speech ends dictation with one message", async () => {
  const moved = setup(["One.", "Two."], {
    type: () => {
      throw Error("Paused · The target changed. Ask again.");
    },
  });
  moved.say();
  moved.say();
  await settle();
  assert.deepEqual(moved.typed, []);
  assert.deepEqual(moved.errors, ["Paused · The target changed. Ask again."]);
  const deaf = setup([Error("Whisper stopped"), Error("Whisper stopped")]);
  deaf.say();
  await settle();
  assert.deepEqual(deaf.errors, ["Whisper stopped"]);
});

test("a long reading is split at a short pause instead of in a word", () => {
  const t = setup([]);
  let taken = 0;
  t.dictation.add = () => taken++;
  // Short gaps between words, and a breath every two seconds.
  const read = () => {
    for (let i = 0; i < 4; i++) t.say(20, 5);
    t.say(0, 14);
  };
  for (let i = 0; i < 6; i++) read();
  assert.equal(taken, 0);
  read();
  assert.equal(taken, 1);
});

test("with a real client, dictation starts by voice and no phrase reaches the AI", async () => {
  const LocalVision = require("../app/local-vision");
  const said = ["Start dictation.", "scroll down", "Stop dictation."];
  const typed = [],
    done = [];
  let clips = 0;
  const client = new LocalVision(
    null,
    {
      arm() {},
      cancel() {},
      status() {},
      working: () => false,
      done: (message) => done.push(message),
      error: assert.fail,
      act: assert.fail,
      frame: assert.fail,
      workflow: (text) => {
        if (!startsDictation(text)) return undefined;
        new Dictation(client.speech, {
          type: async (words) => typed.push(words),
          end: () => done.push("ended"),
          stop: assert.fail,
          fail: assert.fail,
        });
        return "Dictating";
      },
    },
    async (url) => {
      assert.match(url, /inference$/);
      return Response.json({ text: said[clips++] });
    },
  );
  const say = async () => {
    for (let i = 0; i < 20; i++) client.audio(block(true));
    for (let i = 0; i < 6; i++) client.audio(block(false));
    await settle();
    for (let i = 0; i < 60; i++) client.audio(block(false));
    await settle();
  };
  await say();
  assert.deepEqual(done, ["Dictating"]);
  await say();
  await say();
  assert.deepEqual(typed, ["scroll down"]);
  assert.deepEqual(done, ["Dictating", "ended"]);
  client.close();
});
