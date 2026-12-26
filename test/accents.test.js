const test = require("node:test");
const assert = require("node:assert/strict");
const { soundsLike, commands } = require("../app/accents");
const { local } = require("../app/commands");
const { complete } = require("../app/complete");
const { LocalCommands } = require("../app/commands");
const { threads, WhisperServer } = require("../app/whisper");
const { transcribe, usePackagedWhisper } = require("../app/local-services");
const phrases = require("../app/phrase-commands.json");

test("a command said with an accent is the command it sounds like", () => {
  for (const command of commands) {
    assert.equal(soundsLike(command), command);
    assert.ok(local(command), command);
  }
  // What the speech model wrote for clips with imitated accents.
  for (const [heard, command] of Object.entries({
    "Eskroll down": "scroll down",
    "Is crawl down": "scroll down",
    "Skloow down": "scroll down",
    Newtap: "new tab",
    "New top": "new tab",
    "Next, tap": "next tab",
    gobeck: "go back",
    "Open's a browser": "open the browser",
    "Openda browser": "open the browser",
    "Oppon settings": "open settings",
    "Pedge down": "page down",
    "Scroll to Zotop": "scroll to the top",
  }))
    assert.equal(soundsLike(heard), command, heard);
});

test("other requests, and commands that change something, are never guessed", () => {
  for (const text of [
    "",
    "Close top",
    "Close tap",
    "Paste eat",
    "Someone",
    "On top",
    "In the app",
    "Next type",
    "Don't scroll down",
    "Open it in the browser",
    "Scroll down and click send",
    "Pay down",
    "Нью таб",
    "新しいタブ",
  ])
    assert.equal(soundsLike(text), undefined, text);
  for (const command of commands)
    assert.match(
      JSON.stringify(local(command)),
      /"action":"(?:scroll|open|press)"/,
    );
});

test("only spoken English is matched by its sound, and a command settles the language", async (t) => {
  t.after(() => usePackagedWhisper(null));
  const server = new WhisperServer("speech", { platform: "win32" });
  server.url = "http://127.0.0.1:9/x";
  usePackagedWhisper(server);
  const wav = "data:audio/wav;base64,AAAA";
  const hear = async (text, language, odds = { es: 0.9, en: 0.05 }) => {
    const asked = [];
    const request = async (_, { body }) => {
      asked.push(body.get("language"));
      return {
        ok: true,
        json: async () => ({ text, language_probabilities: odds }),
      };
    };
    const { signal } = new AbortController();
    return [await transcribe(wav, request, signal, language), asked];
  };
  // The odds say Spanish. The words are a whole command, so one pass is enough.
  assert.deepEqual(await hear("Eskroll down.", "auto"), [
    "scroll down",
    ["en"],
  ]);
  assert.equal(server.spoken, "en");
  assert.deepEqual(await hear("New top", "en"), ["new tab", ["en"]]);
  assert.deepEqual(await hear("New top", "de"), ["New top", ["de"]]);
  assert.deepEqual(await hear("Close top", "en"), ["Close top", ["en"]]);
  // Typed words are taken as they are.
  assert.equal(local("New top"), undefined);
});

test("built-in commands work in other languages, with or without accents", () => {
  for (const [id, row] of Object.entries(phrases))
    for (const [command, texts] of Object.entries(row)) {
      const expected = local(command, "en");
      assert.ok(expected, command);
      for (const text of texts) {
        for (const mode of ["auto", id])
          assert.deepEqual(local(text, mode), expected, id + ": " + text);
        assert.equal(local(text + " and send it", id), undefined);
      }
    }
  assert.equal(local("nueva pestana", "es").text, "primary+t");
  assert.equal(local("Ferme l'onglet.", "fr").text, "primary+w");
  assert.equal(local("Neuer Tab", "es"), undefined);
  assert.equal(local("deshacer", "auto").text, "primary+z");
});

test("commands that only move around run after the short pause", () => {
  const ends = (text) => complete(text, new LocalCommands(), "auto");
  for (const text of ["go back", "undo", "refresh", "nueva pestaña", "全选"])
    assert.equal(ends(text), true, text);
  for (const text of ["close the tab", "paste", "save it", "cierra la pestaña"])
    assert.equal(ends(text), false, text);
});

test("the speech program gets one thread for each real core", () => {
  assert.deepEqual([2, 4, 8, 12, 32].map(threads), [2, 4, 4, 6, 8]);
  const args = new WhisperServer("speech").args(1, "/x");
  assert.equal(args[args.indexOf("--threads") + 1], String(threads()));
});
