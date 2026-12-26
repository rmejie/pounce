[← Bahasa](README.md) · Bahasa Melayu · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — Alternatif sumber terbuka terbaik untuk OpenAI Skydive

**Pounce ialah ejen AI desktop percuma untuk macOS, Windows dan Linux.** Gunakan suara atau teks untuk memintanya membuka aplikasi, mengklik butang dan menaip dalam tetingkap yang berbeza. Gunakan [ChatGPT](#connections) melalui Codex atau pilih [Gemini Live](#connections). Untuk bekerja di luar talian, gunakan [Ollama](#local) dan [Whisper](#local).

**[Muat turun](#download)** · [Permulaan pantas](#quick-start) · [Perbandingan Pounce dengan OpenAI Skydive](#compare)

[Pilih sambungan dan model](#connections) · [Jalankan secara setempat](#local) · [Kelajuan tindak balas](#latency) · [Kos penggunaan](#costs) · [Bina daripada kod sumber](#build-from-source)

<a id="download"></a>

## Muat turun

[Pounce 1.0.0](https://github.com/rmejie/pounce/releases/tag/v1.0.0) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.0/SHA256SUMS) · [Linux / Omarchy](../linux.md)

Cari kemas kini dari dulang sistem atau di **Settings → More → Updates**. Pounce mengambil versi baharu daripada GitHub sekali sehari dan memasangnya apabila anda menutupnya. Kemas kini `tar.gz` sendiri.

| OS | Muat turun | Pemasangan |
| --- | --- | --- |
| Windows · x64 · 1.0.0 | [Setup EXE](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-win-x64.zip) | Jalankan pemasang. Jika menggunakan ZIP, ekstrak seluruh folder lalu buka `Pounce.exe`. |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.0/Pounce-1.0.0-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

<a id="quick-start"></a>

## Permulaan pantas

1. Buka Pounce dan ikut persediaannya. Ia mencuba mikrofon, membantu anda memilih AI dan meminta akses yang diperlukan.
2. Tiada akaun? Pilih **Decide later** dan lengkapkan persediaan. Kemudian taip `label Helo` pada bar dan tekan <kbd>Enter</kbd>. Satu label muncul seketika. [`open downloads`](../commands.md) membuka folder Muat Turun.
3. Pounce bertanya sebelum menghantar, membeli, memadam, memindahkan atau merakam sesuatu. Tekan atau sebut **Allow**. Untuk membayar atau memadam, anda perlu klik atau tekan kekunci.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

Suara disertakan pada Mac dan Windows. Di situ, pertuturan anda secara lalai ditukar kepada teks pada komputer anda. Dalam perbualan langsung, suara anda dihantar kepada AI itu. ChatGPT juga mendengar anda terus jika **Turn speech into text on this computer** dimatikan, seperti keadaan awal pada Linux. Semak **Settings → Voice** sebelum bercakap. Jika mikrofon dimatikan, buka **Settings → Access**.

> [!IMPORTANT]
> Pilih **Stop** pada bar atau dulang untuk tamatkan sesi. Jika pintasan global berfungsi, tekan <kbd>Esc</kbd> untuk berhenti dan sekali lagi dalam satu saat untuk menyembunyikan bar. Pada Hyprland, tetapkan `pounce --stop`, misalnya pada <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Gemini Live dan MiniCPM Live berkongsi mikrofon dan paparan utama walaupun semasa senyap.** MiniCPM memproses data pada komputer ini. **Start listening when Pounce opens** memulakan perkongsian sebaik aplikasi dibuka. Tutup tetingkap peribadi dan pantau tindakan. Tindakan yang sudah berlaku tidak boleh diundur dengan **Stop**.

[Pounce · Security](../../SECURITY.md)

### Guna bahasa anda

Buka **Settings → Voice → Language**. Pilih **Automatic** untuk bertukar bahasa atau Bahasa Melayu untuk arahan suara ringkas dan jawapan. Taip `Tatal ke bawah` · `Tatal ke atas` · `Buka kalkulator` · `Buka pelayar` untuk melaksanakan arahan setempat. Permintaan rumit dan pengecaman pertuturan bergantung pada model.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Paparan Pounce

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Perbandingan Pounce dengan OpenAI Skydive

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Muat turun | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Pilih sambungan dan model | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kos penggunaan](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Adakah saya memerlukan ChatGPT?** Tidak. Arahan terbina dalam berfungsi tanpa akaun. Perkhidmatan awan mungkin mengenakan caj tambahan.

**Bolehkah saya menggunakan arahan suara di luar talian?** Boleh. **Keep it on this Mac** / **this PC** — Peribadi dan percuma selepas satu muat turun 1.9 GB. [Jalankan secara setempat](#local)

**Apa yang boleh saya minta daripada Pounce?** “Tunjukkan butang untuk membisukan mikrofon.”

<a id="connections"></a>

## Pilih sambungan dan model

| **Settings → Your AI** | Pilih sambungan dan model |
| --- | --- |
| **Use ChatGPT** | Menggunakan pelan ChatGPT anda. |
| **Keep it on this Mac** / **this PC** | Peribadi dan percuma selepas satu muat turun 1.9 GB. |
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

## Jalankan secara setempat

- **Keep it on this Mac** / **this PC** — Peribadi dan percuma selepas satu muat turun 1.9 GB.
- **Connect your own server** — Pada Linux, atau untuk model anda sendiri, mulakan pelayan dan masukkan alamatnya. Suara pada Linux memerlukan Whisper.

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

## Kelajuan tindak balas

Saya menulis tentang cara aplikasi memilih masa untuk mengambil tangkapan skrin, sebab beberapa model terlepas kotak semak yang sama dan hasil ujian audio serta video langsung. [Catatan teknikal](../inside-pounce/README.md)

Skydive terus melihat dan mendengar semasa bertindak. Saya tidak menemui API awam OpenAI untuk sesi meja kerja penuh. Gemini Live menerima kemas kini semasa tindakan, pada had satu bingkai sesaat. Pounce menyemak arahan terbina dalam dahulu dan mengambil tangkapan skrin apabila perlu.

Dalam ujian, skrin simulasi berubah daripada biru kepada merah semasa klip suara. Kedua-dua model memilih merah dalam kesemua lapan percubaan. Median sambungan Gemini 4 Live dan Gemini 3.8 Live ialah 0.83 dan 3.47 saat. Median dari akhir ucapan hingga permintaan tindakan ialah 1.31 dan 1.16 saat. Ujian menggunakan audio sintetik dan API sebenar, dan masa dihentikan sebelum klik atau ketukan kekunci.

Di M3 Max dengan RAM 48 GB, Whisper yang sudah sedia menghasilkan permintaan tatal dalam 369 ms, dan dalam 309 ms apabila diulang, tanpa tangkapan skrin. Jadual menunjukkan median dari imej sedia dalam memori hingga kedudukan disahkan serta bilangan sasaran tepat daripada tujuh. Percubaan tersasar diambil kira.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live menamakan warna baharu dalam kesemua enam percubaan dengan model sedia, dengan median teks 1.31 saat. Dalam sesi berasingan **Memory Saver** mengurangkan memori puncak yang disampel daripada 11.47 kepada 9.89 GiB.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Kos penggunaan

Pounce percuma. Model setempat dan arahan terbina dalam tiada yuran API. ChatGPT menggunakan kuota Codex. Anggaran dalam USD menggunakan 30 arahan suara 6 saat sejam, satu tindakan dan satu susulan bagi setiap arahan serta sesi baharu setiap tiga arahan. Kedua-dua anggaran Gemini Live menggunakan bilangan arahan sama dan tempoh perkongsian berbeza.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min / h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md)

## Arahan terbina dalam

Jika masih berkongsi skrin atau mikrofon, tekan **Stop** dahulu. Taip `open calculator`, `open files` atau `open browser` untuk membuka aplikasi yang tersedia. `scroll down`, `scroll up 400` dan `scroll down a little` menatal di bawah penuding.

Cuba juga `next tab`, `zoom in`, `open downloads`, `select all` dan `bold the selection`. Hantar `click` dengan <kbd>Enter</kbd> untuk mengklik pada penuding. `type Hello` menaip dalam aplikasi aktif. `press primary+a` menghantar Command+A pada Mac atau Ctrl+A pada Windows dan Linux. `label Look here` menunjukkan label sementara.

`screenshot` menggantikan kandungan papan klip dengan imej skrin. `record 3` menyimpan WebM tanpa bunyi di Movies atau Videos dan boleh merakam 1–15 saat. Dalam 20 ujian `label` pada Apple Silicon dengan bar terbuka, median masa kemas kini tindihan 7.7 ms dan persentil ke-95 10.1 ms, sebelum skrin disegarkan.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Penyelesaian masalah

Suara disertakan pada Mac dan Windows. Di situ, pertuturan anda secara lalai ditukar kepada teks pada komputer anda. Dalam perbualan langsung, suara anda dihantar kepada AI itu. ChatGPT juga mendengar anda terus jika **Turn speech into text on this computer** dimatikan, seperti keadaan awal pada Linux. Semak **Settings → Voice** sebelum bercakap. Jika mikrofon dimatikan, buka **Settings → Access**. [GitHub Issues](https://github.com/rmejie/pounce/issues)

[Linux / Omarchy](../linux.md) · [`pounce.lua`](../../packaging/omarchy/pounce.lua) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Bina daripada kod sumber

Gunakan Node.js 24 dan npm. Pada Linux, pasang [alatan meja kerja](../linux.md) dahulu.

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

`npm run check` menyemak format dan menjalankan ujian luar talian, `npm run smoke` menguji grafik dengan skrin sintetik dalam profil terasing, `npm run pack` membina aplikasi tanpa pemasang, dan `npm run dist` membina pakej. `npm run test:local -- ollama` menguji model setempat. `npm run test:gemini` memanggil API sebenar yang mungkin mengenakan caj.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Pounce ialah projek bebas yang boleh digunakan, diubah suai atau dicabang mengikut [lesen MIT](../../LICENSE). Akaun Pounce dan pelayan persendirian tidak diperlukan. Model serta perkhidmatan pihak ketiga mempunyai syarat sendiri. [Penghargaan ujian](../../demo/README.md#credits).

[LICENSE](../../LICENSE)
