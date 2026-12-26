[← ভাষাসমূহ](README.md) · বাংলা · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — OpenAI Skydive-এর সেরা ওপেন সোর্স বিকল্প

**Pounce হলো macOS, Windows ও Linux-এর জন্য বিনামূল্যের AI ডেস্কটপ এজেন্ট।** মুখে বলে বা লিখে এটিকে দিয়ে অ্যাপ খুলুন, বিভিন্ন উইন্ডোতে ক্লিক করুন বা লেখা টাইপ করান। Codex দিয়ে [ChatGPT](#connections) অথবা সরাসরি [Gemini Live](#connections) ব্যবহার করুন। অফলাইনে কাজ করতে বেছে নিন [Ollama](#local) ও [Whisper](#local)।

**[ডাউনলোড](#download)** · [দ্রুত শুরু](#quick-start) · [Pounce ও OpenAI Skydive-এর তুলনা](#compare)

[সংযোগ ও মডেল বাছাই](#connections) · [নিজের কম্পিউটারে চালান](#local) · [কত দ্রুত সাড়া দেয়](#latency) · [খরচ](#costs) · [সোর্স কোড থেকে তৈরি](#build-from-source)

<a id="download"></a>

## ডাউনলোড

[Pounce 1.0.0](https://github.com/rmejie/pounce/releases/tag/v1.0.0) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.0/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ট্রে থেকে অথবা **Settings → More → Updates**-এ আপডেট খুঁজুন। Pounce দিনে একবার GitHub থেকে নতুন সংস্করণ নামায় এবং আপনি এটি বন্ধ করলে ইনস্টল করে। `tar.gz` নিজে আপডেট করুন।

| OS | ডাউনলোড | ইনস্টল |
| --- | --- | --- |
| Windows · x64 · 1.0.0 | [Setup EXE](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-win-x64.zip) | ইনস্টলার চালান। ZIP নিলে পুরো ফোল্ডারটি বের করে `Pounce.exe` চালান। |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

<a id="quick-start"></a>

## দ্রুত শুরু

1. Pounce খুলে সেটআপ অনুসরণ করুন। এটি মাইক্রোফোন পরীক্ষা করে, AI বেছে নিতে সাহায্য করে এবং দরকারি অনুমতি চায়।
2. অ্যাকাউন্ট নেই? **Decide later** বেছে নিয়ে সেটআপ শেষ করুন। তারপর বারে `label স্বাগতম` লিখে <kbd>Enter</kbd> চাপুন। অল্প সময়ের জন্য একটি লেবেল দেখা যাবে। [`open downloads`](../commands.md) আপনার ডাউনলোড ফোল্ডার খোলে।
3. কিছু পাঠানো, কেনা, মোছা, সরানো বা রেকর্ড করার আগে Pounce জিজ্ঞাসা করে। **Allow** চাপুন বা বলুন। টাকা দিতে বা মুছতে ক্লিক করতে হবে বা কী চাপতে হবে।

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

Mac ও Windows-এ ভয়েস সঙ্গেই থাকে। সেখানে আপনার কথা ডিফল্টভাবে আপনার কম্পিউটারেই লেখায় রূপান্তরিত হয়। লাইভ কথোপকথনে আপনার কণ্ঠ সেই AI-এর কাছে যায়। **Turn speech into text on this computer** বন্ধ থাকলে ChatGPT-ও সরাসরি আপনার কথা শোনে, Linux-এ শুরুতে এটি বন্ধই থাকে। কথা বলার আগে **Settings → Voice** দেখে নিন। মাইক্রোফোন বন্ধ থাকলে **Settings → Access** খুলুন।

> [!IMPORTANT]
> বার বা ট্রের **Stop** চাপলেই সেশন শেষ। গ্লোবাল শর্টকাট থাকলে কাজ থামাতে <kbd>Esc</kbd> চাপুন এবং এক সেকেন্ডের মধ্যে আবার চাপলে বার লুকাবে। Hyprland-এ `pounce --stop`-এর জন্য <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> বাঁধতে পারেন। **আপনি চুপ থাকলেও Gemini Live ও MiniCPM Live মাইক আর নির্বাচিত স্ক্রিন শেয়ার করতে থাকে।** MiniCPM এই কম্পিউটারেই প্রক্রিয়া করে। **Start listening when Pounce opens** চালু থাকলে বার খোলার সঙ্গে শেয়ার শুরু হয়। ব্যক্তিগত উইন্ডো বন্ধ রাখুন, কাজ দেখুন। **Stop** হয়ে যাওয়া ক্লিক বা টাইপ ফিরিয়ে দিতে পারে না।

[Pounce · Security](../../SECURITY.md)

### বাংলায় ব্যবহার

**Settings → Voice → Language** খুলুন। ভাষা বদলাতে **Automatic** রাখুন বা ছোট নির্দেশ ও উত্তরের জন্য বাংলা বেছে নিন। `নিচে স্ক্রল করুন` · `উপরে স্ক্রল করো` · `ক্যালকুলেটর খোলো` · `ব্রাউজার খোলো` লিখলে স্থানীয়ভাবে চলে। কণ্ঠ ও জটিল অনুরোধ মডেলের ওপর নির্ভর করে।

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Pounce-এর পর্দা

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Pounce ও OpenAI Skydive-এর তুলনা

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ডাউনলোড | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| সংযোগ ও মডেল বাছাই | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [খরচ](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT কি লাগবে?** না। বিল্ট-ইন কমান্ডের জন্য অ্যাকাউন্ট লাগে না। ক্লাউড পরিষেবার জন্য আলাদা খরচ হতে পারে।

**ইন্টারনেট ছাড়া কি মুখে বলে কাজ করা যায়?** হ্যাঁ। **Keep it on this Mac** / **this PC** — একবার 1.9 GB ডাউনলোডের পর ব্যক্তিগত ও বিনামূল্যে। [নিজের কম্পিউটারে চালান](#local)

**Pounce-কে কী বলতে পারি?** “মাইক বন্ধ করার বোতামটা দেখাও।”

<a id="connections"></a>

## সংযোগ ও মডেল বাছাই

| **Settings → Your AI** | সংযোগ ও মডেল বাছাই |
| --- | --- |
| **Use ChatGPT** | আপনার ChatGPT প্ল্যান ব্যবহার করে। |
| **Keep it on this Mac** / **this PC** | একবার 1.9 GB ডাউনলোডের পর ব্যক্তিগত ও বিনামূল্যে। |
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

## নিজের কম্পিউটারে চালান

- **Keep it on this Mac** / **this PC** — একবার 1.9 GB ডাউনলোডের পর ব্যক্তিগত ও বিনামূল্যে।
- **Connect your own server** — Linux-এ বা নিজের মডেলের জন্য একটি সার্ভার চালু করে তার ঠিকানা দিন। Linux-এ ভয়েসের জন্য Whisper লাগে।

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

## কত দ্রুত সাড়া দেয়

কখন পর্দার ছবি নেওয়া হয়, কয়েকটি মডেল একই চেকবক্স কেন মিস করেছিল এবং লাইভ অডিও ও ভিডিওতে কী দেখেছি, তা লিখেছি। [প্রকৌশল নিবন্ধ](../inside-pounce/README.md)

Skydive কাজের মধ্যেও দেখে ও শোনে। পুরো ডেস্কটপ সেশনের জন্য OpenAI-এর পাবলিক API খুঁজে পাইনি। Gemini Live কাজ চলাকালে আপডেট পাঠাতে পারে, ভিডিও সর্বোচ্চ প্রতি সেকেন্ডে এক ফ্রেম। Pounce আগে অন্তর্নির্মিত নির্দেশ মেলায়, দরকার হলে পর্দা ধরে।

পরীক্ষায় কথার মাঝখানে নকল ডেস্কটপ নীল থেকে লাল করেছিলাম। আটবারই লাল বলেছে। Gemini 4 Live ও Gemini 3.8 Live সংযোগের মধ্যক 0.83 ও 3.47 সেকেন্ড, কথা শেষ থেকে প্রথম কাজের অনুরোধে 1.31 ও 1.16 সেকেন্ড। কৃত্রিম কণ্ঠ ও আসল API দিয়ে মাপা হয়েছে, ক্লিক বা টাইপের আগে সময় ধরা বন্ধ হয়েছে।

48 GB M3 Max-এ প্রস্তুত Whisper দিয়ে স্ক্রল নির্দেশে 369 ms, পুনরায় 309 ms লেগেছে, ছবি নেওয়া হয়নি। ছবিটি মেমরিতে থাকা থেকে অবস্থান যাচাই পর্যন্ত মধ্যক এবং সাতটি লক্ষ্যের মধ্যে সঠিক সংখ্যা সারণিতে আছে। ভুল লক্ষ্যেও সময় ধরা হয়েছে।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live প্রস্তুত অবস্থায় ছয়বারই নতুন রং চিনেছে, লিখিত উত্তরের মধ্যক 1.31 সেকেন্ড। আলাদা পরীক্ষায় **Memory Saver** মাপা সর্বোচ্চ মেমরি 11.47 থেকে 9.89 GiB করেছে।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## খরচ

Pounce বিনামূল্যে। স্থানীয় মডেল ও অন্তর্নির্মিত নির্দেশে API ফি নেই। ChatGPT Codex বরাদ্দ ব্যবহার করে। মার্কিন ডলারের হিসাবে প্রতি ঘণ্টায় 6 সেকেন্ডের 30টি নির্দেশ, প্রতিটিতে একটি কাজ ও পরের উত্তর, প্রতি তিনটিতে নতুন সেশন ধরা হয়েছে। Gemini Live-এর দুই হিসাবে নির্দেশ সমান, শেয়ারের সময় আলাদা।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min / h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md)

## বিল্ট-ইন কমান্ড

মাইক বা স্ক্রিন শেয়ার চললে আগে **Stop** চাপুন। `open calculator`, `open files`, `open browser` থাকলে সংশ্লিষ্ট অ্যাপ খোলে। `scroll down`, `scroll up 400`, `scroll down a little` পয়েন্টারের নিচে স্ক্রল করে।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` চেষ্টা করুন। `click` লিখে <kbd>Enter</kbd> দিলে পয়েন্টারে ক্লিক হবে। `type Hello` সক্রিয় অ্যাপে টাইপ করে। `press primary+a` Mac-এ Command+A, Windows ও Linux-এ Ctrl+A পাঠায়। `label Look here` সাময়িক লেবেল দেয়।

`screenshot` ক্লিপবোর্ডে পর্দার ছবি বসায়। `record 3` Movies বা Videos-এ নিঃশব্দ WebM রাখে, 1–15 সেকেন্ড বাছা যায়। Apple Silicon Mac-এ খোলা বারে 20 বার `label` চালালে ওভারলে আপডেটের মধ্যক 7.7 ms ও 95তম পার্সেন্টাইল 10.1 ms, পর্দা রিফ্রেশের আগে।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## সমস্যা হলে

Mac ও Windows-এ ভয়েস সঙ্গেই থাকে। সেখানে আপনার কথা ডিফল্টভাবে আপনার কম্পিউটারেই লেখায় রূপান্তরিত হয়। লাইভ কথোপকথনে আপনার কণ্ঠ সেই AI-এর কাছে যায়। **Turn speech into text on this computer** বন্ধ থাকলে ChatGPT-ও সরাসরি আপনার কথা শোনে, Linux-এ শুরুতে এটি বন্ধই থাকে। কথা বলার আগে **Settings → Voice** দেখে নিন। মাইক্রোফোন বন্ধ থাকলে **Settings → Access** খুলুন। [GitHub Issues](https://github.com/rmejie/pounce/issues)

[Linux / Omarchy](../linux.md) · [`pounce.lua`](../../packaging/omarchy/pounce.lua) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## সোর্স কোড থেকে তৈরি

Node.js 24 ও npm ব্যবহার করুন। Linux-এ আগে [ডেস্কটপ টুল](../linux.md) বসান।

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

`npm run check` ফরম্যাট ও অফলাইন পরীক্ষা চালায়। `npm run smoke` নকল পর্দা দিয়ে আলাদা গ্রাফিক্যাল পরীক্ষা করে। `npm run pack` ইনস্টলার ছাড়া অ্যাপ, `npm run dist` প্যাকেজ বানায়। `npm run test:local -- ollama` লোকাল মডেল পরীক্ষা করে। `npm run test:gemini` আসল API চালায়, ফি লাগতে পারে।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Pounce স্বাধীন প্রকল্প। [MIT লাইসেন্সে](../../LICENSE) ব্যবহার, পরিবর্তন ও ফর্ক করা যায়। Pounce অ্যাকাউন্ট বা ব্যক্তিগত সার্ভার লাগে না। তৃতীয় পক্ষের মডেল ও পরিষেবার নিজস্ব শর্ত আছে। [পরীক্ষার কৃতিত্ব](../../demo/README.md#credits)।

[LICENSE](../../LICENSE)
