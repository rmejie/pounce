const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { setOption } = require("../app/options");

// Microphones by id: "live" has some noise, "silent" only zeros, "missing" and
// "blocked" can't be opened. "" is the system's own.
function load(mics) {
  const opened = [];
  let open = 0;
  const sandbox = {
    module: { exports: {} },
    setTimeout: (done) => setImmediate(done),
    Float32Array,
    navigator: {
      mediaDevices: {
        enumerateDevices: async () => [
          { kind: "audioinput", deviceId: "default", label: "Default" },
          { kind: "videoinput", deviceId: "camera", label: "Camera" },
          ...Object.keys(mics)
            .filter((id) => id && mics[id] !== "missing")
            .map((id) => ({ kind: "audioinput", deviceId: id, label: id })),
        ],
        getUserMedia: async ({ audio }) => {
          const id = audio.deviceId?.exact ?? "";
          opened.push(id);
          const state = mics[id];
          if (!["live", "silent"].includes(state))
            throw Object.assign(Error(state), {
              name: state === "blocked" ? "NotAllowedError" : "NotFoundError",
            });
          open++;
          return { id, getTracks: () => [{ stop: () => open-- }] };
        },
      },
    },
    AudioContext: class {
      createAnalyser() {
        return {
          fftSize: 8,
          getFloatTimeDomainData: (samples) =>
            samples.fill(mics[this.id] === "live" ? 0.0001 : 0),
        };
      }
      createMediaStreamSource(stream) {
        this.id = stream.id;
        return { connect() {} };
      }
      async resume() {}
      async close() {}
    },
  };
  const file = path.join(__dirname, "../app/mics.js");
  vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox);
  return { ...sandbox.module.exports, opened, open: () => open };
}

test("a chosen microphone is used, and another one while it’s away", async () => {
  const here = load({ "": "live", usb: "silent" });
  assert.equal((await here.openMicrophone("usb")).id, "usb");
  const away = load({ "": "live", usb: "missing" });
  assert.equal((await away.openMicrophone("usb")).id, "");
});

test("Automatic leaves a silent microphone for one that works", async () => {
  const { openMicrophone, findWorkingMic, open } = load({
    "": "silent",
    muted: "silent",
    "Stereo Mix": "live",
    headset: "live",
  });
  assert.equal(await findWorkingMic(""), "headset");
  // Every microphone that was only tried is closed again.
  assert.equal(open(), 0);
  // It stays with that one for the next request.
  assert.equal((await openMicrophone("")).id, "headset");
});

test("Stop ends the search without opening another microphone", async () => {
  const { findWorkingMic, opened, open } = load({ "": "silent", usb: "live" });
  let turns = 0;
  assert.equal(await findWorkingMic("", () => ++turns < 3), "");
  assert.deepEqual(opened, [""]);
  assert.equal(open(), 0);
});

test("Automatic keeps the system’s microphone in a quiet room", async () => {
  const { findWorkingMic, opened } = load({ "": "live", headset: "live" });
  assert.equal(await findWorkingMic(""), "");
  assert.deepEqual(opened, [""]);
  // With nothing else to use, nothing is opened to find out.
  const only = load({ "": "silent" });
  assert.equal(await only.findWorkingMic(""), "");
  assert.deepEqual(only.opened, []);
});

test("a missing system microphone is replaced, a refused one is not", async () => {
  const gone = load({ "": "missing", headset: "live" });
  assert.equal((await gone.openMicrophone("")).id, "headset");
  const refused = load({ "": "blocked", headset: "live" });
  await assert.rejects(refused.openMicrophone(""), { name: "NotAllowedError" });
  assert.deepEqual(refused.opened, [""]);
  await assert.rejects(load({ "": "missing" }).openMicrophone(""));
});

test("only a microphone id can be saved", () => {
  assert.equal(setOption({}, "microphone", "a1b2").microphone, "a1b2");
  assert.equal(setOption({}, "microphone", "").microphone, "");
  for (const value of [null, 3, "a b", "../x", "a".repeat(129)])
    assert.throws(() => setOption({}, "microphone", value));
});
