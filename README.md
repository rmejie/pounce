<p align="center">
  <img src="docs/social.png" width="640" alt="Pounce. Your computer, by voice.">
</p>

# Pounce

Pounce is a small bar that runs your computer for you. Say or type what you want. It reads your screen, then clicks, types, scrolls and opens things.

## Download

### [⬇ Download Pounce for Windows](https://github.com/rmejie/pounce/releases/download/v0.9.15/Pounce-0.9.15-win-x64-Setup.exe)

For 64-bit Windows 10 and 11. No administrator password needed.

[ZIP, no install](https://github.com/rmejie/pounce/releases/download/v0.9.15/Pounce-0.9.15-win-x64.zip) · [SHA-256 checksums](https://github.com/rmejie/pounce/releases/download/v0.9.15/SHA256SUMS) · [All releases](https://github.com/rmejie/pounce/releases)

The installer isn’t signed yet, so Windows may show **Windows protected your PC**. Choose **More info**, then **Run anyway**. This repository is private, so the links only work when you’re signed in to GitHub with access to it. On a Mac or Linux, [build it from source](#build-from-source).

## Pictures

<p align="center">
  <img src="docs/screenshots/looks.png" width="100%" alt="Setup in both looks. Mono is black and white over a night city. Daylight is blue and violet over clouds.">
</p>

<table>
<tr>
<td width="50%"><img src="docs/screenshots/setup-welcome.png" width="100%" alt="A cat walks over the rooftops at night. Your computer, by voice."></td>
<td width="50%"><img src="docs/screenshots/setup-ai.png" width="100%" alt="Choose your AI: ChatGPT Codex, Claude Code, Ollama, LM Studio, this PC, an API key or your own server"></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/bar-reply.png" width="100%" alt="An answer under the bar: Groceries by 142, Eating out by 141"></td>
<td width="50%"><img src="docs/screenshots/settings-main.png" width="100%" alt="Settings inside the bar, with your AI, voice, when to ask, access, shortcut and look"></td>
</tr>
</table>

## What it does

- **Quick commands** like “scroll down”, “new tab”, “undo” and “open calculator” run at once, without an AI. [Full list](docs/commands.md)
- **Bigger requests** go to the AI you choose. “Where did I go over budget?” or “Put my screenshots in a folder.”
- **Terminal.** Pounce can run a command for you. It shows the exact command and waits for your OK every time.
- **It asks first** before it sends, buys, deletes, moves or records anything. Press or say **Stop** to end what it’s doing.
- **Your language.** Scrolling and opening apps work in more than 60 languages, and 19 more common commands work in 14 of them. English has the full set. English with an accent works too. The app itself is in English, Spanish, French, German, Portuguese, Korean and Chinese.

## Choose your AI

| AI | What it needs |
| --- | --- |
| **ChatGPT Codex** | Your ChatGPT account. Uses your plan. |
| **Claude Code** | Claude Code on this computer. Uses your plan. |
| **Ollama** or **LM Studio** | A model you installed. Free and private. |
| **This PC** | One 1.9 GB download. Free and private. |
| **API key** | OpenAI, Google, OpenRouter, Vercel, DeepSeek or TrustedRouter. You pay them. |
| **Your own server** | Any address that speaks the OpenAI API. |

Speech becomes text on your computer. With an online AI, your request and a picture of your screen go to that company. [What goes where](SECURITY.md#what-leaves-your-computer) · [Costs](docs/costs.md) · [Local models](docs/local.md)

## Start

1. Open Pounce and follow setup. You can skip any step.
2. Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> from any app.
3. Say “scroll down”, or type `open downloads`.

## Build from source

You need [Node.js 24](https://nodejs.org). On Linux, install the [desktop tools](docs/linux.md) first.

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci --ignore-scripts
npm start
```

`npm run check` runs the tests. `npm run servers` and then `npm run dist` build the installer. [More for developers](CONTRIBUTING.md)

## More

[Commands](docs/commands.md) · [Speed](docs/fast-voice.md) · [Privacy and security](SECURITY.md) · [Every feature](PRODUCT.md) · [Guides in 74 languages](docs/languages/README.md) · [Report a bug](https://github.com/rmejie/pounce/issues/new?template=bug.yml)

[MIT license](LICENSE)
