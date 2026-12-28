// AMP Drum Machine: record and play tracks.

// A track is a name and a list of notes, for example:
// { name: "Track 1", notes: [ { sound: "kick", time: 0 }, { sound: "snare", time: 0.5 } ] }
// "time" is in seconds, counted from the first note.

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

  updateSaveButtons(); // in saved.js
}

// sound.js sends "sound-ready" when every sound has loaded.
document.addEventListener("sound-ready", updateButtons);


// ---------- Record ----------

let recordedNotes = [];
let firstNoteTime = 0;

function startRecording() {
  stopPlaying();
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


// ---------- Play ----------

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


// ---------- Save ----------

// localStorage keeps text in this browser, even after the page is closed.
// JSON turns our list of tracks into text and back again.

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
