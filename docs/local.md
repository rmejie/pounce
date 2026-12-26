# Run Pounce locally

**On a Mac or Windows PC, choose Keep it on this Mac or this PC in setup.** Pounce downloads a vision model once, 1.9 GB, and runs it together with the speech recognition that’s already included. There’s nothing else to install, no account, no API key and no charge. After that it works with the internet disconnected.

The rest of this page is for Linux, or for running a model of your own with **Ollama**, MonstarX Studio or **Rapid-MLX**. Those servers run separately from Pounce. Choose one and connect it with **Your own server**.

## Ollama

1. Install [Ollama](https://ollama.com/download), disable its cloud features and start it. Keep the server on this computer.
2. Run `ollama pull qwen3-vl:2b-instruct`. This was the quickest model in my [pointing test](latency.md#local-models).
3. In setup, or under **Settings → Your AI → Switch**, choose **Ollama**. Pick the model and press **Continue**. Try `point to the mute button` while the call controls are visible. This phrasing draws a label. It won’t click a guessed coordinate.

On this computer or your local network, **Connect** asks for the list without asking the server to load a model. **Continue** sends just the model you picked a tiny test picture. If it can’t identify the colors, choose another model. If yours isn’t listed, type its name and press **Connect** to test it directly. For speech on Linux, add Whisper below.

If Ollama runs on this computer without a key, Pounce asks it for a context length of 32,768 tokens, whatever you set in Ollama. A model’s full length can be much larger and may not fit on your graphics card, which makes every reply slow.

I’d try [Qwen3-VL 2B Instruct](https://ollama.com/library/qwen3-vl:2b-instruct) first. It placed the marker inside all seven controls in my [screenshot test](latency.md#pointing-at-controls). [4B Instruct](https://ollama.com/library/qwen3-vl:4b-instruct) matched that result and took longer. Gemma 3 4B found one of seven. Check the labels in your own apps before asking a model to click. These results cover seven images and say little about longer tasks.

## LM Studio

1. In [LM Studio](https://lmstudio.ai), download a model that can see pictures, such as Qwen3-VL. Models with vision have an eye icon.
2. Start the local server on the **Developer** page or with `lms server start`. Leave network sharing off.
3. In Pounce choose **LM Studio**. Pick the model and press **Continue**.

On this computer without a key, Pounce loads the model with a context length of 32,768 tokens if it isn’t loaded yet. If you loaded it yourself, it keeps your settings. LM Studio can also run a model on another computer of yours, so Pounce only sends button names if you turn on **Share button names**.

## MonstarX Studio

1. Open MonstarX Studio on Mac or Windows. Load a model that accepts pictures. I tested **Qwen4 35B-A3B 4-bit** on Apple silicon. Leave network sharing off.
2. Keep the local API on port `8080`. In Pounce choose **Your own server** and enter `http://localhost:8080/v1`. Check that you see the model you loaded. If you change models in Studio, connect again here too.
3. Press **Continue** and try `highlight the Save button`. For a first test, use a window with sample data.

For fast responses, keep Qwen4 in memory if it fits. In the latest Studio source the 10 GB Memory Saver preset can also read screenshots with compatible Qwen4 weights. It was much slower on my Mac. The 5 GB preset is for text. With Studio 0.6.0, switch Memory Saver off for images.

## Rapid-MLX

1. On a Mac with Apple silicon, install [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX) with `pip install rapid-mlx` and run `rapid-mlx --no-telemetry serve qwen3.5-4b-4bit --port 8000`. Official Rapid-MLX builds send anonymous usage metadata by default; `--no-telemetry` turns that off for this run only, without changing your saved preference, so screenshots and requests stay on your Mac. This Qwen3.5 model reads screenshots and returns tool calls. With `--port` set, the server exits instead of moving to another port when 8000 is busy, so check that startup succeeded and that `http://127.0.0.1:8000/v1/models` lists the model before you continue. If you pick another port, use it in the base URL and the models URL below.
2. In Pounce choose **Your own server** and enter `http://127.0.0.1:8000/v1`. Pick `mlx-community/Qwen3.5-4B-MLX-4bit`, the ID listed at `http://127.0.0.1:8000/v1/models`. Leave the key blank.
3. Save and try `highlight the Save button`. For a first test, use a window with sample data.

## Follow-up questions about the conversation

After an answer, try “What did I just ask?” or “No, I meant the second suggestion. Why is it faster?” In English, Pounce can answer explicit questions about the conversation and corrections using the recent dialogue without adding a new screenshot or control labels. It keeps up to four exchanges while the same client is open. A question like “Which button is selected?” still uses a fresh screen.

This applies to your own server, Vercel AI Gateway, OpenRouter and TrustedRouter, typed or spoken. It does not change a live conversation. The company or server you chose still receives the question and conversation history.

## Add voice with Whisper

Once you’re listening with Whisper, you can say “Stop” or “Stop listening” on its own to end the session. “停止” and “중지” also work. Wait for the normal pause at the end of your sentence. To stop immediately, or when a live model hears you directly, press **Stop**. During a spoken approval, “Stop” declines the pending action.

**The Mac and Windows apps include Whisper.** There’s nothing to install or start. Pounce runs it when you first use voice and stops it when you quit. While it’s in use, your audio stays on this computer. A live conversation sends your voice to that AI instead. Check **Settings → Voice** before you speak. It shows who hears you.

The rest of this section is for Linux, or for running your own speech server. Set `POUNCE_WHISPER_PORT` to use your server in place of the included one, for example to try the larger `small` model.

Build [whisper.cpp](https://github.com/ggml-org/whisper.cpp) and start its server. You’ll need Git, CMake, a C++ toolchain and curl. In Windows, run the download script from Git Bash and start `build/bin/Release/whisper-server.exe`.

```sh
git clone https://github.com/ggml-org/whisper.cpp.git
cd whisper.cpp
cmake -B build
cmake --build build --config Release
sh ./models/download-ggml-model.sh base
./build/bin/whisper-server --host 127.0.0.1 --port 8178 --language auto --model models/ggml-base.bin
```

The download is the multilingual `base` model (148 MB).

Start with `base` for faster transcription, especially on a CPU. If Whisper often mishears short commands, try `small` (488 MB). In the [12-command test](benchmarks/whisper.md), `small` matched 10 shortcuts and `base` matched 8. Your microphone, language and hardware can change the result.

To switch, stop the server, run `sh ./models/download-ggml-model.sh small`, then start it again with `--model models/ggml-small.bin`.

Leave the server running and return to Pounce. On Linux, if setup offers **Turn on microphone**, choose it to try Whisper locally. If you chose **Type for now** or use a build that only offers typing, turn on **Settings → Voice → Voice**.

**If you use ChatGPT, check Settings → Voice → Turn speech into text on this computer.** While it’s off, ChatGPT can receive your voice clips even with Whisper running. Set your language under **Settings → Voice → Language**, or use **Automatic**. If Whisper doesn’t know your language, type instead or use a live conversation.

Try “scroll down” in a test window. Requests that need to see the screen go to the AI you chose, as text with a screenshot. [Who receives what](../SECURITY.md#what-leaves-your-computer)

**If a spoken command feels slow**, try typing the same [built-in command](commands.md) first. A match like “scroll down” runs locally. If Whisper hears different words, Pounce may ask the vision model instead. With a cloud model, an action and a follow-up check of the updated screen can take two network round trips after transcription.

Whisper can mishear you. A spoken command can click or type as soon as it’s recognized. Stay at the keyboard and press or say **Stop** to end listening.

**If voice seems stuck**, press **Stop** and type `label Hello`. If the label appears, try speaking again. The bar shows **Starting voice…** until it can hear you. Check for a microphone prompt if it stays there.

If the microphone disconnects or stops delivering audio for five seconds, Pounce ends the session and releases screen sharing. A quiet room is fine. If Whisper receives audio but can’t recognize a command, Pounce keeps listening and lets you try again or type it.

If voice can’t start, the bar says why and offers **Try again** or **Type instead**. An address like `127.0.0.1` is on your computer, not a download link.

On Windows, if the bar keeps focus when voice starts, Pounce briefly hides it and shows it again without activating it. If Pounce cannot confirm that focus returned to the intended window, it pauses before opening the microphone. Select the target window and try again. Returning to the bar during a command still pauses it.

### Using Whisper with a ChatGPT subscription

Choose **ChatGPT Codex** in setup and sign in. Then look at **Settings → Voice → Turn speech into text on this computer**. While it’s on, the sound stays with you. While it’s off, ChatGPT gets a voice clip of each request, if the model understands speech. Mac and Windows start with it on. If you turned it off in an earlier version, it’s still off. On Linux, choosing **Turn on microphone** during setup with Whisper running turns this option on. Otherwise, start Whisper and turn it on here. Try “scroll down”, “a little more” or “new tab”. These run on your computer without sending a screenshot. Try “what does this error mean?” and ChatGPT receives the text and a screenshot. Your usual plan limits apply.

Whisper can start on a short command during the pause at the end. If you keep talking, Pounce discards that attempt. Press Escape to stop. If Whisper goes offline, you can still type.

[See my setup with Terra and rerun the scroll benchmark](fast-voice.md#run-the-test).

## MiniCPM Live

**This can’t be chosen in the new setup.** If you connected MiniCPM Live in an earlier version, it keeps working and these steps still apply.

MiniCPM-o 4.5 takes both microphone audio and images. It works on its own, without Whisper, Ollama or a second language model. MiniCPM Live answers in text. Its replies can’t click or type. You can still type [built-in commands](../docs/commands.md) yourself.

Start the MiniCPM server from **Settings → Advanced** in Studio.

The model files total about 6.8 GB. Allow extra space for the build. For repeated sessions you can omit `--memory-saver` to keep the model loaded between connections. In a current source build of Studio, **Settings → Advanced → Pounce** also has Load and Unload controls for both servers. Choose one way to start each server.

Start listening and ask “What color is the button now?” as you switch windows. Pounce sends one second of audio and one JPEG at a time, including during silence. **Stop** closes the session. In Memory Saver this releases the model. Stop the terminal server with Ctrl+C when you’re finished.

## Local services and privacy

| Service | Default address | Port override in Pounce |
| --- | --- | --- |
| Ollama | `127.0.0.1:11434` | `POUNCE_OLLAMA_PORT` |
| LM Studio | `127.0.0.1:1234` | `POUNCE_LMSTUDIO_PORT` |
| MonstarX Studio | `127.0.0.1:8080` | `POUNCE_STUDIO_PORT` |
| Whisper | `127.0.0.1:8178` | `POUNCE_WHISPER_PORT` |
| MiniCPM | `127.0.0.1:9060` | `POUNCE_MINICPM_PORT` |

If Ollama listens on port 11435, enter `http://localhost:11435/v1` under **Your own server**. For an existing Ollama connection from Pounce 0.8, set `$env:POUNCE_OLLAMA_PORT = '11435'` in PowerShell, then start Pounce from that same session.

Overrides change the client port only. Use trusted local services. Loopback keeps traffic on this computer, but other programs on it could impersonate a service. Pounce rejects redirects and requires Studio’s restricted MiniCPM build. That server uses temporary media files. An interrupted process can leave files behind. [Read the privacy notes](../SECURITY.md) before sharing a sensitive window.

If the model list is empty, start the server and refresh the connection. If you see **Text only**, check Whisper. For MiniCPM, unload other large models and give the first connection time to load the weights. No local route automatically falls back to a cloud provider.
