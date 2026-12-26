[← Mitauro](README.md) · chiShona · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — Chirongwa chakanakisisa chine kodhi yakavhurika chinotsiva OpenAI Skydive

**Pounce mubatsiri weAI wepachena pa macOS, Windows neLinux.** Muudze nezwi kana kunyora kuti avhure mapurogiramu, adzvanye mabhatani uye anyore mumahwindo akasiyana. Shandisa [ChatGPT](#connections) kuburikidza neCodex kana sarudza [Gemini Live](#connections). Kana usina indaneti, shandisa [Ollama](#local) ne[Whisper](#local).

**[Dhaunirodha](#download)** · [Kutanga kushandisa](#quick-start) · [Kuenzanisa Pounce neOpenAI Skydive](#compare)

[Mirayiro yemukombiyuta](#commands) · [Sarudza chinobatanidza](#connections) · [Modhi dzemukombiyuta](#local) · [Kukurumidza kupindura](#latency) · [Mari](#costs) · [Kuvaka nekodhi](#build-from-source)

<a id="download"></a>

## Dhaunirodha

[Pounce 1.0.1](https://github.com/rmejie/pounce/releases/tag/v1.0.1) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.1/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sisitimu | Dhaunirodha | Kuisa |
| --- | --- | --- |
| Windows · x64 · 1.0.1 | [**EXE**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-win-x64.zip) | Mhanyisa `Setup.exe`. PaZIP buritsa forodha yose wovhura `Pounce.exe`. |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Tsvaga zvitsva mutray kana pa **Settings → More → Updates**. Pounce inotora mavhezheni matsva kuGitHub kamwe pazuva, uye inoaisa paunoivhara. Vandudza `tar.gz` iwe pachako.

<a id="quick-start"></a>

## Kutanga kushandisa

1. Vhura Pounce wotevera kugadzirisa. Inoyedza maikorofoni yako, inokubatsira kusarudza AI, uye inokumbira mvumo yainoda.
2. Hauna account? Sarudza **Decide later** wopedza kugadzirisa. Wobva wanyora `label Mhoro` mubhaa wodzvanya <kbd>Enter</kbd>. Chiratidzo chinoonekwa kwenguva pfupi. [`open downloads`](../commands.md) inovhura folda yeDownloads.
3. Pounce inobvunza isati yatumira, yatenga, yadzima, yafambisa kana kurekodha chinhu. Dzvanya kana kuti taura **Allow**. Kuti ubhadhare kana kudzima, unofanira kudzvanya nembeva kana makiyi.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

Inzwi rinosanganisirwa paMac neWindows. Ipapo, zvaunotaura zvinowanzoshandurwa kuita mavara pakombiyuta yako. Muhurukuro yepanguva iyoyo, inzwi rako rinoenda kuAI iyoyo. ChatGPT inokunzwawo zvakananga kana **Turn speech into text on this computer** yakadzimwa, sezvazviri pakutanga paLinux. Tarisa **Settings → Voice** usati wataura. Kana maikorofoni yakadzimwa, vhura **Settings → Access**.

### Shandisa mutauro wako

Vhura **Settings → Voice → Language**. Shandisa **Automatic** kuchinja mitauro kana sarudza chiShona. Kuti uedze modhi inonzwisisa chiShona, nyora `Chii chiri pachidzitiro?`. Mirayiro iri pasi inoshanda pasina modhi.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

<a id="commands"></a>

## Mirayiro yemukombiyuta

| Murayiro | Zvinoitika |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Inovhura app iripo. |
| `scroll down` · `scroll up 400` | Inofambisa peji pasi pechinongedzo. |
| `click` | Inodzvanya pane chinongedzo. Tumira neEnter. |
| `type Hello` | Inonyora “Hello” muapp iri kushanda. |
| `press primary+a` | Inotumira Command+A paMac kana Ctrl+A paWindows neLinux. |
| `label Mhoro` · `label Look here` | Inoratidza chinyorwa chenguva pfupi. |
| `screenshot` | Inotsiva zviri muclipboard nemufananidzo wechidzitiro. |
| `record 3` | Inochengeta WebM isina ruzha muMovies kana Videos. Sarudza masekonzi 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dzvanya **Stop** mubha kana mutireyi kuti upedze kugovera usati wanyora murayiro. <kbd>Esc</kbd> inomisa basa kana chidimburiso chichishanda. Kudzvanya kechipiri musekondi imwe kunovanza bha. PaHyprland ronga [Super + Alt + Esc](../../packaging/omarchy/pounce.lua) kana mhanyisa `pounce --stop`. Zvakatotumirwa zvinoramba zviripo.

<a id="compare"></a>

## Kuenzanisa Pounce neOpenAI Skydive

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Dhaunirodha | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Sarudza chinobatanidza | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Mari](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ndinofanira kushandisa ChatGPT here?** Kwete. Mirayiro iri muchirongwa inoshanda usina akaundi. Masevhisi epaindaneti anogona kubhadharisa imwe mari.

**Ndingapa mirayiro nezwi pasina indaneti here?** Hongu. **Keep it on this Mac** / **this PC** — Zvakavanzika uye zvemahara mushure mekudhaunirodha 1.9 GB kamwe chete. [Modhi dzemukombiyuta](#local)

**Chii chandingakumbira Pounce kuti iite?** “Ndiratidze bhatani rekudzima maikorofoni.”

<a id="connections"></a>

## Sarudza chinobatanidza

| **Settings → Your AI** | Sarudza chinobatanidza |
| --- | --- |
| **Use ChatGPT** | Inoshandisa chirongwa chako cheChatGPT. |
| **Keep it on this Mac** / **this PC** | Zvakavanzika uye zvemahara mushure mekudhaunirodha 1.9 GB kamwe chete. |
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

## Modhi dzemukombiyuta

- **Keep it on this Mac** / **this PC** — Zvakavanzika uye zvemahara mushure mekudhaunirodha 1.9 GB kamwe chete.
- **Connect your own server** — PaLinux, kana kumodeli yako, tangisa server woisa kero yayo. Inzwi paLinux rinoda Whisper.

```sh
git clone https://github.com/ggml-org/whisper.cpp.git
cd whisper.cpp
cmake -B build
cmake --build build --config Release
sh ./models/download-ggml-model.sh base
./build/bin/whisper-server --host 127.0.0.1 --port 8178 --language auto --model models/ggml-base.bin
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Zvakavanzika

Gemini Live neMiniCPM Live zvinogovera maikorofoni nechidzitiro chikuru kunyange wakanyarara. MiniCPM inoshanda mukombiyuta uye inogona kusiya mafaira enguva pfupi kana yakundikana. **Start listening when Pounce opens** inotanga kugovera paunovhura. Vhara mahwindo ane zvakavanzika uye tarisa zviito. Modhi inogona kusarudza bhatani risiri iro kana kufunga kuti zvinyorwa zvepeji mirayiro.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Kukurumidza kupindura

Muyedzo, mavara akachinja kubva kubhuruu kuenda kutsvuku pakati pekutaura. Mhinduro sere dzakati tsvuku. Kubatana uye kubva pakuguma kwezwi kusvika pakukumbira chiito zvakatora 0.83 ne1.31 s muGemini 4 Live, 3.47 ne1.16 s muGemini 3.8 Live yeOpenRouter. Kudzvanya hakuna kuverengwa. Gemini inotumira [mufananidzo mumwe pasekondi](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Muyedzo we [Skydive](https://learn.chatgpt.com/docs/features/skydive) unoverenga kuona shanduko nekudzvanya.

PaM3 Max ine 48 GB, Whisper yakagadzirira yakakumbira kufambisa peji pa369 ms kubva pakupedzisira kwezwi, ne309 ms pakudzokorora. Haina kuda mufananidzo. `label` yakatora 7.7 ms pakati pemiedzo 20 bha rakavhurika. Tafura ine miyedzo minomwe pamodhi kubva pamufananidzo mundangariro kusvika pakutarisa chiratidzo. MiniCPM yakaziva ruvara rutsva mumiedzo mitanhatu pane mitanhatu pa1.31 s. Memory Saver yakadzikisa ndangariro kubva pa11.47 kusvika 9.89 GiB mune mumwe muedzo.

| Modhi yemifananidzo | Nguva yepakati | Zviratidzo zvarova chinangwa |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Pounce](../inside-pounce/README.md) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Mari

Pounce ndeyemahara. Mirayiro nemodhi dzemukombiyuta hazvina muripo weAPI. ChatGPT inoshandisa mugove weCodex. Fungidziro yeUSD inoti mirayiro 30 ine masekonzi matanhatu paawa, chiito nekutevera pamurayiro, nechikamu chitsva pamirayiro mitatu. Mitsara miviri yeGemini Live inosiyana nenguva yokugovera.

| Chinobatanidza | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min/h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md) · `npm run costs`

## Kugadzirisa matambudziko

Inzwi rinosanganisirwa paMac neWindows. Ipapo, zvaunotaura zvinowanzoshandurwa kuita mavara pakombiyuta yako. Muhurukuro yepanguva iyoyo, inzwi rako rinoenda kuAI iyoyo. ChatGPT inokunzwawo zvakananga kana **Turn speech into text on this computer** yakadzimwa, sezvazviri pakutanga paLinux. Tarisa **Settings → Voice** usati wataura. Kana maikorofoni yakadzimwa, vhura **Settings → Access**. [GitHub Issues](https://github.com/rmejie/pounce/issues)

<a id="build-from-source"></a>

## Kuvaka nekodhi

Shandisa Node.js 24 nenpm. PaLinux tanga ne [maturusi edesktop](../linux.md).

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

Shandisa `npm run check` kuongorora fomati nemiedzo isina indaneti, `npm run smoke` pamuedzo wechidzitiro uye `npm run test:local -- ollama` pamodhi yemukombiyuta. `npm run pack` ne `npm run dist -- --publish never` zvinovaka mapakeji. `npm run test:gemini` inogona kubhadharisa API.

## Mupiro nerezinesi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Pounce ipurojekiti yakazvimirira ine rezinesi reMIT. Unogona kuishandisa, kuichinja kana kuita kopi yako. Hapadiwi akaundi yePounce kana sevha yakavanzika. Mamwe mamodhi nemasevhisi ane mitemo yawo.
