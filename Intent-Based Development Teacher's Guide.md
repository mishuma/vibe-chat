# Intent-Based Development: Teacher's Guide

Version 0.3. Companion document: Intent-Based Development: Student Guide, version 0.3.
Author: Jeff Freilich. Replaces the Teacher Starter Guide of Oct 23, 2026.

#### Teacher Note: Disclaimer: Age requirements

Anthropic's consumer Claude accounts require users to be 18 or older. A third-party tracker reports that OpenRouter's August 2026 terms raised its minimum age to 18. This module is written for high school students, 9th grade and up. Each school and its instructors must reconcile these age requirements with the services' terms and the school's own policies before using the module. Responsibility for this rests with the school and its instructors, not with the module author.

#### Teacher Note: Quick start (one page)

The rest of this guide explains each step. This page is the order to do them in.

**Once, before the workshop**

1. Settle the age requirement with your school (disclaimer above).
2. In OpenRouter, make a workspace for this class only. Create one key per team, give each a credit limit, and name it for the team. Keep the CSV of team names and keys: the cost board loads it too (section 3).
3. At openrouter.ai/settings/privacy, turn off routing to providers that may train on your data, for paid and for free models (section 3, "Privacy").
4. Put the team keys in a CSV and check each one shows in tools/qr-key.html (section 3).
5. Run set-up on every team's laptop (section 2). Do one full test with a low-limit key (pre-workshop checklist, item 5). Then delete the test key.

**On the day**

1. Close qr-key.html. Before you turn on the main screen, open dashboard/cost-board.html, click Load CSV file… and choose the class CSV, click Show keys, and click Show class chart. Press F for full screen.
2. Visit each team with qr-key.html on your laptop. The team scans its QR code, clicks Test, picks the model, and clicks Choose save folder to pick its vibe-chat folder (section 3.2). The bar at the top then shows the money left on the team's key.
3. Draw the four steps on the board: Prompt, Paste, Run, Observe (section 4). Hand out the activity guide (section 5).
4. While teams work, ask stuck teams "Which step are you on?" Watch the cost board.

**Afterwards**

1. In qr-key.html click Clear, then close it. Delete the key CSV.
2. Delete the team keys in OpenRouter. This ends every team's access at once.

#### Teacher Note: How to use this guide

This guide covers the tool, vibe-chat. The task students build comes from a separate activity guide, so you can swap activities without changing this guide (see section 5).

Sections 1 to 6 and Appendices A and B match the Student Guide one for one. The numbers and titles are the same in both guides.

Each section starts with a marker, such as [STUDENT: 2. Set-Up]. The marker is the exact number and title of the matching Student Guide section. Say it aloud or write it on the board. Markers are plain text, so they also work on printed copies.

| Label | Meaning | In Student Guide? |
| :---- | :---- | :---- |
| Concept | The idea behind the activity | Yes |
| Activity | What students do | Yes |
| Questions | Questions to ask the class | Yes, shorter |
| Troubleshooting | A problem students may hit at this step, and the fix | Yes |
| Extension | Optional deeper exploration | Yes |
| Key Terms | AI terms, at the end of a section | Yes |
| Teacher Note | Coaching, timing, setup, and technical detail | No |

Students work in teams of 1 or 2, with one laptop per team. You do not need to read or write code to run this workshop. Teacher Notes marked "Technical detail (optional)" are for a technical co-instructor.

Complete the text in [FILL IN: ...] brackets before class. Items marked [TO CONFIRM] are open questions about the tools. Resolve them before the workshop.

#### Teacher Note: Fill in before class

