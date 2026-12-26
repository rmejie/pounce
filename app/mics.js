// Opens the microphone someone chose. On Automatic it starts with the system's
// own, and moves to one that works if that one is missing or completely silent.
let workingMic = "";
// Someone who plugs one in wants the system's choice again.
navigator.mediaDevices?.addEventListener?.("devicechange", () => {
  workingMic = "";
});
const openDevice = (id, processed = true) =>
  navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: 1,
      echoCancellation: processed,
      noiseSuppression: processed,
      ...(!processed && { autoGainControl: false }),
      ...(id && { deviceId: { exact: id } }),
    },
  });
async function microphones() {
  const all = (await navigator.mediaDevices.enumerateDevices?.()) ?? [];
  // Windows also lists its default microphones under these two names.
  return all.filter(
    (d) =>
      d.kind === "audioinput" &&
      d.deviceId &&
      !["default", "communications"].includes(d.deviceId),
  );
}
// Even in a quiet room, a working microphone has some noise. One that's muted,
// or has nothing plugged in, delivers only zeros. The sound is measured here
// and goes nowhere else.
async function picksUpSound(id, wanted) {
  let stream, context;
  try {
    stream = await openDevice(id, false);
    context = new AudioContext();
    const meter = context.createAnalyser();
    context.createMediaStreamSource(stream).connect(meter);
    await context.resume();
    const samples = new Float32Array(meter.fftSize);
    for (let i = 0; i < 10 && wanted(); i++) {
      await new Promise((resolve) => setTimeout(resolve, 50));
      meter.getFloatTimeDomainData(samples);
      if (samples.some((sample) => sample !== 0)) return true;
    }
  } catch {
    // Missing, or another app has it to itself.
  } finally {
    stream?.getTracks().forEach((track) => track.stop());
    context?.close();
  }
  return false;
}
// These record what the computer plays, not what someone says.
const loopback = /stereo ?mix|what u hear|loopback|monitor of|virtual|cable/i;
// Stops as soon as listening does, when `wanted` turns false.
async function findWorkingMic(current, wanted = () => true) {
  const others = (await microphones()).filter(
    (d) => d.deviceId !== current && !loopback.test(d.label),
  );
  // Noise reduction can turn a quiet room into zeros. Then the current one is fine.
  if (!others.length || (await picksUpSound(current, wanted))) return "";
  for (const { deviceId } of others)
    if (wanted() && (await picksUpSound(deviceId, wanted)))
      return (workingMic = deviceId);
  return "";
}
async function openMicrophone(chosen) {
  for (const id of [...[chosen, workingMic].filter(Boolean), ""])
    try {
      return await openDevice(id);
    } catch (error) {
      if (error.name === "NotAllowedError") throw error;
      if (id) continue;
      const found = await findWorkingMic("");
      if (!found) throw error;
      return openDevice(found);
    }
}
if (typeof module !== "undefined")
  module.exports = { microphones, findWorkingMic, openMicrophone };
