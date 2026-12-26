[← Indimi](README.md) · Ikinyarwanda · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — Porogaramu ifite kode ifunguye irusha izindi gusimbura OpenAI Skydive

**Pounce ni umufasha wa AI w’ubuntu kuri macOS, Windows na Linux.** Ukoresheje ijwi cyangwa inyandiko, musabe gufungura porogaramu, gukanda kuri buto no kwandika mu madirishya atandukanye. Koresha [ChatGPT](#connections) unyuze kuri Codex cyangwa uhitemo [Gemini Live](#connections). Ukoresheje [Ollama](#local) na [Whisper](#local) ushobora gukora udafite interineti.

**[Kumanura](#download)** · [Gutangiza](#quick-start) · [Itandukaniro rya Pounce na OpenAI Skydive](#compare)

[Amabwiriza ya mudasobwa](#commands) · [Guhitamo ihuriro](#connections) · [Moderi zikora kuri mudasobwa](#local) · [Umuvuduko w’igisubizo](#latency) · [Ibiciro](#costs) · [Kubaka ukoresheje kode](#build-from-source)

<a id="download"></a>

## Kumanura

[Pounce 1.0.0](https://github.com/rmejie/pounce/releases/tag/v1.0.0) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.0/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sisitemu | Kumanura | Gushyiramo |
| --- | --- | --- |
| Windows · x64 · 1.0.0 | [**EXE**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-win-x64.zip) | Koresha `Setup.exe`. Kuri ZIP, pakurura ububiko bwose ukore `Pounce.exe`. |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Shakira amavugurura muri tray cyangwa muri **Settings → More → Updates**. Pounce ikura verisiyo nshya kuri GitHub rimwe ku munsi, ikazishyiramo iyo uyifunze. Vugurura `tar.gz` wowe ubwawe.

<a id="quick-start"></a>

## Gutangiza

1. Fungura Pounce ukurikize igenamiterere. Igerageza mikoro yawe, igufasha guhitamo AI, kandi isaba uburenganzira ikeneye.
2. Nta konti ufite? Hitamo **Decide later** urangize igenamiterere. Hanyuma wandike `label Muraho` mu murongo ukande <kbd>Enter</kbd>. Akarango kagaragara akanya gato. [`open downloads`](../commands.md) ifungura ububiko bwa Downloads.
3. Pounce ibaza mbere yo kohereza, kugura, gusiba, kwimura cyangwa gufata amashusho y’ikintu. Kanda cyangwa uvuge **Allow**. Kwishyura cyangwa gusiba bisaba gukanda n’imbeba cyangwa ku mfunguzo.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

Ijwi ririmo kuri Mac na Windows. Aho, ibyo uvuga bisanzwe bihinduka inyandiko kuri mudasobwa yawe. Mu kiganiro cy’ako kanya, ijwi ryawe rijya kuri iyo AI. ChatGPT na yo irakumva mu buryo butaziguye iyo **Turn speech into text on this computer** izimije, nk’uko biba bimeze mu ntangiriro kuri Linux. Reba **Settings → Voice** mbere yo kuvuga. Niba mikoro izimije, fungura **Settings → Access**.

### Koresha ururimi rwawe

Fungura **Settings → Voice → Language**. Koresha **Automatic** guhindura indimi cyangwa uhitemo Ikinyarwanda. Gerageza `Ni iki kiri kuri ekara?` kuri moderi yumva Ikinyarwanda. Amabwiriza ari hasi akora nta moderi.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

<a id="commands"></a>

## Amabwiriza ya mudasobwa

| Itegeko | Igikorwa |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ifungura porogaramu ihari. |
| `scroll down` · `scroll up 400` | Izamura cyangwa imanura ahari akambi. |
| `click` | Ikanda aho akambi kari. Ohereza na Enter. |
| `type Hello` | Yandika “Hello” muri porogaramu ikora. |
| `press primary+a` | Yohereza Command+A kuri Mac cyangwa Ctrl+A kuri Windows na Linux. |
| `label Muraho` · `label Look here` | Yerekana inyandiko y’igihe gito. |
| `screenshot` | Ishyira ifoto mu bubiko bw’ibyakoporowe. |
| `record 3` | Ibika WebM itavuga muri Movies cyangwa Videos. Hitamo amasegonda 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Kanda **Stop** ku murongo cyangwa mu gace ka sisitemu kugira ngo urangize gusangira mbere yo kwandika. <kbd>Esc</kbd> ihagarika umurimo niba ihinanzira rikora. Kuyikanda bwa kabiri mu isegonda bihisha umurongo. Kuri Hyprland koresha [Super + Alt + Esc](../../packaging/omarchy/pounce.lua) cyangwa `pounce --stop`. Igikorwa cyabaye kigumaho.

<a id="compare"></a>

## Itandukaniro rya Pounce na OpenAI Skydive

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Kumanura | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Guhitamo ihuriro | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ibiciro](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Nkeneye ChatGPT?** Oya. Amabwiriza asanzwe muri porogaramu akora nta konti. Serivisi zo kuri interineti zishobora kwishyuza amafaranga y’inyongera.

**Nshobora gukoresha ijwi nta interineti?** Yego. **Keep it on this Mac** / **this PC** — Ni ibanga kandi ni ubuntu nyuma yo gukurura 1.9 GB inshuro imwe. [Moderi zikora kuri mudasobwa](#local)

**Ni iki nasaba Pounce?** “Nyereka buto yo kuzimya mikoro.”

<a id="connections"></a>

## Guhitamo ihuriro

| **Settings → Your AI** | Guhitamo ihuriro |
| --- | --- |
| **Use ChatGPT** | Ikoresha ifatabuguzi ryawe rya ChatGPT. |
| **Keep it on this Mac** / **this PC** | Ni ibanga kandi ni ubuntu nyuma yo gukurura 1.9 GB inshuro imwe. |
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

## Moderi zikora kuri mudasobwa

- **Keep it on this Mac** / **this PC** — Ni ibanga kandi ni ubuntu nyuma yo gukurura 1.9 GB inshuro imwe.
- **Connect your own server** — Kuri Linux, cyangwa kuri moderi yawe bwite, tangiza seriveri wandike aderesi yayo. Ijwi kuri Linux rikenera Whisper.

```sh
git clone https://github.com/ggml-org/whisper.cpp.git
cd whisper.cpp
cmake -B build
cmake --build build --config Release
sh ./models/download-ggml-model.sh base
./build/bin/whisper-server --host 127.0.0.1 --port 8178 --language auto --model models/ggml-base.bin
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Ibanga

Gemini Live na MiniCPM Live bisangira mikoro na ekara nkuru n’iyo ucecetse. MiniCPM ikorera kuri mudasobwa, ikaba yasiga amadosiye y’igihe gito iramutse ihagaze gitunguranye. **Start listening when Pounce opens** itangira gusangira porogaramu ifunguwe. Funga amadirishya y’ibanga kandi ukurikirane ibikorwa. Moderi ishobora kwibeshya kuri buto cyangwa gufata amagambo yo ku rupapuro nk’amabwiriza.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Umuvuduko w’igisubizo

Mu igerageza, inyuma yahindutse iva ku bururu iba umutuku mu gihe cy’ijwi. Ibisubizo umunani byose byavuze umutuku. Igihe cyo guhuza n’icyo kuva ijwi rirangiye kugeza ku cyifuzo cya mbere byari 0.83 na 1.31 s kuri Gemini 4 Live, 3.47 na 1.16 s kuri Gemini 3.8 Live ya OpenRouter. Gukanda ntibyabazwe. Gemini yohereza [ifoto imwe mu isegonda](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Igerageza rya [Skydive](https://learn.chatgpt.com/docs/features/skydive) ribara kubona impinduka no gukanda.

Kuri M3 Max ya 48 GB, Whisper yiteguye yasabye kumanura ekara nyuma ya 369 ms uhereye ku jwi rya nyuma, na 309 ms isubiwemo. Ifoto ntiyakenewe. `label` yagize hagati ya 7.7 ms mu magerageza 20 umurongo ufunguye. Imbonerahamwe irimo igerageza ririndwi kuri moderi, kuva ku ifoto mu bubiko bw’igihe gito kugeza kugenzura ikimenyetso. MiniCPM yatahuye ibara rishya inshuro esheshatu kuri esheshatu muri 1.31 s. Mu kindi igerageza Memory Saver yagabanyije ububiko bwakoreshejwe cyane kuva kuri 11.47 kugera kuri 9.89 GiB.

| Moderi y’amashusho | Igihe cyo hagati | Ibimenyetso byageze neza |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Pounce](../inside-pounce/README.md) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ibiciro

Pounce ni ubuntu. Amabwiriza na moderi bya mudasobwa nta kiguzi cya API. ChatGPT ikoresha umugabane wa Codex. Ikigereranyo cya USD gikoresha amabwiriza 30 y’amasegonda atandatu mu isaha, igikorwa no gukurikirana kuri buri bwiriza, n’isomo rishya nyuma y’amabwiriza atatu. Imirongo ya Gemini Live itandukaniye ku gihe cyo gusangira.

| Ihuriro | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min/h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md) · `npm run costs`

## Gukemura ibibazo

Ijwi ririmo kuri Mac na Windows. Aho, ibyo uvuga bisanzwe bihinduka inyandiko kuri mudasobwa yawe. Mu kiganiro cy’ako kanya, ijwi ryawe rijya kuri iyo AI. ChatGPT na yo irakumva mu buryo butaziguye iyo **Turn speech into text on this computer** izimije, nk’uko biba bimeze mu ntangiriro kuri Linux. Reba **Settings → Voice** mbere yo kuvuga. Niba mikoro izimije, fungura **Settings → Access**. [GitHub Issues](https://github.com/rmejie/pounce/issues)

<a id="build-from-source"></a>

## Kubaka ukoresheje kode

Koresha Node.js 24 na npm. Kuri Linux banza ushyiremo [ibikoresho bya mudasobwa](../linux.md).

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

Koresha `npm run check` kugenzura kode no gukora ibizamini nta interineti, `npm run smoke` kugerageza ibishushanyo, na `npm run test:local -- ollama` kuri moderi ya mudasobwa. `npm run pack` na `npm run dist -- --publish never` byubaka amapaki. `npm run test:gemini` ishobora kwishyurwa kuri API.

## Uruhare n’uruhushya

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Pounce ni umushinga wigenga ufite uruhushya rwa MIT. Ushobora kuwukoresha, kuwuhindura cyangwa gukora kopi yawe. Nta konti ya Pounce cyangwa seriveri yihariye bisabwa. Serivisi na moderi by’abandi bifite amategeko yabyo.
