[← భాషలు](README.md) · తెలుగు · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — OpenAI Skydiveకు ఉత్తమ ఓపెన్ సోర్స్ ప్రత్యామ్నాయం

**Pounce అనేది macOS, Windows, Linux కోసం ఉచిత AI డెస్క్‌టాప్ సహాయకం.** యాప్‌లు తెరవమని, వేర్వేరు విండోల్లో క్లిక్ చేయమని, టైప్ చేయమని మాట్లాడి లేదా రాసి అడగండి. Codex ద్వారా [ChatGPT](#connections)ని వాడండి లేదా [Gemini Live](#connections)ని ఎంచుకోండి. ఇంటర్నెట్ లేకుండా పనిచేయడానికి [Ollama](#local), [Whisper](#local) వాడండి.

**[డౌన్‌లోడ్](#download)** · [త్వరగా ప్రారంభించండి](#quick-start) · [Pounce, OpenAI Skydive మధ్య పోలిక](#compare)

[కనెక్షన్, మోడల్ ఎంచుకోండి](#connections) · [మీ కంప్యూటర్‌లోనే నడపండి](#local) · [స్పందన వేగం](#latency) · [ఖర్చు](#costs) · [సోర్స్ నుంచి నిర్మించండి](#build-from-source)

<a id="download"></a>

## డౌన్‌లోడ్

[Pounce 1.0.2](https://github.com/rmejie/pounce/releases/tag/v1.0.2) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.2/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ట్రే నుండి లేదా **Settings → More → Updates** లో అప్‌డేట్‌ల కోసం చూడండి. Pounce రోజుకు ఒకసారి GitHub నుండి కొత్త వెర్షన్‌లను తెచ్చి, మీరు దాన్ని మూసినప్పుడు ఇన్‌స్టాల్ చేస్తుంది. `tar.gz` ను మీరే అప్‌డేట్ చేయాలి.

| OS | డౌన్‌లోడ్ | ఇన్‌స్టాల్ చేయండి |
| --- | --- | --- |
| Windows · x64 · 1.0.2 | [Setup EXE](https://github.com/rmejie/pounce/releases/download/v1.0.2/Pounce-1.0.2-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.2/Pounce-1.0.2-win-x64.zip) | ఇన్‌స్టాలర్ నడపండి. ZIP అయితే ఫోల్డర్ మొత్తాన్ని బయటకు తీసి `Pounce.exe` తెరవండి. |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.2/Pounce-1.0.2-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.2/Pounce-1.0.2-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.2/Pounce-1.0.2-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.2/Pounce-1.0.2-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.2/Pounce-1.0.2-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.2/Pounce-1.0.2-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

<a id="quick-start"></a>

## త్వరగా ప్రారంభించండి

1. Pounce తెరిచి సెటప్ అనుసరించండి. అది మైక్రోఫోన్‌ను పరీక్షిస్తుంది, AI ఎంచుకోవడంలో సహాయపడుతుంది, అవసరమైన అనుమతి అడుగుతుంది.
2. ఖాతా లేదా? **Decide later** ఎంచుకొని సెటప్ పూర్తి చేయండి. తర్వాత బార్‌లో `label నమస్కారం` అని టైప్ చేసి <kbd>Enter</kbd> నొక్కండి. ఒక లేబుల్ కొద్దిసేపు కనిపిస్తుంది. [`open downloads`](../commands.md) మీ డౌన్‌లోడ్ల ఫోల్డర్‌ను తెరుస్తుంది.
3. ఏదైనా పంపే, కొనే, తొలగించే, తరలించే లేదా రికార్డ్ చేసే ముందు Pounce అడుగుతుంది. **Allow** నొక్కండి లేదా చెప్పండి. చెల్లించడానికి లేదా తొలగించడానికి క్లిక్ చేయాలి లేదా కీలు నొక్కాలి.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

Mac, Windows లో వాయిస్ ముందే ఉంటుంది. అక్కడ మీ మాటలు డిఫాల్ట్‌గా మీ కంప్యూటర్‌లోనే టెక్స్ట్‌గా మారతాయి. లైవ్ సంభాషణలో మీ స్వరం ఆ AI కి వెళ్తుంది. **Turn speech into text on this computer** ఆఫ్‌లో ఉంటే ChatGPT కూడా మిమ్మల్ని నేరుగా వింటుంది. Linux లో మొదట అది ఆఫ్‌లో ఉంటుంది. మాట్లాడే ముందు **Settings → Voice** చూడండి. మైక్రోఫోన్ ఆఫ్‌లో ఉంటే **Settings → Access** తెరవండి.

> [!IMPORTANT]
> బార్ లేదా ట్రేలో **Stop** సెషన్ ముగిస్తుంది. గ్లోబల్ షార్ట్‌కట్ ఉన్నప్పుడు <kbd>Esc</kbd> పని ఆపుతుంది, ఒక సెకనులో మళ్లీ నొక్కితే బార్ దాగుతుంది. Hyprlandలో <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>కు `pounce --stop` కేటాయించవచ్చు. **Gemini Live, MiniCPM Live మీరు మౌనంగా ఉన్నా మైక్, ప్రధాన తెరను పంచుతాయి.** MiniCPM ఇదే కంప్యూటర్‌లో ప్రాసెస్ చేస్తుంది. **Start listening when Pounce opens** ఆన్‌లో ఉంటే యాప్ తెరవగానే షేరింగ్ మొదలవుతుంది. ప్రైవేట్ విండోలు మూసి పనిని గమనించండి. **Stop** ఇప్పటికే జరిగిన చర్యను వెనక్కి తీసుకోదు.

[Pounce · Security](../../SECURITY.md)

### తెలుగులో వాడండి

**Settings → Voice → Language** తెరవండి. భాషలు మారితే **Automatic** ఉంచండి లేదా చిన్న మాట ఆదేశాలకు, జవాబులకు తెలుగు ఎంచుకోండి. `కిందికి స్క్రోల్ చేయి` · `పైకి స్క్రోల్ చేయి` · `కాలిక్యులేటర్ తెరువు` · `బ్రౌజర్ తెరువు` టైప్ చేస్తే స్థానికంగా నడుస్తాయి. క్లిష్టమైన అభ్యర్థనలు, మాట్లాడే భాష మోడల్‌పై ఆధారపడతాయి.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## తెర చిత్రాలు

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Pounce, OpenAI Skydive మధ్య పోలిక

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| డౌన్‌లోడ్ | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| కనెక్షన్, మోడల్ ఎంచుకోండి | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [ఖర్చు](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT అవసరమా?** లేదు. యాప్‌లోని కమాండ్‌లకు ఖాతా అవసరం లేదు. క్లౌడ్ సేవలకు అదనపు రుసుము ఉండవచ్చు.

**ఇంటర్నెట్ లేకుండా వాయిస్ కమాండ్‌లు ఇవ్వవచ్చా?** అవును. **Keep it on this Mac** / **this PC** — ఒకసారి 1.9 GB డౌన్‌లోడ్ తర్వాత ప్రైవేట్, ఉచితం. [మీ కంప్యూటర్‌లోనే నడపండి](#local)

**నేను Pounceని ఏమి అడగవచ్చు?** “మైక్ మ్యూట్ చేసే బటన్ చూపించు.”

<a id="connections"></a>

## కనెక్షన్, మోడల్ ఎంచుకోండి

| **Settings → Your AI** | కనెక్షన్, మోడల్ ఎంచుకోండి |
| --- | --- |
| **Use ChatGPT** | మీ ChatGPT ప్లాన్‌ను ఉపయోగిస్తుంది. |
| **Keep it on this Mac** / **this PC** | ఒకసారి 1.9 GB డౌన్‌లోడ్ తర్వాత ప్రైవేట్, ఉచితం. |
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

## మీ కంప్యూటర్‌లోనే నడపండి

- **Keep it on this Mac** / **this PC** — ఒకసారి 1.9 GB డౌన్‌లోడ్ తర్వాత ప్రైవేట్, ఉచితం.
- **Connect your own server** — Linux లో లేదా మీ సొంత మోడల్ కోసం సర్వర్ ప్రారంభించి దాని చిరునామా ఇవ్వండి. Linux లో వాయిస్‌కు Whisper కావాలి.

```sh
git clone https://github.com/ggml-org/whisper.cpp.git
cd whisper.cpp
cmake -B build
cmake --build build --config Release
sh ./models/download-ggml-model.sh base
./build/bin/whisper-server --host 127.0.0.1 --port 8178 --language auto --model models/ggml-base.bin
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## స్పందన వేగం

యాప్ ఎప్పుడు తెర చిత్రాన్ని తీస్తుంది, కొన్ని మోడళ్లు ఒకే చెక్‌బాక్స్‌ను ఎందుకు తప్పించాయి, ప్రత్యక్ష ఆడియో, వీడియో పరీక్షల్లో ఏం తెలిసిందో రాశాను. [సాంకేతిక వ్యాసం](../inside-pounce/README.md)

Skydive పని చేస్తూనే తెరను చూసి, మాట వింటుంది. పూర్తి డెస్క్‌టాప్ సెషన్ కోసం OpenAI పబ్లిక్ API నాకు దొరకలేదు. Gemini Live పని మధ్యలో తెర మార్పులు తీసుకుంటుంది, వీడియో సెకనుకు ఒక ఫ్రేమ్ పరిమితి. Pounce మొదట అంతర్నిర్మిత ఆదేశం చూస్తుంది, అవసరమైతే తెరను చిత్రిస్తుంది.

మాట మధ్యలో నకిలీ తెరను నీలం నుంచి ఎరుపుకు మార్చాను. ఎనిమిది ప్రయత్నాల్లో ఎరుపు గుర్తించింది. Gemini 4 Live, Gemini 3.8 Live కనెక్షన్ మధ్య విలువలు 0.83, 3.47 సెకన్లు; మాట ముగింపు నుంచి మొదటి పని అభ్యర్థన వరకు 1.31, 1.16 సెకన్లు. కృత్రిమ మాట, నిజమైన API వాడాం. క్లిక్ లేదా టైపింగ్‌కు ముందే సమయం ఆపాం.

48 GB M3 Maxలో సిద్ధమైన Whisper స్క్రోల్ అభ్యర్థన 369 msలో, మళ్లీ 309 msలో ఇచ్చింది. తెర చిత్రం తీయలేదు. చిత్రం మెమరీలో ఉన్నప్పటి నుంచి స్థానం నిర్ధారణ వరకు మధ్య విలువ, ఏడింటిలో సరిగ్గా చూపినవి పట్టికలో ఉన్నాయి. తప్పిన ప్రయత్నాల సమయమూ ఉంది.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live సిద్ధంగా ఉన్న ఆరు పరీక్షల్లో కొత్త రంగు చెప్పింది. టెక్స్ట్ జవాబు మధ్య విలువ 1.31 సెకన్లు. వేరే పరీక్షలో **Memory Saver** కొలిచిన గరిష్ఠ మెమరీని 11.47 నుంచి 9.89 GiBకు తగ్గించింది.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ఖర్చు

Pounce ఉచితం. అంతర్నిర్మిత ఆదేశాలకు, స్థానిక మోడళ్లకు API ఫీజు లేదు. ChatGPT Codex కోటా వాడుతుంది. USD అంచనాలో గంటకు 6 సెకన్ల 30 ఆదేశాలు, ఒక్కోదానికి ఒక పని, తదుపరి జవాబు, ప్రతి మూడు ఆదేశాలకు కొత్త సెషన్. Gemini Liveలో ఆదేశాల సంఖ్య ఒకటే, షేరింగ్ సమయం వేరు.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min / h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md)

## అంతర్నిర్మిత ఆదేశాలు

తెర, మైక్ షేరింగ్ ఉంటే ముందుగా **Stop** నొక్కండి. `open calculator`, `open files`, `open browser` అందుబాటులో ఉన్న యాప్‌లు తెరుస్తాయి. `scroll down`, `scroll up 400`, `scroll down a little` పాయింటర్ కింద స్క్రోల్ చేస్తాయి.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` ప్రయత్నించండి. `click`ని <kbd>Enter</kbd>తో పంపండి. `type Hello` క్రియాశీల యాప్‌లో టైప్ చేస్తుంది. `press primary+a` Macలో Command+A, Windows, Linuxలో Ctrl+A పంపుతుంది. `label Look here` తాత్కాలిక లేబుల్ చూపుతుంది.

`screenshot` క్లిప్‌బోర్డ్‌ను తెర చిత్రంతో మారుస్తుంది. `record 3` Movies లేదా Videosలో శబ్దం లేని WebM సేవ్ చేస్తుంది, 1–15 సెకన్లు ఎంచుకోవచ్చు. Apple Silicon Macలో బార్ తెరిచి 20 సార్లు `label` పరీక్షలో తెర రిఫ్రెష్‌కు ముందు మధ్య విలువ 7.7 ms, 95వ పర్సంటైల్ 10.1 ms.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## సమస్యల పరిష్కారం

Mac, Windows లో వాయిస్ ముందే ఉంటుంది. అక్కడ మీ మాటలు డిఫాల్ట్‌గా మీ కంప్యూటర్‌లోనే టెక్స్ట్‌గా మారతాయి. లైవ్ సంభాషణలో మీ స్వరం ఆ AI కి వెళ్తుంది. **Turn speech into text on this computer** ఆఫ్‌లో ఉంటే ChatGPT కూడా మిమ్మల్ని నేరుగా వింటుంది. Linux లో మొదట అది ఆఫ్‌లో ఉంటుంది. మాట్లాడే ముందు **Settings → Voice** చూడండి. మైక్రోఫోన్ ఆఫ్‌లో ఉంటే **Settings → Access** తెరవండి. [GitHub Issues](https://github.com/rmejie/pounce/issues)

[Linux / Omarchy](../linux.md) · [`pounce.lua`](../../packaging/omarchy/pounce.lua) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## సోర్స్ నుంచి నిర్మించండి

Node.js 24, npm వాడండి. Linuxలో ముందుగా [డెస్క్‌టాప్ సాధనాలు](../linux.md) ఇన్‌స్టాల్ చేయండి.

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

`npm run check` ఫార్మాట్, ఆఫ్‌లైన్ పరీక్షలు, `npm run smoke` నకిలీ తెరతో వేరుగా గ్రాఫికల్ పరీక్ష, `npm run pack` ఇన్‌స్టాలర్ లేని యాప్, `npm run dist` ప్యాకేజీలు చేస్తాయి. `npm run test:local -- ollama` స్థానిక మోడల్ పరీక్ష. `npm run test:gemini` నిజమైన API వాడుతుంది, చార్జీలు రావచ్చు.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Pounce స్వతంత్ర ప్రాజెక్ట్. [MIT లైసెన్స్](../../LICENSE) కింద వాడవచ్చు, మార్చవచ్చు, ఫోర్క్ చేయవచ్చు. Pounce ఖాతా, ప్రైవేట్ సర్వర్ అవసరం లేదు. ఇతర మోడళ్లకు, సేవలకు వారి నిబంధనలు వర్తిస్తాయి. [పరీక్షలకు కృతజ్ఞతలు](../../demo/README.md#credits).

[LICENSE](../../LICENSE)
