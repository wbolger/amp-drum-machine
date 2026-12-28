# Session 1: Build the pads

By the end of today you will have a 4x4 grid of glowing drum pads on your screen, built by you. It won’t make a sound until session 2.

## How to use this workbook

Type the code yourself instead of pasting it. Typing is slower, but it is how the patterns stick. Paste only where a step says to.

After every step, save with **Command + S** and look at the browser. If something breaks, the cause is almost always in the last thing you typed.

## The three languages

| Language | Its job | In our app |
| --- | --- | --- |
| HTML | What is on the page | The title and 16 pads |
| CSS | How it looks | The grid, colors and glow |
| JavaScript | What it does | Playing and recording drums |

## Step 1: Open the project

1. Copy the `drum-machine-starter` folder to your Desktop and rename the copy `drum-machine`.
2. Open Visual Studio Code. Choose **File > Open Folder** and pick `drum-machine`.
3. Click `index.html` in the list on the left.
4. Right-click in the code and choose **Open with Live Server**. Your browser opens an empty page.

The files `sound.js`, `saved.js`, `extras.css` and `saved-tracks.html` are ready-made. Leave them alone for now.

## Step 2: Add a title

In `index.html`, replace the line `<!-- Your code goes here -->` with this:

```html
  <header>
    <h1>AMP Drum Machine</h1>
    <p id="status" role="status">Sound is off</p>
  </header>
```

**Check:** the title appears in the browser when you save.

**What it means:** most HTML comes in pairs. `<h1>` opens a heading and `</h1>` closes it. The `id` is a name we can use later to find that one line.

## Step 3: Add your first row of pads

Under `</header>`, leave a blank line and type:

```html
  <main class="grid">
    <button class="pad" data-sound="crash">Crash</button>
    <button class="pad" data-sound="ride">Ride</button>
    <button class="pad" data-sound="cowbell">Cowbell</button>
    <button class="pad" data-sound="tambourine">Tambourine</button>
  </main>
```

**Check:** four plain buttons appear.

**What it means:** a `class` is a name that many things can share. `data-sound` is our own label. It must match a file name in the `sounds` folder exactly, without the `.wav`.

## Step 4: Add the other 12 pads

Copy your row three times, above `</main>`, and change the names. Use this map:

| Row | Pad 1 | Pad 2 | Pad 3 | Pad 4 |
| --- | --- | --- | --- | --- |
| 2 | `high-tom` | `mid-tom` | `low-tom` | `shaker` |
| 3 | `clap` | `rimshot` | `high-conga` | `low-conga` |
| 4 | `kick` | `snare` | `closed-hat` | `open-hat` |

The map shows the `data-sound` names. The words people see can have capitals and spaces:

```html
    <button class="pad" data-sound="high-tom">High Tom</button>
```

**Check:** count 16 buttons.

## Step 5: Set your colors

Open `style.css`. Delete the comment and type:

```css
:root {
  --background: #05070f;
  --glow: #00e5ff;
  --pad-navy: #14224a;
  --pad-teal: #0b4552;
}

body {
  margin: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: var(--background);
  color: var(--glow);
  font-family: "Helvetica Neue", Roboto, Arial, sans-serif;
}
```

**Check:** the page turns nearly black and the title turns bright blue.

**What it means:** each color has a name, such as `--glow`. Change it once at the top and it changes everywhere.

## Step 6: Tidy the header

Add this below:

```css
header {
  width: 100%;
  max-width: 560px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: 12px;
}

h1 {
  margin: 0;
  font-size: clamp(16px, 5.4vw, 22px);
}

#status {
  margin: 0;
  font-size: 14px;
}
```

**Check:** the title is on the left and “Sound is off” is on the right.

**What it means:** a plain name such as `h1` styles a tag, `#status` styles the one thing with that id, and a dot, as in `.pad`, styles everything with that class.

## Step 7: Make the 4x4 grid

```css
.grid {
  width: 100%;
  max-width: 560px;
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 8px;
}
```

