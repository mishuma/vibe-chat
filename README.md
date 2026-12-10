# vibe-chat

Single-file browser chat for learning vibe coding, written for high school students. Students use their own OpenRouter key and a chosen model; generated code appears in a read-only code window with Copy and Save buttons, and the latest code plus other files the model makes (Markdown, CSV, SVG images, JSON, HTML) wait in a Files tab until you save them. Every request asks OpenRouter for providers that do not store or train on prompts. Tracks tokens and spend, and shows the money left on the key's OpenRouter credit limit (with an optional lower limit of the student's own). Works with LTR and RTL languages.

## Run (no setup)
Open `vibe-chat.html` in Chrome or Edge. No server, no install. Camera QR scanning needs https or localhost (Chrome usually allows it from a file too).

## Develop (optional)
- Edit `vibe-chat.html` directly. It is the only source file. The QR decoder (jsQR 1.4.0, minified, Shift-JIS table removed) is the single long `<script>` line near the end; Kanji-mode QR codes will not decode, API-key QR codes are unaffected.
- Tests (jsdom, run from the repo root):
  ```
  npm install --no-save jsdom@26
  node test.js && node dashboard/cost-board.test.js && node tools/qr-key.test.js && node test-voice.js && node test-artifacts.js && node test-saving.js && node test-credit.js
  ```
- Rebuild the zip after changing `vibe-chat.html` or `install/`: `bash install/build-zip.sh`, then commit `install/vibe-chat-workshop.zip` with your changes.

## Repo layout
| Path | What it is |
|---|---|
| `vibe-chat.html` | The app. |
| `Intent-Based Development Teacher's Guide.md`, `Intent-Based Development Student Guide.md` | Guides for the vibe-chat module: workflow, classroom setup, and teaching notes. Start with the Teacher's Guide. |
| `activities/` | Swappable activity guides that run inside vibe-chat (currently Cutebot Explorer, teacher and student versions). |
| `install/` | Pre-workshop setup scripts for students' laptops (`setup-windows.cmd`, `setup-mac.sh`) and `SETUP.txt`, the plain-language instructions to send with them. |
| `dashboard/` | `cost-board.html`, the instructor projector view, and its tests. |
| `tools/` | `qr-key.html`, which turns API keys into QR codes for students to scan. See `tools/README.md`. |
| `install/vibe-chat-workshop.zip` | Distributable bundle: the app plus the install scripts. Rebuild it with `bash install/build-zip.sh` after changing `vibe-chat.html` or `install/`, and commit it with those changes. |

## Before a workshop
1. Send students `SETUP.txt` and the zip (or the `install/` scripts plus `vibe-chat.html`). They run the setup script, which checks browser, camera and access to openrouter.ai, and copies the app into a folder.
2. Create one OpenRouter key per student, with a spending limit. Turn the keys into QR codes with `tools/qr-key.html`.
3. On the day, project the cost board (below) so you can see spend per key. It loads the same CSV of names and keys.

## Key credit and spend limit
If the key has a credit limit on OpenRouter, the bar at the top shows **Key credit**: the dollars left out of that limit, read with `GET /api/v1/key` (free, no tokens) when the key is entered or tested and after every paid request. When it reaches zero, Send turns off and the chat says to ask the teacher, so no request is made just to be refused. OpenRouter can count a reply a few seconds late, so the app subtracts each reply's cost itself and only accepts a higher balance on a later check (10 seconds after the last request), which also picks up a limit that resets daily, weekly or monthly. The **spend limit** in Settings is optional: a lower limit of the student's own, saved in the browser; the app stops at whichever limit is reached first. A key with no credit limit falls back to the spend limit alone, as before.

## Privacy
Every request (chat, error advice, Save memory) includes OpenRouter's `provider: {data_collection: "deny"}`, so it is routed only to providers that do not store or train on prompts. If no such provider serves the chosen model, OpenRouter refuses the request and the chat tells the student, in English or Hebrew, to choose another model. For the same protection outside the app, also turn off training providers for the account at openrouter.ai/settings/privacy.

## Settings and Files
**Code language and extra instructions (Settings).** The default is TypeScript. Pick Python, JavaScript, or "Let the model choose", and optionally add your own instructions (up to 4,000 characters). Both are added to the system prompt, and your instructions take priority over the built-in ones. "Show the exact system prompt" displays what is sent. Settings are remembered in this browser.

**Comments and code colors (Settings).** "Add plenty of comments to the code" is on by default: the model is asked to comment generously in the style of the chosen language (`//` and `/** */` for TypeScript and JavaScript, `#` and docstrings for Python). Turn it off for shorter code. "Code colors" picks Dark+ (default), Light+ or High Contrast, using the Visual Studio Code palettes, for TypeScript, JavaScript, Python and Markdown (Markdown files in the Files tab are colored too). Other languages are shown plain. Colors only change how the code looks: Copy and Save use the plain text. Both settings are remembered in this browser.

**Chat layout.** Your messages are always on the left and the assistant's are always on the right, in English and Hebrew alike. Inside each bubble the text runs left-to-right or right-to-left according to its own language.

**Saving.** Nothing is written to your computer until you press a Save button, so the operating system's file rules are never bypassed. Save code, Save chat, Save memory and every card in the Files tab save the same way:
- **Choose save folder** (top bar; Chrome and Edge only) lets you pick one folder once; every Save then writes straight into it, and the top bar shows "Saving to: (folder)". Chrome will not accept Documents, Desktop, Downloads or your home folder themselves ("contains system files"), so pick a folder inside Documents, such as the `vibe-chat` folder the setup script makes. An existing file is never overwritten: a taken name becomes `name (2).ext`.
- With no folder chosen, Save opens the browser's own save dialog (Chrome and Edge). Save memory opens it before it sends the summary request, so cancelling costs nothing. In Safari and Firefox, files download to your Downloads folder.
- Save chat and Save memory say in the chat where the file went. Load memory opens its file picker in the save folder (or where files were last saved).

