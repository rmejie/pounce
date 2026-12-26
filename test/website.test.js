const test = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");
const { version } = require("../package.json");

const docs = join(__dirname, "../docs");
const page = readFileSync(join(docs, "index.html"), "utf8");
const links = [...page.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map(
  (match) => match[1],
);

test("every link inside the website leads somewhere", () => {
  const ids = new Set(
    [...page.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]),
  );
  for (const link of links) {
    if (/^https:/.test(link)) continue;
    const [file, hash] = link.split("#");
    if (file) assert.ok(existsSync(join(docs, file)), link);
    else assert.ok(ids.has(hash), link);
  }
  // Other pages and the README link to these.
  for (const id of ["get", "latency", "questions"]) assert.ok(ids.has(id), id);
});

test("the website offers the current version for every system", () => {
  const downloads = links.filter((link) => link.includes("/download/"));
  const base = `https://github.com/rmejie/pounce/releases/download/v${version}/Pounce-${version}-`;
  assert.deepEqual(
    downloads,
    [
      "win-x64-Setup.exe",
      "mac-arm64.dmg",
      "mac-x64.dmg",
      "linux-x64.AppImage",
    ].map((file) => base + file),
  );
  assert.match(page, new RegExp(`Version ${version.replaceAll(".", "\\.")},`));
});

test("the website loads nothing from other servers", () => {
  const loaded = [
    ...page.matchAll(
      /<(?:script|img|source|track|link rel="stylesheet")[^>]*\s(?:src|href)="([^"]+)"/g,
    ),
  ].map((match) => match[1]);
  assert.ok(loaded.length > 5);
  for (const file of loaded) assert.doesNotMatch(file, /^(?:https?:)?\/\//);
  for (const file of ["site.css", "site.js"])
    assert.doesNotMatch(
      readFileSync(join(docs, file), "utf8"),
      /https?:|fetch\(|XMLHttpRequest|sendBeacon/,
    );
});
