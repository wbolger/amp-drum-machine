// AMP Drum Machine: the pads.

const pads = document.querySelectorAll(".pad");

// MacBook keys, in the same 4x4 layout as the pads.
const keys = "1234qwerasdfzxcv";

function lightUp(pad) {
  pad.classList.add("hit");
  setTimeout(() => pad.classList.remove("hit"), 120);
}

function hitPad(pad) {
  playSound(pad.dataset.sound);
  recordHit(pad.dataset.sound);
  lightUp(pad);
}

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

document.addEventListener("keydown", (event) => {
  if (event.repeat || event.metaKey || event.ctrlKey) return;
  if (document.querySelector("dialog[open]")) return; // typing a name

  const position = keys.indexOf(event.key.toLowerCase());
  if (position !== -1) hitPad(pads[position]);
});