**Files tab.** The latest code is pinned at the top as `program.ts` (or `.py`, `.js`). When the model makes a file (`.md`, `.txt`, `.csv`, `.json`, `.svg`, `.html`), it appears as a card below with a preview:
- **Save** saves that card, as described under Saving.
- **Save all as zip** downloads every file, including the latest code, in one step.
- **Discard** removes a card from the list (Restore brings it back). Files live only in the open page: Reset or closing the tab loses them, and the browser warns first if any were never saved.

Optional detail: file names from the model are reduced to a plain name with an allowed extension (no folders), SVG is previewed only as an image, and HTML is shown as text and never run.

## Voice typing
The mic button (left of the paperclip) uses the browser's speech recognition, not the operating system's dictation. Chrome and Edge send the audio to Google / Microsoft servers; a notice says so on first use. The small EN/HE button under the mic picks English or Hebrew. Firefox is not supported.

## Not yet verified against a real key
The privacy setting with each model in the list, voice typing on real laptops (English and Hebrew, microphone permission when the page is opened as a local file), streaming, attachments (PDF via OpenRouter file input), key test, QR scan, file downloads, the save dialog and folder picker in real Chrome, Edge, Safari and Firefox, and the assumption that `usage.cost` is in USD.

## Cost board (instructor projector view)
`dashboard/cost-board.html` shows, in large type for a projector, how much money each student's OpenRouter key has left and how much the class has spent, updating every few seconds while students use their keys.

1. Have a CSV of the class's keys, with a header row and one row per student, for example:
   ```
   index,Team,Student,key_name,secret_key
   1,2,Maya Cohen,Student 1,sk-or-v1-…
   ```
   The board shows the name from the `Student` column (or, if there is none, a column with "name" in its header) and reads the key from the cell that starts with `sk-`. The `Team` column is optional; the board reads it from a column headed "Team" or "Group", or else from column B if that column holds only numbers. Keep this file outside the repository and out of shared folders: it holds working keys.
2. **Before turning on the projector**, open `dashboard/cost-board.html` in Chrome or Edge. Click **Load CSV file…** (or paste the CSV into the box) and click **Show keys**. The page checks each key with OpenRouter and lists them, with the last name loaded shown so you can confirm the whole file was read. Keys OpenRouter refuses (deleted, disabled, mistyped) are greyed out with the reason. Untick any student to leave out (for example a spare key); the chart uses only ticked students, and the choice is remembered by name. Then either:
   - click **Show class chart**: the cohort's total spent, this class's spending and the last AI request on the left, and one bar per student on the right, with each key's budget (credit limit) in parentheses beside the name. With many rows the chart scrolls; the scroll bar appears only when needed. **P** (or the button at the bottom) switches the bars between share of the credit limit used and amount spent. Bar color is the share of the limit used, green to red, the same scale as the spend bar in vibe-chat; blue means no limit. New spending appears briefly beside the student's bar. If the CSV has teams, **G** (or **Show teams**) shows one bar per team instead, adding up its ticked students; a team with no ticked student is left off. Click a team's ▸ arrow to list its students under it. In percent, a team shows the share of its combined limits used, or its amount if not every member's key has a limit. Or
   - click one key to show only that key in large type, with "At this pace" (spending per hour).
3. Press **F** for full screen. **P** switches the class chart between percent and amount; **G** between students and teams. **T** switches light/dark (use light in bright rooms), **L** switches between English with dollars and Hebrew with shekels without resetting the class count (also a button on the board), **Esc** goes back to the key list.

**Hebrew and shekels:** at the top of the setup screen, set **Language** to עברית and/or **Currency** to Israeli new shekels. The two are independent. Hebrew switches the student-facing text and turns the layout right-to-left; the instructor notes stay in English. OpenRouter bills in dollars, so shekel amounts use an exchange rate: the page fetches the European Central Bank rate (via frankfurter.dev, no key needed) when you pick shekels, and you can type your own instead. The board shows which rate it is using at the bottom. If the rate cannot be fetched and none is typed, the board will not start in shekels.

**Keys and privacy:** the page never displays a key and keeps the keys only in that browser tab unless you tick "Remember", so leave that unticked on shared computers. The paste box shows dots instead of text in Chrome, Edge and Safari (not Firefox). The board only reads keys and never changes them.

**Why not a management key?** Earlier versions used one OpenRouter management key to list every key automatically. OpenRouter now refuses management keys sent from a web page ("Management keys cannot be used from a browser"), so the board reads each student's own key instead. Opening the new version deletes a management key saved by an old one.

Optional detail: each key is checked with `GET /api/v1/key` (free, no tokens; the same call `vibe-chat.html` makes), and the board shows `limit_remaining` (or `usage` if the key has no limit). On the class chart every ticked key is checked on every interval, one request per key; with a large class, choose a longer interval if OpenRouter reports too many requests. "Spent this class" counts from when the board opened; each jump is usually one request, but requests landing in the same poll interval merge into one jump. Tests: `node dashboard/cost-board.test.js` (from the repo root).

## License

MIT (see `LICENSE`). The QR decoder inlined in `vibe-chat.html` is jsQR, Apache-2.0 (see `NOTICE-jsQR.txt`).
