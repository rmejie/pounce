const { navigation, spoken } = require("./commands");
const { numberCommand } = require("./controls/numbers");
const { startsDictation } = require("./dictation");

// Are these words a whole built-in command, so Pounce can act after a short
// pause? This only decides how long to wait. It never runs anything.
// “Click” can go on with “the second tab”, and typed words or a pressed key
// may be only the start. “Close the tab” can go on with which one, and pasting
// or saving changes something. Those wait, and so does anything for the AI.
function complete(text, shortcuts, language) {
  if (["show", "hide"].includes(numberCommand(text, false, language)))
    return true;
  if (startsDictation(text)) return true;
  const step = shortcuts.peek(text, language);
  if (["scroll", "open", "copy_region"].includes(step?.action)) return true;
  return (
    step?.action === "press" &&
    !/^primary\+[svw]$/.test(step.text) &&
    (navigation(step) || !/^press\b/.test(spoken(text)))
  );
}
module.exports = { complete };