**Check:** the buttons snap into a tall 4x4 grid that fills the page.

**What it means:** `1fr` is one equal share of the space. Four columns of `1fr` are always the same width on any screen.

## Step 8: Style the pads

```css
.pad {
  display: flex;
  align-items: flex-start;
  padding: 5px;
  border: 2px solid #1592a6;
  border-radius: 3px;
  background: var(--pad-navy);
  box-shadow: inset 0 0 16px rgb(0 229 255 / 25%);
  color: var(--glow);
  font: inherit;
  font-size: clamp(10px, 3.1vw, 17px);
  font-weight: bold;
  text-align: left;
}
```

**Check:** glowing navy pads with their names in the top-left corner.

## Step 9: Make a checkerboard

```css
.pad:nth-child(8n + 2),
.pad:nth-child(8n + 4),
.pad:nth-child(8n + 5),
.pad:nth-child(8n + 7) {
  background: var(--pad-teal);
}
```

**Check:** every other pad is teal. The pattern repeats every 8 pads, which is two rows.

## Finished early?

- Change the four colors at the top to make your own theme.
- Try `border-radius: 20px` on the pads.
- Make the browser window narrow and see what the grid does.

## Before you leave

- [ ] I have 16 pads in a 4x4 grid
- [ ] All my files are saved
- [ ] I can say what HTML does and what CSS does

# Session 2: Make it play

By the end of today your pads will play real drum sounds, and the app will be on your phone. That is version 1, finished.

## Step 1: Connect the sound

Open your project with Live Server, as you did last time. In `index.html`, find `</main>`. Between it and `</body>`, type:

```html
  <button id="start">Tap to start</button>

  <audio id="silence" src="sounds/silence.wav" loop></audio>

  <script src="sound.js"></script>
  <script src="app.js"></script>
```

**Check:** a “Tap to start” screen covers the pads. Click it, and the top-right corner says “Sound on”. The pads are still silent.

**What it means:** a `<script>` line loads a JavaScript file. `sound.js` is ready-made: it loads the drums and gives you one command, `playSound`. Phones only allow sound after a real tap, which is why there is a start screen.

## Step 2: Play a drum by typing

In the browser, press **Command + Option + J** in Chrome to open the Console. Type this and press Return:

```js
playSound("kick")
```

**Check:** you hear a kick drum. Try `"snare"` and `"open-hat"`.

**What it means:** `playSound` is a **function**, a named job the computer can do. The word in quotes tells it which sound to play. Red text in the Console is an error message, and it usually names the file and line with the problem.

## Step 3: Find the pads and the keys

Open `app.js`, delete the comment and type:

```js
const pads = document.querySelectorAll(".pad");

// MacBook keys, in the same 4x4 layout as the pads.
const keys = "1234qwerasdfzxcv";
```

**Check:** save, then type `pads.length` in the Console. It answers 16.

**What it means:** `const` gives a name to something so we can use it later. That is a **variable**. Lines that start with `//` are notes for people.

## Step 4: Light up a pad

Add this to `app.js`:

```js
function lightUp(pad) {
  pad.classList.add("hit");
  setTimeout(() => pad.classList.remove("hit"), 120);
}
```

Then add this to the end of `style.css`:

```css
.pad.hit {
  background: var(--glow);
  box-shadow: 0 0 22px var(--glow);
  color: var(--background);
}
```

**Check:** type `lightUp(pads[0])` in the Console. The first pad flashes. Computers count from 0, so `pads[0]` is the first pad and `pads[15]` is the last.

**What it means:** we add the class `hit`, wait 120 milliseconds, then take it away.

## Step 5: Hit a pad

Add this to `app.js`:

```js
function hitPad(pad) {
  playSound(pad.dataset.sound);
  lightUp(pad);
}
```

**Check:** click the start screen, then type `hitPad(pads[12])` in the Console. The kick plays and flashes.

**What it means:** `pad.dataset.sound` reads the `data-sound` label you typed in session 1.