| Item | Your answer |
| :---- | :---- |
| Class | [FILL IN: name] |
| Date | [FILL IN: date] |
| Number of teams (1 or 2 students each, one laptop per team) | [FILL IN: number] |
| Team names (each team's key is named for its team) | [FILL IN: team names] |
| Who runs set-up (section 2) on each team's laptop before the session | [FILL IN: you or each team] |
| Session length, after set-up | [FILL IN: minutes. See "Available activities" in section 5] |
| Activity guide students will use | [FILL IN: activity name and version, from "Available activities" in section 5] |
| Model teams pick in vibe-chat | [FILL IN: the latest Claude Haiku, Sonnet, or Opus, or another model name] |
| Extra spend limit teams enter in Settings (optional) | [FILL IN: dollar amount, or "none": every key's credit limit is already shown and enforced] |
| Folder teams choose with Choose save folder | The vibe-chat folder made by the setup script, inside Documents (change if you used another) |
| cost-board.html view to start in | [FILL IN: class chart, class chart by team, or one key] |
| Where teams get vibe-chat-workshop.zip | <https://github.com/mishuma/vibe-chat/raw/main/install/vibe-chat-workshop.zip> (or your own copy, for example on a USB stick or shared drive) |
| Who to contact for help, and where teams email setup-report.txt | [FILL IN: name and email] |

#### Teacher Note: What is in the kit

* **vibe-chat.html**: the chat page teams use (sections 3 to 5).
* **vibe-chat-workshop.zip**: vibe-chat.html plus SETUP.txt and the Windows and Mac setup scripts (section 2).
* **tools/qr-key.html** and **tools/test-keys.csv**: shows a key as a QR code, with 20 fake keys for practice (section 3).
* **dashboard/cost-board.html**: shows on the main screen how much money each team's OpenRouter key has left, for every team at once or for one key (section 3).
* **token-usage-tracker**: an optional skill for Claude Code (Appendix A).
* **Activity guides**: a Teacher's Guide and Student Guide pair for each activity (section 5).
* **Source code**: <https://github.com/mishuma/vibe-chat>. All of the files above are in it, at the paths shown. vibe-chat-workshop.zip is in the install folder; rebuild it with install/build-zip.sh.

**Teacher Note: Technical detail (optional)**

vibe-chat.html is the only source file; edit it directly. The simulated-browser checks are listed in README.md: run npm install --no-save jsdom@26 once, then the five test files with node. After changing vibe-chat.html or anything in install/, run bash install/build-zip.sh to rebuild install/vibe-chat-workshop.zip, and commit the zip with your changes. The QR reader is the jsQR library with its Japanese Kanji table removed, which does not affect API-key QR codes.

#### Teacher Note: Pre-workshop checklist

1. Read the age disclaimer at the top of this guide, and settle it with your school.
2. Choose the activity (see section 5). Complete the activity guide's own fill-in table and before-class Teacher Notes.
3. Set up OpenRouter. In a workspace used only for this class, create one key per team. Give each key a credit limit and name it for its team. Keep the CSV of names and keys for cost-board.html (see section 3). At openrouter.ai/settings/privacy, turn off routing to providers that may train on your data, for paid and for free models (see "Privacy" in section 3).
4. Run the setup scripts on one real Windows laptop and one real Mac. Then run set-up on every team's laptop (section 2).
5. With one low-limit test key, do a full round trip on a team laptop. Send a message, send a screenshot, send a PDF, scan a QR code, and watch the spend appear on cost-board.html. Choose the save folder, then use Save code, Save chat, Save memory and Load memory, and check the files appear in that folder. Check that the dollars in vibe-chat and on cost-board.html match OpenRouter's own figure. Check that the model you picked answers: if the chat says it is only offered by providers that may keep or train on what you send, pick another model.
   [TO CONFIRM] Not yet verified against a real key: live streaming of code, attachments (images and PDFs), the Test button, the QR camera, how the paperclip and airplane icons look, the privacy setting with each model choice, saving to a folder in real Chrome and Edge, and that OpenRouter reports cost in US dollars.
6. Try the QR scan with test-keys.csv (see 3.2).
7. Start cost-board.html on the main screen once with a single key and once with the class chart. Check that no secret key appears on screen (see section 3).
8. Delete the test key before class. The board reads every key in the workspace, so a test key would appear on the board and count in the whole-class total.
9. If you plan to use Appendix A, test it too (see the Teacher Notes there).
10. Write down where each file lives, and fill in every [TO CONFIRM] in this guide.
11. Check that SETUP.txt matches Student Guide 2.1 word for word.

#### Teacher Note: How the two guides stay matched

This guide is the master. The Student Guide is made from it. To change what students see, change this guide first. Then update the Student Guide to match. SETUP.txt in the zip repeats Student Guide 2.1, so update it too. Activity guides point to section numbers in this guide, so when a number changes here, update every activity guide too. An AI assistant can do the check. Do not edit the Student Guide on its own, or the two will stop matching. Add a row to the version log for every update.

| Version | Date | What changed in this guide | Student guide updated |
| :---- | :---- | :---- | :---- |
| 0.3 | 2026-12-10 | cost-board.html loads the class CSV of names and keys instead of a Management key, which OpenRouter now refuses from a web page. New class chart with tick boxes to choose which teams it shows, and an optional Team column so the chart can add up each team's keys (with an arrow to open a team and see its keys). Each name shows its budget in parentheses, and a long chart scrolls. The board shows key_name by default; student names only after ticking Show student names, which is never saved. The Change key button is now called Settings. Cycling and Entire Class were removed: the class chart shows every key and the class total at once. qr-key.html reads CSV columns in any order and lets you choose the name and key columns. The workshop zip is stored in install/ and linked from both guides. | Yes, version 0.3 |
| 0.2 | 2026-11-17 | Quick start page. Privacy setting in vibe-chat and in OpenRouter. The spend bar shows the money left on the team's key, read from OpenRouter; the Settings spend limit is optional. Choose save folder in the top bar; the Files tab shows the latest code; Save code, Save chat and Save memory all use the save folder; Load memory answered. Cost board section rewritten to match the board. Kit paths, build steps and the skill file answered. | Yes, version 0.2 |
| 0.1 | 2026-11-02 | First version. Made from the Teacher Starter Guide (Oct 23, 2026) in the paired-guide format. Generic tool guide with an activity slot (section 5). Set-up done before the session. One key per team, teams of 1 or 2 with one laptop. cost-board.html. Age disclaimer. Saved chats, memory, and skills in optional Appendix A. Trademarks in Appendix B. | Yes, version 0.1 |

### 1. Introduction

**Direct students to:** [STUDENT: 1. Introduction]

#### 1.1 Concept: What this activity is

Intent-based development (often called vibe coding) means students describe what they want in plain language, an AI writes the code, and students test the result and refine it by describing what is wrong.

Students use vibe-chat, one web page that opens in a browser. The chat is on the left. On the right is a read-only code window with Copy code and Save code buttons, and a Files tab that holds the latest code and any other files the AI makes, such as notes or images. Students describe what they want, copy the finished code into their testing app, see whether it works, and return to the chat to describe what is wrong. The testing app, and the task itself, come from the activity guide (section 5).

The student's job is to describe the goal and test the result. The AI writes the code. The student decides whether the result matches the goal.

**Teacher Note:** You do not need programming experience. You need to be able to tell whether the code did what the student asked for.

#### 1.2 Key Terms

* **Intent-based development (vibe coding):** Making a program by describing what you want to an AI, testing the result, and asking for changes. You do not write the code yourself.

### 2. Set-Up

**Direct students to:** [STUDENT: 2. Set-Up]

**Problem to solve:** Each team's laptop needs vibe-chat in a working folder, and must pass the setup checks. Do this before the session, so class time goes to the activity. Most problems later come from a failed or skipped check.

#### 2.1 Activity: Run the setup script

**What each team needs**

* A Mac or Windows laptop with Chrome or Edge, a camera, and internet access. Other browsers may block the camera needed to scan a key.
* vibe-chat-workshop.zip, from <https://github.com/mishuma/vibe-chat/raw/main/install/vibe-chat-workshop.zip> (the download starts when you open the link).
* Anything else the activity guide lists, such as hardware or a testing app.

**What students do (also in SETUP.txt)**

1. Unzip vibe-chat-workshop.zip. On Windows, right-click the zip and choose Extract All. On a Mac, double-click it. Do not run anything from inside the zip window.
2. Run the setup.
   * **Windows:** double-click setup-windows.cmd.
   * **Mac:** open the Terminal app, type bash and a space, drag setup-mac.sh into the Terminal window, and press Enter.
   **Troubleshooting: Windows says it protected the PC:** Click More info, then Run anyway.
3. When asked where to put the working folder, press Enter to accept the suggestion (a folder called vibe-chat inside Documents), or type another folder.
4. Read the last lines. "All checks passed" or "ready with warnings" means done. Each problem shows a line starting with Fix: beneath it. Fix it and run the script again.
   **Troubleshooting: The connection check to openrouter.ai fails:** A school network may block openrouter.ai. A phone hotspot is the quick test.
5. If a team cannot fix a problem, they email setup-report.txt to you.

**Teacher checkpoint.** Before the session, check that each team's laptop:

* Has vibe-chat.html in the working folder.
* Showed "All checks passed" or "ready with warnings."

**Teacher Note: Timing**

Do this section on each team's laptop before the session. Who does it: [FILL IN: you or each team]. The session length in the fill-in table starts after set-up.

**Teacher Note: What the setup scripts do**

They check the laptop, the browser, the camera, and the connection to openrouter.ai. They create a working folder and copy vibe-chat.html into it. They do not install software, change settings, or copy any API key. Running them again is safe: an existing folder and an unchanged file are left alone. They write a file called setup-report.txt that a team can email you if something fails.

**Teacher Note: [TO CONFIRM] Test status of the scripts**

The Mac script was tested only on a Linux machine with stand-in commands. The Windows script has never been run. How to fix: follow the steps above on one real Mac and one real Windows laptop, including the Windows warning screen, before you send out the zip.

### 3. Connect: Your key, model, and spend limit

**Direct students to:** [STUDENT: 3. Connect: Your key, model, and spend limit]

**Problem to solve:** Before the first message, each team needs its own working API key with a credit limit, and the right model. A spend limit of the team's own is optional. Typing a long key by hand is slow, so teams scan a QR code instead.

#### 3.1 Concept: Keys, tokens, and cost

Tokens are the small chunks of text an AI reads and writes, and the cost depends on how many are used. An API key lets vibe-chat reach the AI through OpenRouter, a service that lets one key reach many AI models. Each team has its own key, and each use is billed to that key.

There are two limits:

| Limit | Who sets it | Where | What it does |
| :---- | :---- | :---- | :---- |
| Credit limit | You | OpenRouter, on each team's key | The real cap. vibe-chat reads it from OpenRouter, shows the money left on the bar, and stops sending at zero. OpenRouter enforces it too. |
| Spend limit (optional) | The team | vibe-chat Settings, on the team's laptop | A lower limit of the team's own. vibe-chat stops at whichever limit is reached first. Teams can raise or remove it. |

#### 3.2 Activity: Open vibe-chat and connect

1. Open vibe-chat.html from the working folder.
2. Enter the team's key: click the camera icon and scan the QR code you show the team, or paste the key by hand. Click Test.
   **Troubleshooting: The camera is blocked or the scan fails:** Allow camera access if the browser asks. If the scan still fails, paste the key by hand.
   **Troubleshooting: Test shows a problem:** The problem appears as a message in the chat window, with advice in English or Hebrew.
3. Pick a model: [FILL IN: model]. Choose it from the list, or choose Other model and type a model name.
4. Optional: open Settings and enter a spend limit: [FILL IN: dollar amount, or skip this step]. With a credit limit on every key, teams can skip it.
   **Look for:** A colored bar at the top runs from green to red as the key's money runs out. Beside it, "Key credit" shows the dollars left out of the key's credit limit, and when the limit resets if it does. If the team set its own spend limit, that shows too. A panel shows tokens in, tokens out, and cost for the last turn, plus the session total. A tilde (~) marks an estimate.
   **Troubleshooting: The bar says "Budget spent" instead of "Key credit":** vibe-chat could not read the key's credit limit, usually because the key has none. Give the key a credit limit in OpenRouter, then click Test. Until then, only a spend limit in Settings stops the app, and OpenRouter stops the key only at the account's credit.
   **Troubleshooting: The team closed or reloaded the tab:** The key is kept only while the tab is open. The team enters it again, and chooses the save folder again (step 5). The bar shows the key's money left again at once, because it comes from OpenRouter. The session totals restart.
5. Click Choose save folder in the top bar and pick the team's vibe-chat folder in Documents (the folder the setup script made). The top bar then shows "Saving to: vibe-chat." Everything the team saves goes there.
   **Troubleshooting: Chrome says the folder "contains system files":** Chrome does not allow Documents, Desktop, Downloads or the home folder themselves. Pick the vibe-chat folder inside Documents.
   **Troubleshooting: There is no Choose save folder button, or it does nothing:** The browser is not Chrome or Edge. Saving still works; each file goes to the Downloads folder.

**Teacher checkpoint.** Check that each team has a passing Test, the right model, "Key credit" with the right amount on the bar, and "Saving to: vibe-chat" in the top bar.

**Teacher Note: Before class: create and share keys**

1. **Create the keys in OpenRouter.** Use a workspace for this class only. Make one key per team, and name each key for its team. Each key can have its own credit limit. cost-board.html shows each key's key_name column, and shows student names only if you tick Show student names, so choose key names you are happy to show the class.
2. **Make a CSV file** (a plain-text table any spreadsheet program can open) with a header row and one row per team, for example index, Student, key_name, secret_key. The columns can be in any order.
3. **Open qr-key.html** by double-clicking it, click Load CSV, and choose your file. Check the two boxes above the code: "Name shown above each code" (usually the student name; pick another column to show anonymised names) and "API key". The page guesses both; change either if it guessed wrong. An orange warning means the chosen key column does not hold keys. The page shows the name, the QR code, and the key text underneath. The arrows step through the rows, and a counter such as 2 of 8 shows your place. Back is disabled on the first row and forward on the last. qr-key.html works offline and uploads nothing.
4. **Teams scan** with the camera icon in vibe-chat, then click Test.
5. **Afterwards**, click Clear, close the tab, delete the CSV, and delete the keys in OpenRouter. Deleting the keys ends every team's access at once.

Example CSV (the key is fake):

    index,Student,key_name,secret_key
    1,Alpha Lab,Team 1,sk-test-EXAMPLE-NOT-A-REAL-KEY

Spreadsheet programs can silently change long keys, for example into scientific notation or different capitalization. Set the key column to Text before saving, and save as plain CSV.

**Teacher Note: Safety**

The key is fully visible on screen in qr-key.html. Show one team at a time, and never screen-share or project this page. Close qr-key.html before you put cost-board.html on the main screen.

**Teacher Note: [TO CONFIRM] Test status of qr-key.html**

CSV reading, the column choice and the arrows passed in a simulated browser only (node tools/qr-key.test.js, 20 checks). A row with an empty key is skipped, and a warning names the skipped rows. The camera scan has not been tried. How to fix: show a test-keys.csv row on your laptop and scan it with a team laptop. If the camera is blocked, teams can paste the key by hand.

**Teacher Note: Show spending on the main screen: cost-board.html**

cost-board.html shows how much money each team's OpenRouter API key has left, so the class can watch spending during the workshop. It loads the same CSV of names and keys you made for the QR codes and checks each key with OpenRouter. It only reads keys and never changes them.

*The CSV.* It needs a header row. The board shows the key_name column (for example "Student 4") and finds the key in the column whose cells start with sk-. It shows names from the Student column only after you tick Show student names; that box starts unticked every time the page opens and is never saved. A Team column is optional: use it if each student has their own key and you want totals per team. Put team numbers in column B, for example index,Team,Student,key_name,secret_key. Load it before the main screen is on. The board never displays a key, and the paste box shows dots in Chrome, Edge and Safari (not Firefox). Keys are kept only in that browser tab unless you tick Remember, so leave Remember unticked on shared computers. Remember saves the whole CSV, names included.

*What the board can show.* You choose after clicking Show keys. Untick any team you want to leave out, such as a spare key. Esc (or the Settings button) goes back to the key list, so you can change at any time.

| Choice | What the class sees |
| :---- | :---- |
| Show class chart | Every ticked team at once: the class total on the left, one colored bar per team on the right, with each key's budget (credit limit) in parentheses beside its name. With many rows the chart scrolls. P switches between share of the limit used and amount spent. Green means little used, red means the limit is nearly reached |
| Show teams (G), on the class chart | Only if the CSV has a Team column (needed when each student has a key). One bar per team, adding up its ticked keys. Click a team's ▸ arrow to show its keys under it. A team with no ticked key is left off |
| Click one key | That key only, in large type, with "At this pace" (dollars per hour) |

1. Open dashboard/cost-board.html by double-clicking it.
2. Click Load CSV file… and choose the class CSV (or paste it into the box), then click Show keys. Check the message names the last row of your file. A key OpenRouter refuses (deleted, disabled or mistyped) is greyed out with the reason and left out.
3. Make your choice from the table: [FILL IN: class chart, class chart by team, or one key].
4. Press F for full screen. On the class chart, P switches between percent and amount, and G between keys and teams. T switches light and dark (use light in a bright room). L switches between English with dollars and Hebrew with shekels.
5. Afterwards, close the tab.

**Good to know**

* Each key shows the money left under its credit limit, or the money it has spent if it has no limit. The class total on the chart shows the credit left only if every key has a limit.
* Below that, "Spent this class" counts from when you opened the board, so it shows only today's session. "Last AI request" and "At this pace" (dollars per hour) are there too.
* The board checks for new spending every 5 seconds by default; you can pick another interval before you start. If OpenRouter says "too many requests," pick a slower one.
* Every ticked key in the CSV appears on the chart and counts in the class total. Leave test keys out of the class CSV, or untick them.
* On the class chart, the board checks every ticked key at each interval. With many teams, pick a slower interval if OpenRouter says "too many requests."
* The board reads spending from OpenRouter, so its totals keep counting when a team reloads vibe-chat, unlike the session totals in vibe-chat.

**Test status:** 134 simulated-browser checks pass (dashboard/cost-board.test.js). It has not yet been run against real keys; checklist items 5 and 7 cover that.

**Teacher Note: Privacy**

vibe-chat asks OpenRouter to send every message only to providers that do not store or train on what students send, including screenshots and PDFs. For the same protection outside vibe-chat, set it for the whole account too: at openrouter.ai/settings/privacy, turn off routing to providers that may train on your data, for paid and for free models. OpenRouter also offers a stricter Zero Data Retention setting there; it may make more models unavailable.

Some models are offered only by providers that may keep or train on data. vibe-chat then refuses the model and tells the team, in the chat, to pick another one. The Claude models in the list are not affected.

Voice typing (the mic button) uses the browser's speech recognition. Chrome and Edge send the audio to Google or Microsoft. vibe-chat shows a notice about this the first time a team uses it.

**Teacher Note: Choosing a model**

Haiku is the smallest and cheapest, Sonnet sits in the middle, and Opus is the most capable.

**Teacher Note: Good to know**

The bar's "Key credit" comes from OpenRouter, so it stays correct when a team reloads the page or uses another laptop with the same key. vibe-chat checks it after every reply, at no cost, and counts down on its own until OpenRouter catches up. The optional spend limit is saved in the browser and the session totals restart on reload, so a team can reset or raise its own limit but never the key's credit limit. English and Hebrew messages are built in, and Hebrew text displays right to left. Other languages get English messages.

**Teacher Note: Checking a key outside vibe-chat (optional, technical)**

*Check a key's remaining credit.* OpenRouter reports a key's limit, remaining credit, and usage when asked. In a Mac terminal, with the key in place of PASTE_KEY_HERE:

    curl -s https://openrouter.ai/api/v1/key -H 'Authorization: Bearer PASTE_KEY_HERE'

In Windows PowerShell, type curl.exe instead of curl. Look for limit_remaining and usage in the reply. A key with no limit shows no remaining amount.

*OpenRouter website.* [TO CONFIRM] I did not check where per-key usage appears on the OpenRouter website. How to fix: sign in, open the keys and activity pages, and write here which page shows each key's spending.

Token tracking in Claude Code is in Appendix A.

#### 3.3 Questions

* "What uses up tokens?"
* **Listen for:** both the team's messages (tokens in) and the AI's replies (tokens out).
* "Who sets the spend limit, and who sets the key's credit limit?"
* **Listen for:** the teacher sets the key's credit limit in OpenRouter, and it is the real cap; the bar shows what is left of it. A team can add a lower spend limit of its own in vibe-chat.

#### 3.4 Key Terms

* **API key:** A secret password that lets a program use an AI service and be billed for it.
* **Token:** A small chunk of text. Cost depends on how many are used.
* **Model:** The AI itself. Some models are smaller and cheaper. Others are more capable and cost more.

### 4. The Loop: Prompt, Paste, Run, Observe

**Direct students to:** [STUDENT: 4. The Loop: Prompt, Paste, Run, Observe]

**Problem to solve:** Students need one picture of the whole process, and the vibe-chat controls for each step, before they start an activity. Without it, every new goal feels like a new problem, and teams stop at the first thing that goes wrong.

#### 4.1 Concept: The four steps

1. **Prompt.** Describe the goal to the AI in the message box, and send it.
2. **Paste.** Wait for the code to finish. Click Copy code and replace everything in the testing app with it. If the testing app shows errors, send them to the AI and paste the corrected code.
3. **Run.** Run the code the way the activity guide says. For some activities, Run starts with downloading the code to a device.
4. **Observe.** Compare what happened with what the student wanted. If it is different, describe the difference to the AI and ask for revised code. Then repeat the loop.

The activity guide says what each step means for its task.

**Rule for the whole activity:** Students never edit the code line by line. Every revision is a complete replacement. vibe-chat supports this: Copy code stays greyed out until the code is complete, so students cannot copy half a program, and only the latest version is kept.

**Teacher Note: How to teach it**

Draw the four steps on the board before teams start the activity. If a team skips Observe and sends "it doesn't work," send them to 4.4. Ask what they saw.

#### 4.2 Activity: Prompt in vibe-chat

1. Describe the goal in the message box. The activity guide says what to ask for.
2. To add an image or file, click the paperclip. Pasting a screenshot also works.
3. Click the paper airplane to send.
4. Wait for the AI to finish. Code appears in the code window on the right. Read the reply.
   **Troubleshooting: Send is greyed out:** Hover over Send to see why. "This key has no credit left": the team asks you; add credit to the key in OpenRouter, then the team clicks Test. "Spend limit reached": raising the limit in Settings turns Send back on and keeps the chat. [FILL IN: whether teams may raise it or must ask you]
   **Troubleshooting: An error from OpenRouter appears in the chat:** The team's key may have reached its credit limit. The team tells you.
   **Troubleshooting: The chat says the model is only offered by providers that may keep or train on what you send:** Choose another model, such as one of the Claude options. See "Privacy" in section 3.

**Starting over:** Reset conversation clears the chat and starts a new conversation. The session's spending totals keep counting. Teams use it only when the activity guide or you say so.

**Teacher Note: Technical detail (optional)**

A reply's cost is known only after it finishes, so spending can land slightly over either limit. OpenRouter may also count a reply a few seconds late; vibe-chat subtracts the reply itself in the meantime and checks again 10 seconds later. [TO CONFIRM] How long OpenRouter takes to update a key's remaining credit with a real key.

#### 4.3 Activity: Paste from vibe-chat

1. Wait until Copy code turns on.
   **Troubleshooting: Copy code stays greyed out:** The code is not complete yet. Wait for the reply to finish.
2. Click Copy code. In the testing app, replace everything with the new code.
3. If the testing app shows errors, copy the exact error text or paste a screenshot into the message box. Ask: "I got these errors. Please return the complete corrected code."
4. Replace all the code with the new version. Repeat until there are no errors.

**Saving your work.** Nothing is saved on the laptop until the team presses a Save button. Everything goes to the folder chosen in section 3.2.

* **Save code** (above the code window) saves the latest code as program.ts (or .py or .js). Saving again never replaces an earlier file: the next one is program (2).ts, and so on.
* **The Files tab** shows the latest code at the top, then any other files the AI made, such as notes, a table or an image. Each has its own Save button. Save all as zip downloads them all in one file, including the code.
* Files in the Files tab are lost when the tab is closed or Reset is clicked. The browser warns first if any were never saved.

**Teacher Note: Coaching**

Show students how to take a screenshot if they don't know how. The Student Guide lists the Mac and Windows shortcuts in 4.3.

#### 4.4 Activity: Run and Observe

1. Run the code the way the activity guide says. Let it run long enough to see a pattern, not just a few seconds.
2. Compare what happened with what you wanted.
3. Send the AI a three-part message: "The code did [what you saw]. I wanted it to do [what you expected]. Please return the complete revised code." The activity guide may give its own words for this message.
4. Paste and run the new code. Test again.

| Weak feedback | Stronger feedback |
| :---- | :---- |
| It doesn't work. | When I click the button, nothing happens. I expected the score to go up by one. |

**Teacher Note: How to coach**

Ask, "What did you see?" Do not tell students the fix.

**Teacher Note: Technical detail (optional)**

The loop mirrors how an AI agent works: act, observe the result, compare it with the goal, and adjust. Here, the student is the observer. How much detail the student gives limits how well the AI can revise the code.

#### 4.5 Questions

* Ask any team that is stuck: "Which step are you on?"
* **Listen for:** every team can name the four steps and say which step it is on.
* "Why does Copy code wait until the code is complete?"
* **Listen for:** so you never paste half a program.

#### 4.6 Key Terms

* **Prompt:** The message you send to an AI to tell it what you want.

### 5. Your activity

**Direct students to:** [STUDENT: 5. Your activity]

**Problem to solve:** This guide teaches the tool. The task comes from a separate activity guide, so you can swap tasks without changing this guide.

#### 5.1 Activity: Open your activity guide

1. Open the activity guide: [FILL IN: activity guide name and version].
2. Work through it in order, or as you direct.
3. Keep using the vibe-chat conversation from section 3. The activity guide says when, if ever, to click Reset conversation (see 4.2).
4. When finished, go to section 6.

**Teacher checkpoint.** Before teams start, check that each team has the Student Guide for the activity.

**Teacher Note: Running order**

| When | Guide | Sections |
| :---- | :---- | :---- |
| Before the session | This guide | 2, on each team's laptop |
| Session | This guide | 1, 3, 4, and 5 |
| Session | Activity guide | All sections |
| Session | This guide | 6 |
| Optional | This guide | Appendix A |

**Teacher Note: Swapping in an activity**

To use a different activity, change only the activity guide row in the fill-in table, and hand out that activity's guide pair. Nothing else in this guide changes.

Each activity guide pair must:

1. State its name and version, and the version of this guide it was made for.
2. Name the testing app, where students paste the code.
3. Say what Run means for its task. If the code must first be downloaded to a device, describe that as part of Run, using the device's own word for it (for example, flashing a micro:bit).
4. Have its own Set-Up section for materials, hardware, and the testing app, with a teacher checkpoint. It does not repeat vibe-chat set-up.
5. Give a first objective and a backup prompt that names the language or platform.
6. Have loop sections in the order Prompt, Paste, Run, Observe. Each starts with the step name.
7. Put its own troubleshooting at the step where the problem is expected.
8. Include at least one Extension that changes one thing at a time.
9. List its own learning objectives.
10. State its session length, after set-up.
11. End with its own Appendix A: Trademarks.

Activity guides point to this guide for vibe-chat steps (sending, attaching, Copy code, screenshots, Reset conversation, the spend limit) instead of repeating them. References use the form "vibe-chat guide, 4.3." They never name a different AI tool.

**Teacher Note: Available activities**

| Activity | Guide version | Made for this guide's version | Testing app | Session length, after set-up |
| :---- | :---- | :---- | :---- | :---- |
| Cutebot Explorer for vibe-chat | 0.1 | 0.1 | MakeCode (JavaScript), with a micro:bit and Cutebot | 90 to 120 minutes |

To build a new activity, copy the Cutebot Explorer for vibe-chat guides as a template. Add a row here.

#### 5.2 Questions

* Put the class chart on the main screen, in amounts (press P), so every team's spending is shown side by side (press Esc and click Show class chart if it is showing one key). Poll the class: "Which team has used the most tokens so far? What did they do differently?"
* **Listen for:** more rounds, longer messages, screenshots and files, or a more capable model.

### 6. Summary of Learning Objectives

**Direct students to:** [STUDENT: 6. Summary of Learning Objectives]

[TO CONFIRM] Draft objectives. Approve before use. Each activity guide lists its own objectives too.

| Learning objective | Practiced in | What to look for |
| :---- | :---- | :---- |
| Describe a goal clearly enough for an AI to write code for it | 4.2, activity | The prompt states the goal and what should happen |
| Use the four-step loop: Prompt, Paste, Run, Observe | 4, activity | The team completes more than one full round |
| Give an error back to the AI instead of guessing a fix | 4.3, activity | The team pastes the exact error or a screenshot |
| Describe results in terms of what happened and what was expected | 4.4, activity | Feedback uses "The code did... I wanted..." or the activity's version |
| Explain what tokens are and what uses them | 3 | The student can read the spend bar and name tokens in and out |
| Optional: Explain what a memory file keeps and what is lost | Appendix A | The student can say what the AI forgot after a reset |

### Appendix A: Optional: Saved chats and memory

**Direct students to:** [STUDENT: Appendix A: Optional: Saved chats and memory]

**Problem to solve:** This appendix is optional. No activity needs it. Use it if a team finishes early, or if you want to show how AI memory works. It also holds the optional skill tools.

#### A.1 Concept: How the AI remembers

Two teaching buttons show how memory works. Save chat saves the conversation as a markdown file. Save memory has the model summarize the conversation into a markdown memory file that a team can load into a new conversation.

#### A.2 Extension: Save and reload a memory

1. Click Save chat. The conversation is saved in the save folder as conversation-(date and time).md. The chat says where it went.
2. Click Save memory. The button says "Saving memory…" while the AI summarizes the conversation. The memory file, memory-(date and time).md, goes in the save folder, and the summary appears in the chat. The summary costs a few tokens, which count toward spending.
3. Click Reset conversation. The chat starts over, but the session's spending totals keep counting.
4. Click Load memory. The file picker opens in the save folder. Choose the memory file. A Memory label with the file name appears above the chat.
5. Ask the AI about your earlier work.

**Teacher Note: Before you use this appendix**

Test it on a team laptop with a low-limit key: save the chat, then save and load a memory. If no save folder was chosen, Save chat and Save memory open a save dialog in Chrome and Edge (Save memory asks before it sends anything, so cancelling costs nothing), or download to the Downloads folder in other browsers. [TO CONFIRM] Saving has been checked only in a simulated browser, not in real Chrome, Edge, Safari or Firefox.

#### A.3 Questions

* "What did the AI remember after you loaded the memory file? What did it forget?"
* **Listen for:** the AI knows only what is in the summary.

**Teacher Note: The Settings skill file**

Settings in vibe-chat holds an optional skill file: a markdown file of instructions the AI follows in every reply. It is added to the system prompt, so it costs tokens with every message. It stays loaded after Reset and after reloading the page, until the team clicks Remove skill. No activity uses it, and teams do not need it. Settings also has Extra instructions (up to 4,000 characters), which work the same way. Show the exact system prompt, in Settings, displays everything that is sent.

**Teacher Note: Claude Code and the token-usage-tracker skill (optional, technical)**

If you plan to use Claude Code, start it once with the workshop key. [TO CONFIRM] The steps are not written. How to fix: write them here.

The token-usage-tracker skill makes Claude end every reply in Claude Code with a line in this form, where each x, a, and b stands for a number:

    Last inference used ~xxx tokens (~aaa in / ~bbb out). Entire conversation used ~yyy tokens (~$z.zzzz on <model>, estimated).

The numbers are estimates at roughly four characters per token, not billing. The skill is not used inside vibe-chat, because the app reads exact counts from OpenRouter.

* [TO CONFIRM] Installing it. My notes say students get the skill through Google Drive. I did not find the steps. How to fix: write down where the skill folder goes for Claude Code.
* [TO CONFIRM] Price file. The copy I read takes prices from a file named token-prices.json beside it, and leaves out the dollar figure if the model is not listed. A copy attached in an earlier chat told the model to look prices up online, which a plain chat cannot do. How to fix: use the copy with token-prices.json, and check that its model names match what OpenRouter shows in /model.
* [TO CONFIRM] Other tools. My notes list a token-gym-audit skill that reads Claude Code, Codex, and Cursor logs into a Token Report Card, and OpenRouter's Claude Code guide appears to show a cost display in the status line. I found neither in this project. How to fix: add the first skill's files here, and check OpenRouter's Claude Code guide for the second.

#### A.4 Key Terms

* **Memory file:** A short summary of a conversation that you can load into a new conversation.

### Appendix B: Trademarks

*(Same text in both guides. Check each [VERIFY] line before publishing. Each activity guide has its own trademarks appendix.)*

* Anthropic, Claude, and Claude Code are trademarks of Anthropic, PBC. [VERIFY]
* OpenRouter is a trademark of OpenRouter, Inc. [VERIFY]
* Microsoft, Windows, Edge, and PowerShell are trademarks of the Microsoft group of companies. [VERIFY]
* GitHub and npm are trademarks of GitHub, Inc. [VERIFY]
* Apple and Mac are trademarks of Apple Inc., registered in the U.S. and other countries. [VERIFY]
* Google, Chrome, and Google Drive are trademarks of Google LLC. [VERIFY]
* Codex is a trademark of OpenAI. [VERIFY]
* Cursor is a trademark of Anysphere, Inc. [VERIFY]
* Python is a trademark of the Python Software Foundation. [VERIFY]
* All other trademarks are the property of their respective owners.
