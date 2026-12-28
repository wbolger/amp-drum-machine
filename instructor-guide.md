# Drum machine course: instructor guide

In four 2-hour sessions, students aged 15 to 20 with no coding experience build a drum machine that runs on their own phone. Version 1 (playable pads) is finished in session 2. Version 2 (record, replay and save) is finished in session 4.

Each session has its own tab in the student workbook, which holds every step and all the code. This guide covers what to say, when to move on and what tends to go wrong.

## What students write and what they are given

Eight hours is not enough for a beginner to write everything, so the fiddly parts are ready-made. Tell students this openly: professional developers also build on code that others wrote.

| Students write | Ready-made |
| --- | --- |
| `index.html`: the page and 16 pads | `sound.js`: loads and plays sounds, handles iPhone sound rules |
| `style.css`: the grid, colors and glow | `extras.css`: phone screen edges, buttons, pop-up boxes |
| `app.js`: taps, keys and lights | `saved.js` and `saved-tracks.html`: name box and track drop-down |
| `tracks.js`: record, play, save and load | `sounds`, `icon.png`, `manifest.json` |

## Before the course

- [ ] Work through all four sessions yourself on one of the class MacBooks
- [ ] Install [Visual Studio Code](https://code.visualstudio.com) and Google Chrome on every MacBook
- [ ] In Visual Studio Code, install the **Live Server** extension by Ritwick Dey
- [ ] Make Chrome the default browser, so the workbook’s Console steps match
- [ ] Copy `drum-machine-starter` to every MacBook, and keep the four checkpoint folders on a USB stick or shared drive
- [ ] Test the finished app on one iPhone and one Android phone
- [ ] Check that the class Wi-Fi allows `app.netlify.com` and `netlify.app`
- [ ] Decide how students will publish (see “Getting the app on phones”) and check your program’s rules on accounts for under-18s
- [ ] Bring headphones or earbuds: 16 pads per student gets loud

## How to use the checkpoints

Each checkpoint folder is a working copy of the app at the end of that session. A student who is stuck or was absent copies the latest checkpoint and carries on from there. Offer it early, because catching up matters more than finishing yesterday’s typing.

## Session 1: Build the pads

**Goal:** a styled 4x4 grid on screen, with no sound yet. **Checkpoint:** `checkpoint-1`.

| Minutes | Activity |
| --- | --- |
| 0–15 | Welcome. Pass around the finished app and let everyone play it. |
| 15–25 | Step 1: open the project and start Live Server together. |
| 25–55 | Steps 2–4: title and 16 pads in HTML. |
| 55–65 | Break |
| 65–105 | Steps 5–9: colors, grid and pads in CSS. |
| 105–115 | Students change the colors to make their own theme. |
| 115–120 | Exit question: what does HTML do, and what does CSS do? |

**Teach this:** HTML is the structure and CSS is the appearance. Turn off one line of CSS live and let the class see what breaks.

**Watch for:** a missing closing tag, quote mark or `}`. Everything after it usually looks wrong, so check just above where the trouble starts.

## Session 2: Make it play

**Goal:** version 1 on every student’s phone. **Checkpoint:** `checkpoint-2`.

| Minutes | Activity |
| --- | --- |
| 0–10 | Recap, and check that everyone has a working grid. |
| 10–25 | Steps 1–2: connect the sound and play a drum from the Console. |
| 25–55 | Steps 3–5: variables and functions. |
| 55–65 | Break |
| 65–85 | Steps 6–7: loops and events. The pads come alive. |
| 85–115 | Step 8: publish, open on phones, add to the home screen. |
| 115–120 | Exit question: what is a function? |

**Teach this:** a function is a named job. Act it out: one student is `hitPad` and calls on two others, `playSound` and `lightUp`.

**Watch for:** capital letters. `lightup` and `lightUp` are different names to the computer. Protect the last 30 minutes, because leaving with a working phone app is the biggest motivator in the course.

## Session 3: Record and replay

**Goal:** record a beat and play it back in time. **Checkpoint:** `checkpoint-3`.

| Minutes | Activity |
| --- | --- |
| 0–15 | The paper exercise: write a clapped beat as a list of sounds and times. |
| 15–35 | Steps 1–2: the buttons and `mode`. |
| 35–60 | Steps 3–4: record, then look at the list in the Console. |
| 60–70 | Break |
| 70–100 | Step 5: play it back. |
| 100–115 | Step 6: find and fix the overlapping-beats bug. |
| 115–120 | Exit question: how does the app remember a beat? |

**Teach this:** the app stores a list of events, not audio. Keep returning to the paper list. When `currentTrack.notes` appears in the Console, it is the same list.

**Watch for:** this is the most typing and the hardest thinking. If half the class isn’t recording by minute 60, hand out `checkpoint-3` after the break and spend the time reading `startPlaying` together. Step 6 is a planned bug, so let students discover it.

## Session 4: Save it and show it

**Goal:** version 2 finished, personalized and demonstrated. **Checkpoint:** `checkpoint-4`.

| Minutes | Activity |
| --- | --- |
| 0–25 | Steps 1–2: store and load text, add the new buttons. |
| 25–40 | Steps 3–4: connect the ready-made file and look inside storage. |
| 40–60 | Step 5: make it yours. |
| 60–70 | Break |
| 70–80 | Step 6: update the phone app. |
| 80–115 | Demos, about two minutes each. |
| 115–120 | Wrap up: copy project folders to keep. |

**Teach this:** `localStorage` holds only text, so a list must be turned into text and back.

**Watch for:** skipping `storeTracks([])` in step 1, which leaves test data that breaks the page. The fix is in the troubleshooting table. Two-minute demos fit about 15 students. With more, run demos in two groups.

## Judging the demos

| Skill | Getting there | Got it |
| --- | --- | --- |
| The app works | Some pads or features fail | Plays, records, replays and saves |
| Understanding | Can say what the app does | Can explain one piece of code in their own words |
| Making it theirs | Uses the default look | Changed at least two things on purpose |
| Solving problems | Waits for help | Can describe a bug they found and fixed |

## Getting the app on phones

The workbook uses Netlify Drop, where students drag in their folder and get a web address. Choose one of these before session 2:

| Option | Good for | The catch |
| --- | --- | --- |
| Each student signs in to Netlify | Students who should own and keep their app | Needs an email address and an account each |
| You publish every app from one account | Under-18s, or no student accounts | You must keep the sites running or hand them over |
| Same Wi-Fi, no account | A backup if publishing fails | Works only in the room, while the MacBook is on |

**Don’t publish without signing in.** [Netlify protects unclaimed sites with a temporary password](https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/), and they are [reported to be deleted within an hour](https://vercel.com/kb/guide/vercel-drop-vs-netlify-drop.md). Some accounts also start sites as private, so open one student’s address on a phone that isn’t signed in.

**The same-Wi-Fi backup:** start Live Server, then find the MacBook’s IP address under **System Settings > Wi-Fi > Details**. On the phone, open `http://` followed by that address and `:5500`, for example `http://192.168.1.20:5500`. Some school networks block phones from reaching laptops, so test it first.

## Troubleshooting

Start with the Console: **Command + Option + J** in Chrome. The first red line usually names the file and line.

| What you see | Likely cause | Fix |
| --- | --- | --- |
| Pads look like plain gray buttons | `style.css` not saved, or a missing `}` | Save all files and check the last rule typed |
| “Sounds did not load” | The page was opened by double-clicking | Open it with Live Server |
| “Sounds did not load” with a “Missing file” error | A `data-sound` name doesn’t match its file | Copy the name from the `sounds` folder |
| “Sound on”, but an iPhone is silent | Silent mode or volume | Turn up the volume, turn off silent mode, reload |
| “Sound blocked” | The browser refused sound | Reload and tap the start screen again |
| Start screen does nothing | An error in `sound.js` or a missing `silence` line | Compare `index.html` with `checkpoint-2` |
| “is not defined” | A typo, a missing function or scripts in the wrong order | Order: `sound.js`, `tracks.js`, `saved.js`, `app.js` |
| Record stays faded | The start screen wasn’t tapped, or `sound-ready` is misspelled | Check the last line of step 2 in session 3 |
| Playback is silent and lights don’t flash | Normal quotes used instead of backticks | Retype that line using the key above Tab |
| Page breaks after testing storage | Test data left behind | In the Console, run `localStorage.removeItem("amp-tracks")` and reload |

## Optional demo: turn it into a native app

Use this if time allows in session 4, or for students who ask how App Store apps are made. Capacitor packages the same files inside a real iPhone and Android app.

Run through it before class. The MacBook needs [Node.js 24 or later, Xcode 27 or later and Android Studio](https://capacitorjs.com/docs/getting-started/environment-setup), which are large downloads. The setup commands below were tested, but building and running on a phone were not.

1. Make a new folder and copy `checkpoint-4` into it. Rename the copy `www`.
2. In Terminal, go to the new folder and run:

```bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npx cap init "AMP Drum Machine" com.example.ampdrums --web-dir www
npx cap add ios
npx cap add android
```

3. Run `npx cap open ios` to open Xcode, or `npx cap open android` to open Android Studio. Connect a phone and press Run.

With a free Apple account, [the iPhone app stops working after 7 days](https://developer.apple.com/support/compare-memberships). That is why students take home the web version.

## Sources

Checked December 28, 2026.

- [Netlify Drop quickstart](https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/)
- [Vercel’s comparison of Vercel Drop and Netlify Drop](https://vercel.com/kb/guide/vercel-drop-vs-netlify-drop.md), written by a Netlify competitor
- [Live Server: common questions](https://raw.githubusercontent.com/ritwickdey/vscode-live-server/master/docs/faqs.md)
- [MacRumors: adding a web app to the iPhone home screen](https://www.macrumors.com/how-to/save-safari-bookmark-web-app-iphone-home-screen/)
- [Capacitor: environment setup](https://capacitorjs.com/docs/getting-started/environment-setup)
- [Apple: choosing a membership](https://developer.apple.com/support/compare-memberships)
