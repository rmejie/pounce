[← Fiteny](README.md) · Malagasy · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — Ny safidy tsara indrindra misy kaody misokatra ho solon’ny OpenAI Skydive

**Pounce dia mpanampy AI maimaimpoana ho an’ny macOS, Windows ary Linux.** Angataho am-peo na an-tsoratra izy hanokatra rindranasa, hanindry bokotra ary hanoratra amin’ny varavarankely samihafa. Ampiasao ny [ChatGPT](#connections) amin’ny alalan’ny Codex na fidio ny [Gemini Live](#connections). Raha tsy misy internet dia ampiasao ny [Ollama](#local) sy [Whisper](#local).

**[Fampidinana](#download)** · [Fanombohana](#quick-start) · [Fampitahana an’i Pounce sy OpenAI Skydive](#compare)

[Baiko mandeha eo an-toerana](#commands) · [Fifidianana fifandraisana](#connections) · [Modely eo amin’ny solosaina](#local) · [Hafainganam-pamaliana](#latency) · [Sarany](#costs) · [Fananganana avy amin’ny kaody](#build-from-source)

<a id="download"></a>

## Fampidinana

[Pounce 1.0.1](https://github.com/rmejie/pounce/releases/tag/v1.0.1) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.1/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Rafitra | Fampidinana | Fametrahana |
| --- | --- | --- |
| Windows · x64 · 1.0.1 | [**EXE**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-win-x64.zip) | Alefaso `Setup.exe`. Raha ZIP no ampiasaina, vahao ny lahatahiry manontolo ary sokafy `Pounce.exe`. |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Tadiavo ao amin’ny tray na **Settings → More → Updates** ny fanavaozana. Maka ny version vaovao ao amin’ny GitHub indray mandeha isan’andro ny Pounce, ary mametraka azy rehefa mikatona. Ianao no manavao ny `tar.gz`.

<a id="quick-start"></a>

## Fanombohana

1. Sokafy ny Pounce ary araho ny fandrindrana. Mizaha ny mikrô izy, manampy anao hisafidy AI ary mangataka ny alalana ilainy.
2. Tsy manana kaonty? Safidio ny **Decide later** ary vitao ny fandrindrana. Avy eo soraty ao amin’ny bara ny `label Salama` dia tsindrio ny <kbd>Enter</kbd>. Hisy marika hiseho vetivety. Manokatra ny lahatahiry Downloads ny [`open downloads`](../commands.md).
3. Manontany ny Pounce alohan’ny handefasana, hividianana, hamafana, hamindrana na handraisana zavatra. Tsindrio na lazao ny **Allow**. Mila manindry amin’ny totozy na amin’ny fanalahidy ianao raha handoa na hamafa.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

Tafiditra ao amin’ny Mac sy Windows ny feo. Any, ny fitenenanao dia lasa soratra ao amin’ny solosainanao raha tsy ovainao. Amin’ny resaka mivantana, mandeha any amin’io AI io ny feonao. Mandre anao mivantana koa ny ChatGPT raha maty ny **Turn speech into text on this computer**, toy ny amin’ny voalohany ao amin’ny Linux. Jereo ny **Settings → Voice** alohan’ny hitenenanao. Raha maty ny mikrô, sokafy ny **Settings → Access**.

### Ampiasao ny fiteninao

Sokafy **Settings → Voice → Language**. Ampiasao **Automatic** hiovaova fiteny na fidio Malagasy. Andramo `Ahodino midina` amin’ny modely mahazo teny Malagasy. Miasa samirery ireo baiko eto ambany.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

<a id="commands"></a>

## Baiko mandeha eo an-toerana

| Baiko | Vokany |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Manokatra rindranasa misy. |
| `scroll down` · `scroll up 400` | Mampikorisa ny eo ambanin’ny fanondro. |
| `click` | Manindry eo amin’ny fanondro. Alefaso amin’ny Enter. |
| `type Hello` | Manoratra “Hello” amin’ny rindranasa miasa. |
| `press primary+a` | Mandefa Command+A amin’ny Mac na Ctrl+A amin’ny Windows sy Linux. |
| `label Salama` · `label Look here` | Maneho marika vetivety. |
| `screenshot` | Manolo ny tabilao fitadidiana amin’ny sary nalaina. |
| `record 3` | Mitahiry WebM tsy misy feo ao amin’ny Movies na Videos. Fidio 1–15 segondra. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Tsindrio **Stop** eo amin’ny bara na faritry ny fampandrenesana hampitsahatra fizarana. <kbd>Esc</kbd> mampijanona asa raha mandeha ny hitsin-dàlana. Tsindrio indray ao anatin’ny segondra iray hanafina ny bara. Ao amin’ny Hyprland, ataovy [Super + Alt + Esc](../../packaging/omarchy/pounce.lua) na alefaso `pounce --stop`. Tsy miverina ny asa efa vita.

<a id="compare"></a>

## Fampitahana an’i Pounce sy OpenAI Skydive

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Fampidinana | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Fifidianana fifandraisana | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Sarany](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Mila ChatGPT ve aho?** Tsia. Mandeha tsy mila kaonty ireo baiko efa ao amin’ny rindranasa. Mety hisy sarany fanampiny ny tolotra an-tambajotra.

**Afaka manome baiko am-peo ve aho raha tsy misy internet?** Eny. **Keep it on this Mac** / **this PC** — Tsiambaratelo sy maimaim-poana aorian’ny fisintonana 1.9 GB indray mandeha. [Modely eo amin’ny solosaina](#local)

**Inona no azoko angatahina amin’ny Pounce?** “Atoroy ahy ny bokotra hamonoana ny mikrô.”

<a id="connections"></a>

## Fifidianana fifandraisana

| **Settings → Your AI** | Fifidianana fifandraisana |
| --- | --- |
| **Use ChatGPT** | Mampiasa ny drafitra ChatGPT anao. |
| **Keep it on this Mac** / **this PC** | Tsiambaratelo sy maimaim-poana aorian’ny fisintonana 1.9 GB indray mandeha. |
| **Use an API key** | OpenAI · Google · OpenRouter · Vercel · DeepSeek · TrustedRouter |
| **Connect your own server** | [Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · LM Studio · vLLM · Azure OpenAI |

| **Use an API key** | **Model** | **Live conversation** |
| --- | --- | --- |
| [OpenAI API](https://platform.openai.com/api-keys) | `gpt-6.1-terra` | `gpt-realtime-2.1` |
| [Google AI Studio](https://aistudio.google.com/apikey) | `gemini-4-neon` | `gemini-4-live` |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `openai/gpt-6.1-terra` | `google/gemini-3.8-live` |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | `openai/gpt-6.1-terra` | – |
| [DeepSeek API](https://platform.deepseek.com/api_keys) | `deepseek-flash` | – |
| [TrustedRouter API](https://trustedrouter.com/console/api-keys) | `anthropic/claude-haiku-5.5` | – |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `TRUSTEDROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `DEEPSEEK_API_KEY` · `OPENAI_API_KEY`

[What leaves your computer? (English)](../../SECURITY.md#what-leaves-your-computer)

<a id="local"></a>

## Modely eo amin’ny solosaina

- **Keep it on this Mac** / **this PC** — Tsiambaratelo sy maimaim-poana aorian’ny fisintonana 1.9 GB indray mandeha.
- **Connect your own server** — Ao amin’ny Linux, na ho an’ny modely anao manokana, alefaso ny mpizara ary ampidiro ny adiresiny. Mila Whisper ny feo ao amin’ny Linux.

```sh
git clone https://github.com/ggml-org/whisper.cpp.git
cd whisper.cpp
cmake -B build
cmake --build build --config Release
sh ./models/download-ggml-model.sh base
./build/bin/whisper-server --host 127.0.0.1 --port 8178 --language auto --model models/ggml-base.bin
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Tsiambaratelo

Mizara mikrô sy seho voalohany i Gemini Live sy MiniCPM Live na mangina aza ianao. Eo amin’ny solosaina no iasan’i MiniCPM, ary mety hisy rakitra vonjimaika raha tapaka tampoka. **Start listening when Pounce opens** manomboka mizara raha vao misokatra. Akatona ny varavarankely manokana ary araho maso ny asa. Mety hisafidy bokotra diso ny modely na handray soratra anaty pejy ho baiko.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Hafainganam-pamaliana

Nandritra ny fitsapana niova avy amin’ny manga ho mena ny ambadika rehefa niteny. Valiny valo samy nilaza hoe mena. Ny fotoana fampifandraisana sy avy amin’ny faran’ny feo ka hatramin’ny fangatahana voalohany dia 0.83 sy 1.31 s ho an’ny Gemini 4 Live, 3.47 sy 1.16 s ho an’ny Gemini 3.8 Live tamin’ny OpenRouter. Tsy tafiditra ny fanindriana. Iray [isaky ny segondra](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ny sary azon’i Gemini alefa. Ny [Skydive](https://learn.chatgpt.com/docs/features/skydive) mandrefy ny fahitana fiovana sy ny fanindriana.

Tamin’ny M3 Max misy 48 GB, nangataka fampikorisana tao anatin’ny 369 ms avy amin’ny feo farany ny Whisper vonona, sy 309 ms tamin’ny famerenana. Tsy nilaina ny sary. 7.7 ms ny afovoan’ny fitsapana `label` 20. Tafiditra ao amin’ny tabilao ny andrana fito isaky ny modely, manomboka amin’ny sary ao amin’ny fitadidiana ka hatramin’ny fanamarinana ny marika. Nahita loko vaovao inenina tamin’ny enina ny MiniCPM, tamin’ny 1.31 s afovoany. Tamin’ny andrana hafa, nidina avy amin’ny 11.47 ho 9.89 GiB ny tampon’ny fitadidiana tamin’ny Memory Saver.

| Modely mahita sary | Fotoana afovoany | Marika tao amin’ny tanjona |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Pounce](../inside-pounce/README.md) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Sarany

Maimaim-poana ny Pounce. Tsy misy sarany API ny baiko sy modely eo an-toerana. Mampiasa ny anjara Codex ny ChatGPT. Ny tombana USD dia baiko 30 maharitra enina segondra isan’ora, hetsika sy fanarahana isaky ny baiko, ary fivoriana vaovao isaky ny baiko telo. Ny faharetan’ny fizarana no maha samy hafa ireo andalana Gemini Live.

| Fifandraisana | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min/h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md) · `npm run costs`

## Famahana olana

Tafiditra ao amin’ny Mac sy Windows ny feo. Any, ny fitenenanao dia lasa soratra ao amin’ny solosainanao raha tsy ovainao. Amin’ny resaka mivantana, mandeha any amin’io AI io ny feonao. Mandre anao mivantana koa ny ChatGPT raha maty ny **Turn speech into text on this computer**, toy ny amin’ny voalohany ao amin’ny Linux. Jereo ny **Settings → Voice** alohan’ny hitenenanao. Raha maty ny mikrô, sokafy ny **Settings → Access**. [GitHub Issues](https://github.com/rmejie/pounce/issues)

<a id="build-from-source"></a>

## Fananganana avy amin’ny kaody

Ampiasao Node.js 24 sy npm. Amin’ny Linux apetraho aloha ireo [fitaovana ho an’ny birao](../linux.md).

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

Ampiasao `npm run check` amin’ny endriky ny kaody sy fitsapana tsy mila aterineto, `npm run smoke` amin’ny fitsapana an-tsary, ary `npm run test:local -- ollama` amin’ny modely eo an-toerana. `npm run pack` sy `npm run dist -- --publish never` mamorona fonosana. Mety handoa API ny `npm run test:gemini`.

## Fandraisana anjara sy fahazoan-dalana

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Tetikasa mahaleo tena manana fahazoan-dalana MIT i Pounce. Azonao ampiasaina, ovana na anaovana dika manokana. Tsy ilaina ny kaonty Pounce na mpizara manokana. Manana fitsipika manokana ny tolotra sy modely avy amin’ny hafa.
