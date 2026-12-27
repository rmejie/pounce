const { spoken } = require("./commands");
const { spokenStop } = require("./languages");

const startsDictation = (text) =>
  /^(?:(?:start|begin) (?:dictation|dictating)|take dictation)$/.test(
    spoken(text),
  );
// On its own, or as its own sentence at the end of what was read.
const ending = /(^|[.!?,;:]\s*)(?:stop|end) dictation[.!]?$/i;
// Chinese and Japanese have no spaces between sentences.
const unspaced =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}。！？、，]$/u;

// Types what somebody reads aloud, one phrase after the other. While it's on,
// no words are a command or go to an AI, and new words don't interrupt the
// typing of the ones before. `target` is the window that got the first phrase.
class Dictation {
  constructor(speech, { type, end, stop, fail }) {
    Object.assign(this, { speech, type, end, stop, fail });
    this.controller = new AbortController();
    this.queue = Promise.resolve();
    this.before = "";
    speech.dictate(this);
  }
  add(audio, pending) {
    this.queue = this.queue
      .then(() => this.next(audio, pending))
      .catch((error) => {
        if (this.closed) return;
        this.speech.endDictation();
        this.fail(error);
      });
  }
  async next(audio, pending) {
    if (this.closed) return pending?.controller.abort();
    const { signal } = this.controller;
    const heard = await this.speech.transcript(audio, signal, pending);
    if (this.closed) return;
    // A line break could send a message or submit a form.
    let text = heard?.replace(/\s+/g, " ").trim();
    if (!text) return;
    if (spokenStop(text)) {
      this.speech.endDictation();
      return this.stop();
    }
    const last = ending.exec(text);
    if (last) text = text.slice(0, last.index) + last[1].trimEnd();
    if (text) {
      const gap = this.before && !unspaced.test(this.before) ? " " : "";
      await this.type(gap + text);
      if (this.closed) return;
      this.before = text;
    }
    if (!last) return;
    this.speech.endDictation();
    this.end();
  }
  close() {
    this.closed = true;
    this.controller.abort();
  }
}
module.exports = { Dictation, startsDictation };
