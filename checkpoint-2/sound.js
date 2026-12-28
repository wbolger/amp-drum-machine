// READY-MADE FILE: you do not need to change anything here.
// It loads the drum sounds and gives you one function to use:
//
//   playSound("kick")        plays sounds/kick.wav right now
//   playSound("kick", when)  plays it at a time on the audio clock

const startButton = document.querySelector("#start");
const statusText = document.querySelector("#status");
const silence = document.querySelector("#silence");

// The browser's sound engine. It is created when Start is tapped.
let audio;

// Loaded sounds go in here, for example sounds["kick"].
const sounds = {};


// ---------- Load the sounds ----------

async function loadSound(name) {
  const file = await fetch("sounds/" + name + ".wav");
  if (!file.ok) throw new Error("Missing file: sounds/" + name + ".wav");
  const data = await file.arrayBuffer();
  sounds[name] = await audio.decodeAudioData(data);
}

async function loadAllSounds() {
  try {
    for (const pad of document.querySelectorAll(".pad")) {
      await loadSound(pad.dataset.sound);
    }
    // If this does not say "Sound on", the phone is blocking the sound.
    statusText.textContent = audio.state === "running" ? "Sound on" : "Sound blocked";

    // Tell the other files that the sounds are ready.
    document.dispatchEvent(new Event("sound-ready"));
  } catch (error) {
    statusText.textContent = "Sounds did not load";
    console.error(error);
  }
}


// ---------- Switch the sound on ----------

// Phones only allow sound after a real tap, so the app opens with a start button.
function start() {
  // On newer iPhones, play even when the phone is set to silent.
  if (navigator.audioSession) {
    navigator.audioSession.type = "playback";
  }

  audio = new AudioContext();
  wakeUpAudio();
  startButton.remove();
  statusText.textContent = "Loading sounds...";
  loadAllSounds();
}

// Phones pause the sound after a call or a switch to another app.
function wakeUpAudio() {
  if (!audio) return; // Start has not been tapped yet

  if (audio.state !== "running") {
    audio.resume().catch(console.warn);
  }
  if (silence.paused) {
    silence.play().catch(console.warn);
  }
}

startButton.addEventListener("click", start);

// Every finished tap is a chance to switch paused sound back on.
document.addEventListener("click", wakeUpAudio);
document.addEventListener("touchend", wakeUpAudio);

// Stop the silent track when the app is not on screen.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) silence.pause();
});


// ---------- Play a sound ----------

function playSound(name, when = 0) {
  if (!sounds[name]) return; // not loaded yet

  const player = audio.createBufferSource();
  player.buffer = sounds[name];
  player.connect(audio.destination);
  player.start(when);
  return player;
}
