[← 語言一覽](README.md) · 粵語 · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — OpenAI Skydive 嘅最佳開源替代方案

**Pounce 係免費嘅 AI 桌面助手，支援 macOS、Windows 同 Linux。** 你可以用把聲或者打字叫佢開程式、撳掣，仲可以喺唔同視窗入面打字。你可以經 Codex 用 [ChatGPT](#connections)，或者揀 [Gemini Live](#connections)。想離線用，就配搭 [Ollama](#local) 同 [Whisper](#local)。

**[下載](#download)** · [快速上手](#quick-start) · [Pounce 同 OpenAI Skydive 有咩分別？](#compare)

[揀連線同模型](#connections) · [喺自己部機度行](#local) · [反應有幾快](#latency) · [費用](#costs) · [用原始碼建置](#build-from-source)

<a id="download"></a>

## 下載

[Pounce 1.0.1](https://github.com/rmejie/pounce/releases/tag/v1.0.1) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.1/SHA256SUMS) · [Linux / Omarchy](../linux.md)

喺系統匣或者 **Settings → More → Updates** 搵更新。Pounce 每日會喺 GitHub 攞一次新版本，你關閉佢嗰陣就會安裝。`tar.gz` 要自己更新。

| OS | 下載 | 安裝 |
| --- | --- | --- |
| Windows · x64 · 1.0.1 | [Setup EXE](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-win-x64.zip) | 執行安裝程式。用 ZIP 嘅話就解壓成個資料夾，再開 `Pounce.exe`。 |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

<a id="quick-start"></a>

## 快速上手

1. 打開 Pounce，跟住設定行。佢會試你個咪高峰、幫你揀 AI，再問你攞需要嘅權限。
2. 冇帳戶？揀 **Decide later**，完成埋設定。然後喺條列度輸入 `label 你好`，再撳 <kbd>Enter</kbd>，畫面會短暫出現一個標籤。[`open downloads`](../commands.md) 會打開你嘅下載資料夾。
3. Pounce 喺傳送、購買、刪除、移動或者錄影之前都會問你。撳或者講 **Allow**。付款同刪除一定要用滑鼠撳或者撳鍵。

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

Mac 同 Windows 已經包埋語音。喺嗰度，你講嘅嘢預設會喺自己部電腦度變成文字。用即時對話嘅話，你把聲會傳去嗰個 AI。如果 **Turn speech into text on this computer** 熄咗，ChatGPT 都會直接聽到你把聲，Linux 一開始就係咁。講嘢之前睇下 **Settings → Voice**。如果咪高峰熄咗，就打開 **Settings → Access**。

> [!IMPORTANT]
> 喺指令列或系統匣撳 **Stop** 完結連線。全域快捷鍵用到嘅話，撳 <kbd>Esc</kbd> 停低，1 秒內再撳一次收埋指令列。Hyprland 可以用 <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> 行 `pounce --stop`。**Gemini Live 同 MiniCPM Live 就算冇人講嘢，都會共享咪高峰同主畫面。** MiniCPM 喺本機處理。開咗 **Start listening when Pounce opens** 就會一開應用程式開始共享。關埋有私人資料嘅視窗，睇住佢做。已經撳咗嘅掣或者打咗嘅字唔會因為停止而還原。

[Pounce · Security](../../SECURITY.md)

### 用廣東話

去 **Settings → Voice → Language** 揀廣東話做短語音指令同答覆，用 **Automatic** 就可以轉嚟轉去。打入 `向下碌` · `向上碌` · `打開計數機` · `打開瀏覽器` 就唔使叫模型做。語音同複雜問題要睇個模型識唔識。本機 Whisper 冇廣東話語言代碼，揀廣東話時可以打字，或者用支援廣東話嘅語音供應商。

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 介面睇真啲

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Pounce 同 OpenAI Skydive 有咩分別？

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| 下載 | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| 揀連線同模型 | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [費用](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**一定要用 ChatGPT 嗎？** 唔使。內置指令唔需要帳戶。雲端服務可能會另外收費。

**冇上網都可以用把聲控制電腦嗎？** 得。 **Keep it on this Mac** / **this PC** — 下載一次 1.9 GB 之後，私隱又免費。 [喺自己部機度行](#local)

**可以叫 Pounce 做啲咩？** 「指畀我睇邊個掣可以熄咪。」

<a id="connections"></a>

## 揀連線同模型

| **Settings → Your AI** | 揀連線同模型 |
| --- | --- |
| **Use ChatGPT** | 用你嘅 ChatGPT 計劃。 |
| **Keep it on this Mac** / **this PC** | 下載一次 1.9 GB 之後，私隱又免費。 |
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

## 喺自己部機度行

- **Keep it on this Mac** / **this PC** — 下載一次 1.9 GB 之後，私隱又免費。
- **Connect your own server** — 喺 Linux，或者想用自己嘅模型，就開一個伺服器，再輸入佢嘅地址。Linux 嘅語音需要 Whisper。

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

## 反應有幾快

我寫低咗個程式點決定幾時截圖、點解幾個模型都指錯同一個核取方塊，同埋我試直播聲畫學到啲乜。[技術文章](../inside-pounce/README.md)

Skydive 做緊嘢都可以一邊聽同睇，我當時搵唔到 OpenAI 有畀成套桌面功能用嘅公開 API。Gemini Live 做緊都可以繼續串流，但影片每秒最多一格，新畫面可能差唔多一秒先到。Pounce 先比對內置指令，有需要先截圖。

將模擬畫面喺講緊嗰陣由藍轉紅，兩個模型各試四次，八次都答紅色。Gemini 4 Live（Google）嘅連線時間中位數係 0.83 秒，最後一個音到有動作請求係 1.31 秒；Gemini 3.8 Live（OpenRouter）係 3.47 秒同 1.16 秒。用合成聲同真 API，喺點擊前停錶，同 Skydive 計點擊嘅方法唔同。

48 GB M3 Max 上預先載好 Whisper，「scroll down」由講完到發出請求用咗 369 ms，重試係 309 ms，兩次都冇截圖。下面係用七個介面控件試指位嘅中位數同命中數。圖已經喺記憶體先開始計，到檢查完位置停錶，指錯嘅都有計。

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live 預先載好後六次都答中咗新顏色，出文字嘅中位數係 1.31 秒。另一次量度，Studio 嘅 **Memory Saver** 將伺服器嘅取樣記憶體峰值由 11.47 GiB 減到 9.89 GiB。

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 費用

Pounce 免費。內置指令同本機模型冇 API 費，ChatGPT 會用 Codex 額度。下面係美元估算，每小時 30 條、每條 6 秒嘅語音指令，各有一個動作同一次後續答覆，每三條開過個連線。Gemini Live 兩行嘅指令數一樣，收費差別係共享咗幾耐。

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min / h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md)

## 內置指令

共享緊嗰陣先撳 **Stop**。`open calculator`、`open files`、`open browser` 會開桌面上對應嘅程式。`scroll down`、`scroll up 400`、`scroll down a little` 會碌滑鼠指住嗰度。

可以試埋 `next tab`、`zoom in`、`open downloads`、`select all`、`bold the selection`。`click` 用 <kbd>Enter</kbd> 送出，就會撳指標嗰度。`type Hello` 喺用緊嘅程式打字。`press primary+a` 即係 Mac 嘅 Command+A 或 Windows 同 Linux 嘅 Ctrl+A。`label Look here` 會短暫顯示標籤。

`screenshot` 將畫面放入剪貼簿，覆蓋原有內容。`record 3` 喺 Movies 或 Videos 儲存無聲 WebM，長度可填 1 至 15 秒。喺 Apple Silicon Mac 開住指令列試 20 次 `label`，由送出到更新疊層嘅中位數係 7.7 ms，第 95 百分位係 10.1 ms。未計螢幕重新整理。

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## 有問題點算

Mac 同 Windows 已經包埋語音。喺嗰度，你講嘅嘢預設會喺自己部電腦度變成文字。用即時對話嘅話，你把聲會傳去嗰個 AI。如果 **Turn speech into text on this computer** 熄咗，ChatGPT 都會直接聽到你把聲，Linux 一開始就係咁。講嘢之前睇下 **Settings → Voice**。如果咪高峰熄咗，就打開 **Settings → Access**。 [GitHub Issues](https://github.com/rmejie/pounce/issues)

[Linux / Omarchy](../linux.md) · [`pounce.lua`](../../packaging/omarchy/pounce.lua) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## 用原始碼建置

用 Node.js 24 同 npm。Linux 先裝[桌面工具](../linux.md)。

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

`npm run check` 檢查格式同執行離線測試，`npm run smoke` 用模擬畫面做獨立圖形測試。`npm run pack` 建置未封裝嘅程式，`npm run dist` 整安裝檔。`npm run test:local -- ollama` 試本機視覺模型。`npm run test:gemini` 會用真 API，可能收費。

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Pounce 係獨立項目，可以跟 [MIT 授權條款](../../LICENSE)使用、修改或者開分支。唔需要 Pounce 帳戶或者私人後端。其他服務同模型有自己嘅條款。[基準測試致謝](../../demo/README.md#credits)。

[LICENSE](../../LICENSE)
