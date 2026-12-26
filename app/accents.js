// Speech recognition writes an accent down as other words: “Eskroll down”,
// “New top”, “Open's a browser”. Compare how a whole request sounds with a few
// English commands that only move around or open something. Anything that could
// change, close, send or delete something is never guessed from its sound.
const commands = [
  ...["scroll down", "scroll up", "page down", "page up"],
  ...["scroll to the top", "scroll to the bottom"],
  ...["new tab", "next tab", "previous tab", "go back", "go forward"],
  ...["zoom in", "zoom out", "find on page"],
  ...["open the browser", "open the calculator"],
  ...["open settings", "open downloads"],
];
// Keep only the consonants, and write the ones that accents swap the same way.
const sound = (text) =>
  text
    .replace(/x/g, "ks")
    .replace(/tch|ch|sh|dg(?=e)|g(?=e)|j/g, "J")
    .replace(/th/g, "t")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/[ckqg]/g, "K")
    .replace(/w(?=[aeiou])|[vf]/g, "V")
    .replace(/[pb]/g, "P")
    .replace(/[td]/g, "T")
    .replace(/[sz]/g, "S")
    .replace(/[rl]/g, "R")
    .replace(/[mn]/g, (letter) => letter.toUpperCase())
    .replace(/[a-z]/g, "")
    .replace(/(.)\1+/g, "$1");
// How many letters have to change to turn one word into the other.
function distance(from, to) {
  let row = [...Array(to.length + 1).keys()];
  for (let i = 1; i <= from.length; i++) {
    const next = [i];
    for (let j = 1; j <= to.length; j++)
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (from[i - 1] === to[j - 1] ? 0 : 1),
      );
    row = next;
  }
  return row.at(-1);
}
// These words change what a request means.
const meaningful = new Set(
  "in on at for with my not no and or you it don't dont never into".split(" "),
);
const known = commands.map((command) => {
  const letters = command.replaceAll(" ", "");
  // “The” can sound like “ze”, or be left out.
  const sounds = ["the", "ze", ""].map((the) =>
    sound(command.replace(" the ", the).replaceAll(" ", "")),
  );
  return { command, letters, sounds, words: command.split(" ") };
});
// The command that a whole transcript sounds like, if there is one.
function soundsLike(text) {
  const words = text.toLowerCase().match(/[\p{L}']+/gu) ?? [];
  const letters = words.join("").replaceAll("'", "");
  if (words.length > 6 || !/^[a-z]+$/.test(letters)) return;
  const heard = sound(letters);
  return known.find(
    (one) =>
      one.sounds.includes(heard) &&
      distance(letters, one.letters) <= one.letters.length * 0.4 &&
      words.every((word) => !meaningful.has(word) || one.words.includes(word)),
  )?.command;
}
module.exports = { soundsLike, commands };
