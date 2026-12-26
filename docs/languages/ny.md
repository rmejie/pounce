[← Zilankhulo](README.md) · Chichewa · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — Pulogalamu yabwino kwambiri ya khodi yotseguka yolowa m’malo mwa OpenAI Skydive

**Pounce ndi wothandizira wa AI waulere pa macOS, Windows ndi Linux.** Muuzeni ndi mawu kapena pomulembera kuti atsegule mapulogalamu, adine mabatani ndi kulemba m’mawindo osiyanasiyana. Gwiritsani ntchito [ChatGPT](#connections) kudzera mu Codex kapena sankhani [Gemini Live](#connections). Popanda intaneti, gwiritsani ntchito [Ollama](#local) ndi [Whisper](#local).

**[Tsitsani pulogalamu](#download)** · [Kuyamba kugwiritsa ntchito](#quick-start) · [Kuyerekezera Pounce ndi OpenAI Skydive](#compare)

[Malamulo a m’kompyuta](#commands) · [Sankhani kulumikiza](#connections) · [Mitundu yoyenda m’kompyuta](#local) · [Liwiro la mayankho](#latency) · [Mtengo](#costs) · [Mangani ndi khodi](#build-from-source)

<a id="download"></a>

## Tsitsani pulogalamu

[Pounce 1.0.0](https://github.com/rmejie/pounce/releases/tag/v1.0.0) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.0/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Makina | Tsitsani pulogalamu | Kuyika |
| --- | --- | --- |
| Windows · x64 · 1.0.0 | [**EXE**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-win-x64.zip) | Yambitsani `Setup.exe`. Pa ZIP, tulutsani chikwatu chonse ndi kutsegula `Pounce.exe`. |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Pezani zosintha mu tray kapena pa **Settings → More → Updates**. Pounce imatenga mitundu yatsopano ku GitHub kamodzi patsiku, ndipo imayiika mukatseka. Sinthani nokha fayilo ya `tar.gz`.

<a id="quick-start"></a>

## Kuyamba kugwiritsa ntchito

1. Tsegulani Pounce ndipo tsatirani kukonza. Imayesa maikolofoni, imakuthandizani kusankha AI, ndipo imapempha chilolezo chofunika.
2. Mulibe akaunti? Sankhani **Decide later** ndipo malizani kukonza. Kenako lembani `label Moni` pa bala ndipo dinani <kbd>Enter</kbd>. Chizindikiro chidzaoneka kwa kanthawi. [`open downloads`](../commands.md) imatsegula foda ya Downloads.
3. Pounce imafunsa isanatumize, kugula, kufufuta, kusuntha kapena kujambula chinthu. Dinani kapena nenani **Allow**. Kuti mulipire kapena kufufuta, muyenera kudina kapena kugwiritsa ntchito makiyi.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

Mawu ali kale pa Mac ndi Windows. Kumeneko, zolankhula zanu nthawi zambiri zimasanduka mawu olembedwa pa kompyuta yanu. Mukamacheza mwachindunji, mawu anu amapita ku AI imeneyo. ChatGPT imakumvaninso mwachindunji ngati **Turn speech into text on this computer** ndi yozimitsa, monga zimakhalira poyamba pa Linux. Onani **Settings → Voice** musanalankhule. Ngati maikolofoni ndi yozimitsa, tsegulani **Settings → Access**.

### Gwiritsani ntchito chilankhulo chanu

Tsegulani **Settings → Voice → Language**. **Automatic** imasintha zilankhulo, kapena sankhani Chichewa. Yesani `Kodi pa sikirini pali chiyani?` ndi mtundu womva Chichewa. Malamulo ali pansipa amagwira ntchito popanda mtundu wa AI.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

<a id="commands"></a>

## Malamulo a m’kompyuta

| Lamulo | Zotsatira |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Imatsegula pulogalamu yomwe ilipo. |
| `scroll down` · `scroll up 400` | Imasuntha pansi pa cholozera. |
| `click` | Imadina pomwe pali cholozera. Tumizani ndi Enter. |
| `type Hello` | Imalemba “Hello” mu pulogalamu yogwira. |
| `press primary+a` | Imatumiza Command+A pa Mac kapena Ctrl+A pa Windows ndi Linux. |
| `label Moni` · `label Look here` | Imaonetsa chizindikiro cha kanthawi. |
| `screenshot` | Imaika chithunzi cha chophimba m’malo mwa zomwe zili m’bolodi lokopera. |
| `record 3` | Imasunga WebM yopanda mawu mu Movies kapena Videos. Sankhani masekondi 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dinani **Stop** pa bala kapena pa thireyi kutha kugawana musanalembe. <kbd>Esc</kbd> imayimitsa ntchito ngati njira yachidule ikugwira. Kuyidinanso mkati mwa sekondi kumabisa bala. Pa Hyprland ikani [Super + Alt + Esc](../../packaging/omarchy/pounce.lua) kapena yendetsani `pounce --stop`. Zomwe zinachitika kale zimatsalabe.

<a id="compare"></a>

## Kuyerekezera Pounce ndi OpenAI Skydive

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Tsitsani pulogalamu | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Sankhani kulumikiza | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Mtengo](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Kodi ndikufunika ChatGPT?** Ayi. Malamulo omwe ali kale mu pulogalamuyi amagwira ntchito popanda akaunti. Ntchito za pa intaneti zingafune ndalama zina.

**Kodi ndingalamule ndi mawu popanda intaneti?** Inde. **Keep it on this Mac** / **this PC** — Zachinsinsi ndi zaulere mukatsitsa 1.9 GB kamodzi. [Mitundu yoyenda m’kompyuta](#local)

**Kodi ndingapemphe Pounce kuchita chiyani?** “Ndionetse batani lozimitsira maikolofoni.”

<a id="connections"></a>

## Sankhani kulumikiza

| **Settings → Your AI** | Sankhani kulumikiza |
| --- | --- |
| **Use ChatGPT** | Imagwiritsa ntchito pulani yanu ya ChatGPT. |
| **Keep it on this Mac** / **this PC** | Zachinsinsi ndi zaulere mukatsitsa 1.9 GB kamodzi. |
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

## Mitundu yoyenda m’kompyuta

- **Keep it on this Mac** / **this PC** — Zachinsinsi ndi zaulere mukatsitsa 1.9 GB kamodzi.
- **Connect your own server** — Pa Linux, kapena pa model yanu, yambitsani seva ndipo lembani adilesi yake. Mawu pa Linux amafuna Whisper.

```sh
git clone https://github.com/ggml-org/whisper.cpp.git
cd whisper.cpp
cmake -B build
cmake --build build --config Release
sh ./models/download-ggml-model.sh base
./build/bin/whisper-server --host 127.0.0.1 --port 8178 --language auto --model models/ggml-base.bin
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Zachinsinsi

Gemini Live ndi MiniCPM Live zimagawana maikolofoni ndi chophimba chachikulu ngakhale muli chete. MiniCPM imagwira m’kompyuta ndipo ingasiye mafayilo a kanthawi ikagwa. **Start listening when Pounce opens** imayamba kugawana mukatsegula. Tsekani mawindo achinsinsi ndipo yang’anirani zochita zake. Mtundu ungadina polakwika kapena kutenga mawu a pa tsamba ngati malamulo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Liwiro la mayankho

Mu mayeso maziko anasintha kuchokera kubuluu kupita ku wofiira mkati mwa mawu. Mayankho asanu ndi atatu anati wofiira. Kulumikiza ndiponso kuchokera pakutha kwa mawu mpaka pempho loyamba kunatenga 0.83 ndi 1.31 s pa Gemini 4 Live, 3.47 ndi 1.16 s pa Gemini 3.8 Live ya OpenRouter. Kudina sikunawerengedwe. Gemini imatumiza [chithunzi chimodzi pa sekondi](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Mayeso a [Skydive](https://learn.chatgpt.com/docs/features/skydive) amawerenga kuona kusintha ndi kudina.

Pa M3 Max ya 48 GB, Whisper yokonzeka inapempha kusuntha pa 369 ms kuchokera ku mawu omaliza ndi 309 ms pobwereza. Sanafune chithunzi. Nthawi yapakati ya `label` pa mayeso 20 inali 7.7 ms. Tebulo lili ndi mayeso asanu ndi awiri pa mtundu, kuchokera ku chithunzi m’chikumbukiro mpaka kutsimikizira chizindikiro. MiniCPM inazindikira mtundu watsopano ka 6 pa 6, pakati pa 1.31 s. Pa mayeso ena Memory Saver inatsitsa kukumbukira kuchokera pa 11.47 kufika pa 9.89 GiB.

| Mtundu wa zithunzi | Nthawi yapakati | Zizindikiro zolondola |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Pounce](../inside-pounce/README.md) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Mtengo

Pounce ndi yaulere. Malamulo ndi mitundu ya m’kompyuta zilibe mtengo wa API. ChatGPT imagwiritsa ntchito gawo la Codex. Kuyerekezera kwa USD kuli ndi malamulo 30 a masekondi 6 mu ola, chochita ndi kutsatira pa lamulo, ndi gawo latsopano pa malamulo atatu. Mizere ya Gemini Live imasiyana ndi nthawi yogawana.

| Kulumikiza | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min/h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md) · `npm run costs`

## Kuthetsa mavuto

Mawu ali kale pa Mac ndi Windows. Kumeneko, zolankhula zanu nthawi zambiri zimasanduka mawu olembedwa pa kompyuta yanu. Mukamacheza mwachindunji, mawu anu amapita ku AI imeneyo. ChatGPT imakumvaninso mwachindunji ngati **Turn speech into text on this computer** ndi yozimitsa, monga zimakhalira poyamba pa Linux. Onani **Settings → Voice** musanalankhule. Ngati maikolofoni ndi yozimitsa, tsegulani **Settings → Access**. [GitHub Issues](https://github.com/rmejie/pounce/issues)

<a id="build-from-source"></a>

## Mangani ndi khodi

Gwiritsani ntchito Node.js 24 ndi npm. Pa Linux yambani ndi [zida za pa desiki](../linux.md).

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

Yendetsani `npm run check` poyesa popanda intaneti, `npm run smoke` poyesa chophimba, ndi `npm run test:local -- ollama` poyesa mtundu wa m’kompyuta. `npm run pack` ndi `npm run dist -- --publish never` zimamanga mapaketi. `npm run test:gemini` ikhoza kulipiritsa API.

## Thandizo ndi layisensi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Pounce ndi ntchito yodziyimira yokha yokhala ndi layisensi ya MIT. Mungagwiritse ntchito, kusintha kapena kupanga kope lanu. Akaunti ya Pounce kapena seva yachinsinsi sifunika. Mitundu ndi mautumiki ena ali ndi malamulo awo.
