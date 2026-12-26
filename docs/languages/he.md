[← שפות](README.md) · עברית · [English](../../README.md)

<p align="center">
  <a href="https://github.com/rmejie/pounce"><img src="../social.png" width="600" alt="Pounce"></a>
</p>

# Pounce — החלופה הטובה ביותר ל־OpenAI Skydive בקוד פתוח

**Pounce הוא סוכן בינה מלאכותית חינמי לשולחן העבודה ב־macOS, ב־Windows וב־Linux.** בקשו ממנו בקול או בכתב לפתוח יישומים, ללחוץ על כפתורים ולהקליד בחלונות שונים. אפשר להשתמש ב־[ChatGPT](#connections) דרך Codex או לבחור ב־[Gemini Live](#connections). לעבודה ללא חיבור לאינטרנט השתמשו ב־[Ollama](#local) וב־[Whisper](#local).

**[הורדה](#download)** · [הפעלה ראשונה](#quick-start) · [השוואה בין Pounce ל־OpenAI Skydive](#compare)

[פקודות מקומיות](#commands) · [בחירת חיבור](#connections) · [מודלים מקומיים](#local) · [זמני תגובה](#latency) · [עלויות](#costs) · [בנייה מהמקור](#build-from-source)

<a id="download"></a>

## הורדה

[Pounce 1.0.1](https://github.com/rmejie/pounce/releases/tag/v1.0.1) · [SHA-256](https://github.com/rmejie/pounce/releases/download/v1.0.1/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| מערכת | הורדה | התקנה |
| --- | --- | --- |
| Windows · x64 · 1.0.1 | [**EXE**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-win-x64-Setup.exe) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-win-x64.zip) | הפעילו `Setup.exe`. בגרסת ZIP חלצו את כל התיקייה ופתחו את `Pounce.exe`. |
| macOS · Apple | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-arm64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-arm64.zip) | [macOS](../../README.md#download) |
| macOS · Intel | [**DMG**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-x64.dmg) · [ZIP](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-mac-x64.zip) | [macOS](../../README.md#download) |
| Linux · x64 | [**AppImage**](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-linux-x64.AppImage) · [tar.gz](https://github.com/rmejie/pounce/releases/download/v1.0.1/Pounce-1.0.1-linux-x64.tar.gz) | [Linux](../linux.md) |

[GNOME / Wayland](../linux.md#gnome-on-wayland)

חפשו עדכונים ממגש המערכת או תחת **Settings → More → Updates**. Pounce מוריד גרסאות חדשות מ-GitHub פעם ביום ומתקין אותן כשסוגרים אותו. את קובץ ה-`tar.gz` מעדכנים לבד.

<a id="quick-start"></a>

## הפעלה ראשונה

1. פתחו את Pounce ועקבו אחר ההגדרה. היא בודקת את המיקרופון, עוזרת לבחור AI ומבקשת את הגישה הדרושה.
2. אין חשבון? בחרו **Decide later** וסיימו את ההגדרה. אחר כך הקלידו `label שלום` בסרגל ולחצו <kbd>Enter</kbd>. תווית מופיעה לרגע. [`open downloads`](../commands.md) פותח את תיקיית ההורדות.
3. Pounce שואל לפני שהוא שולח, קונה, מוחק, מעביר או מקליט משהו. לחצו **Allow** או אמרו זאת. כדי לשלם או למחוק צריך ללחוץ בעכבר או על המקשים.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Pounce**

הקול כלול ב-Mac וב-Windows. שם הדיבור הופך לטקסט במחשב שלכם כברירת מחדל. בשיחה חיה הקול שלכם מגיע ל-AI שבחרתם. גם ChatGPT שומע אתכם ישירות אם **Turn speech into text on this computer** כבוי, וכך זה בהתחלה ב-Linux. בדקו את **Settings → Voice** לפני שאתם מדברים. אם המיקרופון כבוי, פתחו את **Settings → Access**.

### שפה

פתחו **Settings → Voice → Language**. בחרו **Automatic** למעבר בין שפות או עברית לפקודות קצרות ותשובות. נסו `גלול למטה` לגלילה מקומית. לבקשות מורכבות דרוש מודל שמבין עברית.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

| **Ask Pounce** | **Settings** |
| --- | --- |
| ![Ask Pounce](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

<a id="commands"></a>

## פקודות מקומיות

| פקודה | פעולה |
| --- | --- |
| `open calculator` · `open files` · `open browser` | פותחת יישום זמין. |
| `scroll down` · `scroll up 400` | גוללת מתחת לסמן. |
| `click` | לוחצת במיקום הסמן. שלחו ב־Enter. |
| `type Hello` | מקלידה ״Hello״ ביישום הפעיל. |
| `press primary+a` | שולחת Command+A ב־Mac או Ctrl+A ב־Windows ובלינוקס. |
| `label שלום` · `label Look here` | מציגה תווית זמנית. |
| `screenshot` | מחליפה את תוכן הלוח בצילום מסך. |
| `record 3` | שומרת WebM שקט ב־Movies או Videos. בחרו 1–15 שניות. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

לסיום השיתוף, לחצו **Stop** בסרגל או במגש. <kbd>Esc</kbd> עוצר משימה כאשר הקיצור זמין, ולחיצה נוספת בתוך שנייה מסתירה את הסרגל. ב־Hyprland הגדירו [Super + Alt + Esc](../../packaging/omarchy/pounce.lua) או הריצו `pounce --stop`. לחיצה או הקלדה שכבר בוצעו נשארות בתוקף.

<a id="compare"></a>

## השוואה בין Pounce ל־OpenAI Skydive

| | Pounce | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| הורדה | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| בחירת חיבור | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [עלויות](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**האם צריך את ChatGPT?** לא. הפקודות המובנות פועלות בלי חשבון. שירותי ענן עשויים לגבות תשלום נוסף.

**אפשר לתת פקודות קוליות בלי אינטרנט?** כן. **Keep it on this Mac** / **this PC** — פרטי וחינמי אחרי הורדה אחת של 1.9 GB. [מודלים מקומיים](#local)

**מה אפשר לבקש מ־Pounce?** “הראה לי את הכפתור להשתקת המיקרופון.”

<a id="connections"></a>

## בחירת חיבור

| **Settings → Your AI** | בחירת חיבור |
| --- | --- |
| **Use ChatGPT** | משתמש במנוי ה-ChatGPT שלכם. |
| **Keep it on this Mac** / **this PC** | פרטי וחינמי אחרי הורדה אחת של 1.9 GB. |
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

## מודלים מקומיים

- **Keep it on this Mac** / **this PC** — פרטי וחינמי אחרי הורדה אחת של 1.9 GB.
- **Connect your own server** — ב-Linux, או עבור מודל משלכם, הפעילו שרת והזינו את הכתובת שלו. קול ב-Linux דורש Whisper.

```sh
git clone https://github.com/ggml-org/whisper.cpp.git
cd whisper.cpp
cmake -B build
cmake --build build --config Release
sh ./models/download-ggml-model.sh base
./build/bin/whisper-server --host 127.0.0.1 --port 8178 --language auto --model models/ggml-base.bin
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## פרטיות

Gemini Live ו־MiniCPM Live משתפים מיקרופון ומסך ראשי גם בשקט. MiniCPM עובד מקומית וקבצים זמניים יכולים להישאר אחרי קריסה. **Start listening when Pounce opens** מתחיל לשתף בפתיחה. סגרו חלונות פרטיים והשגיחו על כל פעולה. מודל עשוי לטעות בזיהוי יעד או לפרש טקסט בדף כהוראות. חיבור מקומי לא עובר לענן מעצמו.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## זמני תגובה

במבחן שולחן עבודה מדומה הרקע השתנה מכחול לאדום במהלך הדיבור. כל שמונה התשובות היו אדום. זמני החיבור ומסוף הדיבור עד בקשת הפעולה הראשונה היו 0.83 ו־1.31 שניות ל־Gemini 4 Live של Google, ו־3.47 ו־1.16 ל־Gemini 3.8 Live ב־OpenRouter. הלחיצה עצמה לא נמדדה. Gemini Live מוגבל ל[תמונה אחת לשנייה](https://aistudio.google.com/docs/live-api/capabilities#sending-video). במבחן [Skydive](https://learn.chatgpt.com/docs/features/skydive) נמדדים גם זיהוי השינוי והלחיצה.

ב־M3 Max עם 48 GB זיכרון ו־Whisper מוכן, גלילה נדרשה 369 מילישניות מסוף הקול ו־309 בחזרה. צילום לא נדרש. חציון `label` ב־20 ניסיונות עם סרגל פתוח היה 7.7 מילישניות. הטבלה כוללת שבעה ניסיונות למודל, מתמונה בזיכרון עד אימות הסימון. MiniCPM זיהה צבע חדש שש פעמים מתוך שש בחציון 1.31 שניות. במבחן נפרד Memory Saver הוריד את שיא הזיכרון מ־11.47 ל־9.89 GiB.

| מודל ראייה | זמן חציוני | סימונים בתוך היעד |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Pounce](../inside-pounce/README.md) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## עלויות

Pounce חינמי. פקודות ומודלים מקומיים לא מחויבים ב־API. ChatGPT צורך ממכסת Codex. הערכת USD מניחה 30 פקודות של שש שניות בשעה, פעולה ובדיקת המשך לכל פקודה ומפגש חדש בכל שלוש פקודות. בשורות Gemini Live מספר הפקודות זהה ומשך השיתוף שונה.

| חיבור | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $1.03 | $5.14 | $8.23 |
| Gemini Live · 60 min/h | $5.09 | $25.45 | $40.73 |

[USD](../costs.md) · `npm run costs`

## פתרון תקלות

הקול כלול ב-Mac וב-Windows. שם הדיבור הופך לטקסט במחשב שלכם כברירת מחדל. בשיחה חיה הקול שלכם מגיע ל-AI שבחרתם. גם ChatGPT שומע אתכם ישירות אם **Turn speech into text on this computer** כבוי, וכך זה בהתחלה ב-Linux. בדקו את **Settings → Voice** לפני שאתם מדברים. אם המיקרופון כבוי, פתחו את **Settings → Access**. [GitHub Issues](https://github.com/rmejie/pounce/issues)

<a id="build-from-source"></a>

## בנייה מהמקור

השתמשו ב־Node.js 24 וב־npm. בלינוקס התקינו תחילה את [כלי שולחן העבודה](../linux.md).

```sh
git clone https://github.com/rmejie/pounce.git
cd pounce
npm ci
npm start
```

הריצו `npm run check` לבדיקות לא מקוונות ועיצוב, `npm run smoke` לבדיקה גרפית ו־`npm run test:local -- ollama` למודל מקומי. `npm run pack` ו־`npm run dist -- --publish never` בונים חבילות. `npm run test:gemini` עשוי לגרור חיוב API.

## תרומה ורישיון

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/rmejie/pounce/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Pounce הוא פרויקט עצמאי ברישיון MIT. אפשר להשתמש בו, לשנות אותו ולהכין גרסה משלכם. אין צורך בחשבון Pounce או בשרת פרטי. לשירותים ולמודלים חיצוניים יש תנאים משלהם. זכויות יוצרים 2026 סעד כמאל והתורמים ל־Pounce.