## Step 6: Listen for taps

```js
for (const pad of pads) {
  // "pointerdown" fires the moment a finger or mouse presses.
  pad.addEventListener("pointerdown", () => hitPad(pad));

  // Enter, Space and screen readers send a click with detail 0.
  pad.addEventListener("click", (event) => {
    if (event.detail === 0) hitPad(pad);
  });

  // Stop the long-press menu from popping up.
  pad.addEventListener("contextmenu", (event) => event.preventDefault());
}
```

**Check:** click any pad. It plays!

**What it means:** `for` is a **loop**. It repeats the same steps for all 16 pads, so you write them once. An **event** is something that happens, such as a tap, and a listener says what to do about it.

## Step 7: Play with the keyboard

```js
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.metaKey || event.ctrlKey) return;

  const position = keys.indexOf(event.key.toLowerCase());
  if (position !== -1) hitPad(pads[position]);
});
```

**Check:** click the page once, then press Z for kick, X for snare and C for closed hat.

**What it means:** `indexOf` finds where a letter sits in `keys`. If it is not there, the answer is -1 and nothing plays.

## Step 8: Put it on your phone

1. In the MacBook’s browser, open [Netlify Drop](https://app.netlify.com/drop) and sign in the way your instructor shows you.
2. Drag your whole `drum-machine` folder onto the page.
3. Netlify gives you a web address ending in `netlify.app`. Write it down.
4. Open that address on your phone, tap **Tap to start** and play.

**Add it to your home screen:**

- **iPhone:** in Safari, open the Share menu and choose **Add to Home Screen**. Leave **Open as Web App** on.
- **Android:** in Chrome, open the three-dot menu and choose **Add to Home screen** or **Install app**.

Anyone with your address can open the app, so don’t put your full name, phone number or other private details in it.

## Finished early?

- Swap a sound: put your own short `.wav` file in the `sounds` folder and use its name in `data-sound`.
- Change `120` in `lightUp` to `500`. What changes?
- Open `sound.js` and find the function `playSound`. Which line starts the sound?

## Before you leave

- [ ] All 16 pads play the right sound
- [ ] My app is on my phone
- [ ] I wrote down my web address
- [ ] I can say what a function, a loop and an event are

# Session 3: Record and replay

By the end of today your app will remember a beat and play it back with the same timing. This is the hardest session, so test after every step.

## The big idea

Your app won’t record sound. It will write a list: which pad you hit, and when. To replay the beat, it reads the list back.

Try it on paper first. Clap a short beat with a partner and write it as a list, with the time in seconds counted from the first hit:

| Sound | Time |
| --- | --- |
| kick | 0 |
| snare | 0.5 |
| kick | 1 |

## Step 1: Add the buttons

In `index.html`, between `</header>` and `<main class="grid">`, type:

```html
  <div class="controls">
    <button id="record" disabled>Record</button>
    <button id="play" disabled>Play</button>
  </div>
```

Near the bottom, add one line between the two scripts you already have:

```html
  <script src="tracks.js"></script>
```

The order should now be `sound.js`, `tracks.js`, `app.js`.

**Check:** two faded buttons appear above the pads.

## Step 2: Set up the buttons

Open `tracks.js`, delete the comment and type:

```js
const recordButton = document.querySelector("#record");
const playButton = document.querySelector("#play");

let mode = "stopped"; // or "recording" or "playing"
let currentTrack;     // the track that the Play button plays

function updateButtons() {
  recordButton.disabled = false;
  playButton.disabled = !currentTrack || mode === "recording";

  recordButton.textContent = mode === "recording" ? "Stop" : "Record";
  playButton.textContent = mode === "playing" ? "Stop" : "Play";

  recordButton.classList.toggle("active", mode === "recording");
  playButton.classList.toggle("active", mode === "playing");
}

// sound.js sends "sound-ready" when every sound has loaded.
document.addEventListener("sound-ready", updateButtons);
```

**Check:** click the start screen. Record becomes bright, and Play stays faded because there is nothing to play yet.

**What it means:** `let` is like `const`, but its value can change. `mode` is always one of three words, and the buttons follow it. The `? :` is a short way to write “if this, use the first one, otherwise use the second”.

## Step 3: Record

Add this to `tracks.js`:

```js
let recordedNotes = [];
let firstNoteTime = 0;

function startRecording() {
  recordedNotes = [];
  mode = "recording";
  statusText.textContent = "Recording";
  updateButtons();
}

// app.js calls this every time a pad is hit.
function recordHit(sound) {
  if (mode !== "recording") return;

  // The clock starts at the first hit, so there is no silence at the start.
  if (recordedNotes.length === 0) {
    firstNoteTime = audio.currentTime;
  }
  recordedNotes.push({ sound: sound, time: audio.currentTime - firstNoteTime });
}
```

**What it means:** `[]` is an empty **array**, which is a list. `push` adds one item to the end. Each item is an **object**, written in `{ }`, that keeps two facts together: the sound and its time.

Now finish the recording and connect the button:

```js
function stopRecording() {
  mode = "stopped";
  if (recordedNotes.length > 0) {
    currentTrack = { name: "", notes: recordedNotes };
    statusText.textContent = "Not saved yet";
  } else {
    statusText.textContent = "Nothing recorded";
  }
  updateButtons();
}

recordButton.addEventListener("click", () => {
  if (mode === "recording") stopRecording();
  else startRecording();
});
```

## Step 4: Tell the pads to report in

In `app.js`, add one line to `hitPad`, so it looks like this:

```js
function hitPad(pad) {
  playSound(pad.dataset.sound);
  recordHit(pad.dataset.sound);
  lightUp(pad);
}
```

**Check:** record four hits and press Stop. In the Console, type `currentTrack.notes`. Click the small triangle to open the list. There is your beat, written down.

Don’t press Play yet. That is next.

## Step 5: Play it back

Add this to `tracks.js`:

```js
let players = []; // the sounds that are lined up to play
let timers = [];  // the pad lights that are lined up to flash

function startPlaying() {
  stopPlaying();
  mode = "playing";
  statusText.textContent = "Playing";

  const startTime = audio.currentTime + 0.1; // a moment to get ready
  let endTime = 0;

  for (const note of currentTrack.notes) {
    const player = playSound(note.sound, startTime + note.time);
    if (!player) continue; // this sound no longer exists
    players.push(player);

    const pad = document.querySelector(`[data-sound="${note.sound}"]`);
    timers.push(setTimeout(() => lightUp(pad), (note.time + 0.1) * 1000));

    endTime = Math.max(endTime, note.time + player.buffer.duration);
  }

  timers.push(setTimeout(stopPlaying, (endTime + 0.1) * 1000));
  updateButtons();
}
```

The marks around `[data-sound=...]` are **backticks**, on the key above Tab. They are not normal quotes.

Then add the way to stop, and connect the button:

```js
function stopPlaying() {
  if (mode !== "playing") return;

  for (const player of players) player.stop();
  for (const timer of timers) clearTimeout(timer);
  players = [];
  timers = [];

  mode = "stopped";
  statusText.textContent = "Sound on";
  updateButtons();
}

playButton.addEventListener("click", () => {
  if (mode === "playing") stopPlaying();
  else startPlaying();
});
```

**Check:** record a beat, press Stop, press Play. The pads light up and play your beat.

**What it means:** the app doesn’t wait and play notes one at a time. It lines them all up on the audio clock at once, which keeps the timing tight.

## Step 6: Fix a bug

Press Play, then press Record while the beat is still playing. The old beat keeps going over your new one.

Fix it by adding `stopPlaying();` as the first line inside `startRecording`:

```js
function startRecording() {
  stopPlaying();
  recordedNotes = [];
```

**Check:** pressing Record now silences the old beat.

## Finished early?

- Make a double-speed button. Hint: in `startPlaying`, what happens if you use `note.time / 2` everywhere you see `note.time`?
- Make the beat repeat until you press Stop. Hint: the last timer calls `stopPlaying`. What could it call instead?

## Before you leave

- [ ] I can record a beat and play it back
- [ ] All my files are saved
- [ ] I can explain how the app remembers a beat

# Session 4: Save it and show it

By the end of today your app will save tracks by name, look the way you want, and be ready to show people. That is version 2, finished.

## Step 1: Teach the app to save

Right now a beat disappears when you close the page. Browsers have a small notebook called `localStorage` that keeps text after the page closes.

Add this to the end of `tracks.js`:

```js
function storeTracks(tracks) {
  try {
    localStorage.setItem("amp-tracks", JSON.stringify(tracks));
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

function loadTracks() {
  try {
    return JSON.parse(localStorage.getItem("amp-tracks")) || [];
  } catch (error) {
    console.error(error);
    return [];
  }
}
```

**Check:** in the Console, type these one at a time:

```js
storeTracks(["hello"])
loadTracks()
storeTracks([])
```

The first answers `true`. The second gives back your list. The third empties the notebook again, so don’t skip it.

**What it means:** the notebook only holds text. `JSON.stringify` turns a list into text, and `JSON.parse` turns it back. `try` and `catch` mean “try this, and if it fails, do that instead of crashing”.

## Step 2: Add the Save and Tracks buttons

In `index.html`, add two buttons under the Play button:

```html
    <button id="save" disabled>Save</button>
    <button id="open-tracks" disabled>Tracks</button>
```

Open `saved-tracks.html`, copy everything in it, and paste it into `index.html` just below `</main>`. These are the two pop-up boxes, ready-made.

**Check:** four buttons appear above the pads. The pop-up boxes stay hidden.

## Step 3: Connect the ready-made file

`saved.js` runs the pop-up boxes using the two functions you just wrote. Three small changes connect it.

**1.** In `index.html`, add this line between `tracks.js` and `app.js`:

```html
  <script src="saved.js"></script>
```

**2.** In `tracks.js`, add this as the last line inside `updateButtons`:

```js
  updateSaveButtons(); // in saved.js
```

**3.** In `app.js`, add this below the `if (event.repeat` line, so typing a name doesn’t play drums:

```js
  if (document.querySelector("dialog[open]")) return; // typing a name
```

**Check:** record a beat, press Save and give it a name. Reload the page, click start and press Tracks. Your beat is still there.

## Step 4: Look inside the notebook

In Chrome, open **View > Developer > Developer Tools**, choose the **Application** tab, then **Local storage** on the left. Click your page’s address to see your beat stored as text.

## Step 5: Make it yours

Pick at least two:

- [ ] Change the four colors at the top of `style.css`
- [ ] Rename the app: change the words inside `<title>` and `<h1>`
- [ ] Swap in one of your own sounds
- [ ] Change the pad order or the pad names
- [ ] Replace `icon.png` with your own square picture, 512 by 512 pixels, with the same name

## Step 6: Update your phone app

1. Sign in to Netlify and open your project.
2. Find **Production deploys** and drag your `drum-machine` folder onto the drop area.
3. Reload the app on your phone. Your web address stays the same.

Tracks stay on the device where you saved them. A beat saved on the MacBook won’t appear on your phone. If you clear your browser’s data, your tracks go too.

## Step 7: Show your work

You have about two minutes. Cover these four things:

1. Play a beat live.
2. Replay one that you saved.
3. Show one thing you changed to make it yours.
4. Explain one piece of code in your own words.

## What you can say you did

You built a phone-friendly web app with HTML, CSS and JavaScript. It responds to touch and keyboard, plays audio, records timed events, stores data and is live on the web. The sound engine and the save boxes were ready-made; you connected them and wrote the rest.

## Before you leave

- [ ] My finished app is on my phone
- [ ] I have a copy of my `drum-machine` folder to keep
- [ ] I wrote down my web address and my Netlify sign-in
