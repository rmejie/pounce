# Pounce roadmap

**First, make everyday commands dependable.** You should be able to install Pounce, open an app, scroll a page, type in the intended window and stop the moment you take over. A missed command is frustrating. A command that reaches the wrong window can do harm. We fix that risk first.

The [latest release](https://github.com/rmejie/pounce/releases/latest) tells you what you can download. A change merged into `main` can still be waiting for a release.

## Now · 1.0.2 and reliability

**1.0.2** types what you read aloud after you say “start dictation”, and makes room for another dictation app such as Wispr Flow in its text box.

**1.0.1** works out what a request means before a model of yours in Ollama or LM Studio acts on it, and stops such a model when it repeats itself. It no longer pauses when Windows is slow to say which box has the keyboard. Speech takes far less time on an older PC.

**1.0.0** types every character on Linux, also those that aren’t on your keyboard, and ChatGPT works even if the Codex on your computer is too old for it. On Windows, you can now keep Pounce to one window, and your AI can pick entries in Settings by name. A key you enter is used even if another one is set on the computer.

**0.9.14** sends Google a sharper picture while you talk to Gemini Live, so a spoken request hits a small button more often.

**0.9.13** finishes more requests. ChatGPT and other AIs can plan several steps at once, correct a wrong app name, and no longer repeat the same step over and over. If you use Codex yourself, your own Codex tools and speed setting stay out of Pounce. Clicks arrive on GNOME, short requests are understood in the right language, and Pounce connects on networks that need a proxy. On Windows PCs with an ARM processor, speech and the private AI are two to three times faster.

**0.9.12** scrolls again on Macs with Apple silicon, and asks “Did that work?” far less often after a scroll, a click or typing. On Windows, one scroll no longer goes twice as far, line breaks arrive in browsers, and apps recognize shortcuts and Return. Downloads and connections work on slow or dropping internet connections and behind antivirus programs that check secure connections.

**0.9.11** keeps going when something on the screen changes while the AI is thinking, and clicks and types on pages that never stand still, such as a browser game or a page with a video. On Linux it types into a box that was already selected. A click on the microphone no longer gets lost, and “click three dots” does what it says.

**0.9.10** works on the screen you’re using when you have several (Mac, Windows and X11), and a fan or a hum no longer keeps a spoken request from ending. Moving the mouse on Linux doesn’t stop your request any more. On Windows, Pounce reads buttons with its own signed program instead of PowerShell, which some antivirus programs stop. Hyprland and GNOME pause far less often by mistake.

**0.9.9** checks whether a page scrolled in the requested direction and, when it can identify the field, whether typing changed it. You can limit typed requests to [one window](docs/commands.md#keep-other-windows-private), [learn a workflow](docs/commands.md#learn-a-workflow) and edit it before saving, or run **Check my computer** to see which controls are ready.

This release also fixes a repeated pause when you use two screens on Windows. On a local server, you can browse the model list before Pounce tests the one you choose. The Linux CLI now opens folders using the names and locations set by your desktop.

**0.9.8** understands “Stop” and “Stop listening” as standalone requests when Whisper transcribes your voice locally. It waits briefly for a newly selected tab to display its document. This release also fixes missed arrow keys and focus changes on Windows, a GNOME AppImage startup failure and Mac setup instructions when every shortcut is taken.

**0.9.7** can check which tab is selected before a saved workflow clicks **Next**. A model needs a fresh screen before a second click and can request a close-up of small controls on supported connections. You can also [work in a separate browser window](docs/browser.md). Our [desktop checks](docs/desktop-benchmarks.md) now score what the test app received and where it finished.

**0.9.6** checks for duplicate control names beyond the first group of buttons. Where an app reports a checkbox or tab’s state, Pounce checks the result of a click before continuing. It also checks which app came forward after a supported Mac or Windows launch.

**0.9.5** gives you more time to finish speaking and keeps Stop within reach while Pounce turns speech into text. You can skip practice with the keyboard and cancel or resume a local model download.

**0.9.4** restores the Mac Dock icon and lets you choose a display on Mac and Windows. You can keep typing in one app while Pounce checks a visible button in another. This release also fixes interruptions, setup and update checks.

**0.9.3** repairs ChatGPT setup, catches refused keys, and fixes missed shortcuts and stuck update checks. It also addresses false pauses on Windows and the sharing check on GNOME.

**0.9.2** pauses by mistake far less often, mostly on Windows, and keeps typing out of the wrong window.

**0.9.1** has its own pointer on Mac and Windows, so you can keep using your mouse. It asks less often and keeps itself up to date.

**0.9.0** has a new look and a new setup on macOS, Windows and Linux. On Mac and Windows you can speak right after installing it, and you can keep the AI on your own computer. Pounce walks you through each permission and asks for approval when a mistake would cost something. See [every screen](design/SCREENS.md), [each step](design/FLOWS.md) and [the rules behind them](DESIGN.md).

We still need a Windows 11 result with Smart App Control enabled. The table below tracks what we’re checking next.

| Priority | What a good result looks like |
| --- | --- |
| Windows launch | Both Setup and the ZIP launch on Windows 11 with Smart App Control on. Keep protection enabled. Report the build and which package you tried. |
| Input and interruption | Compare approving by mouse with the keyboard shortcut. Each should allow just one action. A change of target or user takeover cancels input. Try a blank document with sample text and tell us your display scale and input method. |
| Capture and Stop | A failed capture releases its stream. A fresh request can recover, and Stop ends sharing even if a request is still opening. A simulated failure test is particularly useful. |
| Local voice | On a sample page, compare typed and spoken `scroll down`. Tell us whether Whisper was ready, the last status shown and whether Stop ended listening. |

## Next · Close the gaps

- **App launching.** Confirm that opening Chrome works on both system and per-user Windows installs with Chrome off PATH. Check the missing-app message too.
- **Linux.** Verify that sharing ends on Stop on GNOME Wayland. Check the [four experimental commands](docs/linux.md#niri-and-sway) on one display on niri or Sway.
- **Regression tests.** Show that replaying a workflow after a manual page change cannot click Next twice. Start with a simulated desktop that changes focus during approval.

## In progress · A simpler Pounce

- **Linux.** Include speech in the download, as on Mac and Windows. Today it needs [Whisper set up separately](docs/local.md#add-voice-with-whisper).
- **What’s left of the new design.** [What’s built so far](DESIGN.md#whats-built) lists the parts still to come.

## Later · Larger changes

We’ll revisit new providers, wider platform support and longer automation plans once the affected commands have repeatable tests and someone can maintain them. Proposals that expand access need a clear consent model, a way to stop safely and a failure test. A timer expiring is never consent.

## How to help this week

Native speakers can review a translated guide. Even one clearer sentence about permissions or how to stop sharing helps.

Pick one case above. A single result, including a success, helps. Open an issue with the download version or source commit, OS, steps and outcome. Use sample data. [Report vulnerabilities privately](SECURITY.md). If you want to write a fix, [check for work in progress](CONTRIBUTING.md) first.

The maintainer updates this page when priorities change. Each issue or pull request records what was tested, who contributed and what still needs testing. Check the [release notes](https://github.com/rmejie/pounce/releases) to see when a merged fix reaches the app. Release dates depend on verification.
