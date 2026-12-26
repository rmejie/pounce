// Draws the link preview, also the README header, from the app's icon and bar.
const { app, BrowserWindow } = require("electron");
const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const docs = join(__dirname, "../docs");
const width = 1280;
const height = 640;
const data = (file, type) =>
  `data:image/${type};base64,` + readFileSync(join(docs, file), "base64");
const page = `<!doctype html><meta charset="utf-8"><style>
  body { align-items: center; background: radial-gradient(circle at 50% 0, #34353b, #0b0b0d 72%); color: #fff;
    display: flex; flex-direction: column; font-family: "Segoe UI Variable Display", system-ui; height: ${height}px;
    justify-content: center; margin: 0; overflow: hidden }
  h1 { align-items: center; display: flex; font-size: 136px; font-weight: 650; gap: 32px; letter-spacing: -0.035em; line-height: 1; margin: 0 }
  h1 img { height: 132px }
  p { font-size: 42px; margin: 24px 0 38px }
  .bar { height: 88px }
  small { color: #c9cad1; font-size: 30px; margin-top: 38px }
</style><h1><img src="${data("icon.svg", "svg+xml")}">Pounce</h1>
<p>Your computer, by voice</p>
<img class="bar" src="${data("screenshots/bar-typing.png", "png")}">
<small>Open source. Use your ChatGPT plan, your own key or local AI.</small>`;
app
  .whenReady()
  .then(async () => {
    const window = new BrowserWindow({
      width,
      height,
      show: false,
      frame: false,
      webPreferences: { offscreen: true },
    });
    await window.loadURL(
      "data:text/html;base64," + Buffer.from(page).toString("base64"),
    );
    await new Promise((done) => setTimeout(done, 500));
    const picture = await window.webContents.capturePage();
    writeFileSync(
      join(docs, "social.png"),
      picture.resize({ width, height, quality: "best" }).toPNG(),
    );
    app.quit();
  })
  .catch((error) => {
    console.error(error);
    app.exit(1);
  });
