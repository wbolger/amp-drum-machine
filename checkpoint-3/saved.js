// READY-MADE FILE: you do not need to change anything here.
// It runs the Save button, the name box and the drop-down of saved tracks.
// It uses the storeTracks and loadTracks functions that you write in tracks.js.

const saveButton = document.querySelector("#save");
const openTracksButton = document.querySelector("#open-tracks");
const closeTracksButton = document.querySelector("#close-tracks");
const saveDialog = document.querySelector("#save-dialog");
const saveForm = document.querySelector("#save-form");
const cancelSaveButton = document.querySelector("#cancel-save");
const nameField = document.querySelector("#track-name");
const nameError = document.querySelector("#name-error");
const tracksDialog = document.querySelector("#tracks");
const trackSelect = document.querySelector("#track-select");
const playSelectedButton = document.querySelector("#play-selected");
const renameSelectedButton = document.querySelector("#rename-selected");
const deleteSelectedButton = document.querySelector("#delete-selected");

let savedTracks = loadTracks();

// Start with the newest saved track, ready to play.
currentTrack = savedTracks[savedTracks.length - 1];

// tracks.js calls this at the end of updateButtons.
function updateSaveButtons() {
  const isSaved = savedTracks.includes(currentTrack);
  openTracksButton.disabled = mode === "recording";
  saveButton.disabled = !currentTrack || isSaved || mode === "recording";
}


// ---------- Name and save a track ----------

// Suggest the first free name: Track 1, Track 2, Track 3...
function suggestName() {
  let number = 1;
  while (savedTracks.some((track) => track.name.toLowerCase() === "track " + number)) {
    number = number + 1;
  }
  return "Track " + number;
}

// Opens the name box, for a new track or for one being renamed.
let trackToName;

function askForName(track, name) {
  trackToName = track;
  nameField.value = name;
  nameError.textContent = "";
  saveDialog.showModal();
  nameField.select(); // so typing replaces the name
}

// The name in the box. If it was left blank, use the old or suggested name.
function chosenName() {
  return nameField.value.trim() || trackToName.name || suggestName();
}

// Is another track already using this name? "My Beat" and "my beat" count as the same.
function isNameTaken(name) {
  return savedTracks.some((track) =>
    track !== trackToName && track.name.toLowerCase() === name.toLowerCase()
  );
}

function saveNamedTrack() {
  const isNew = !savedTracks.includes(trackToName);
  const oldName = trackToName.name;

  trackToName.name = chosenName();
  if (isNew) savedTracks.push(trackToName);

  if (storeTracks(savedTracks)) {
    statusText.textContent = "Saved: " + trackToName.name;
  } else {
    // Undo the change, because the browser did not keep it.
    trackToName.name = oldName;
    if (isNew) savedTracks.pop();
    statusText.textContent = "Could not save";
  }
  updateButtons();
}


// ---------- The drop-down of saved tracks ----------

function fillTrackSelect() {
  trackSelect.textContent = ""; // empty it, then add every track

  savedTracks.forEach((track, index) => {
    trackSelect.add(new Option(track.name, index));
  });

  // Show the current track, or the newest one if it is not saved.
  const position = savedTracks.indexOf(currentTrack);
  trackSelect.value = position === -1 ? savedTracks.length - 1 : position;

  const isEmpty = savedTracks.length === 0;
  if (isEmpty) trackSelect.add(new Option("No saved tracks yet"));
  trackSelect.disabled = isEmpty;
  playSelectedButton.disabled = isEmpty;
  renameSelectedButton.disabled = isEmpty;
  deleteSelectedButton.disabled = isEmpty;
  deleteSelectedButton.textContent = "Delete";
}

function selectedTrack() {
  return savedTracks[trackSelect.value];
}

function playSelected() {
  currentTrack = selectedTrack();
  tracksDialog.close();
  startPlaying();
}

// Deleting takes two taps, so nobody loses a track by accident.
function deleteSelected() {
  if (deleteSelectedButton.textContent === "Delete") {
    deleteSelectedButton.textContent = "Sure?";
    return;
  }
  const unwanted = selectedTrack();
  savedTracks = savedTracks.filter((track) => track !== unwanted);
  storeTracks(savedTracks);
  fillTrackSelect();
  updateButtons();
}


// ---------- Listen for the buttons ----------

saveButton.addEventListener("click", () => {
  stopPlaying();
  askForName(currentTrack, suggestName());
});

// "submit" fires for the Save button and for the Enter key.
saveForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stay on this page

  // Do not save two tracks with the same name. Keep the box open to try again.
  if (isNameTaken(chosenName())) {
    nameError.textContent = `"${chosenName()}" is already used. Choose a different name.`;
    nameField.select();
    return;
  }

  saveDialog.close();
  saveNamedTrack();
  fillTrackSelect();
});

// Typing a new name clears the message.
nameField.addEventListener("input", () => {
  nameError.textContent = "";
});

cancelSaveButton.addEventListener("click", () => saveDialog.close());

openTracksButton.addEventListener("click", () => {
  fillTrackSelect();
  tracksDialog.showModal();
});

playSelectedButton.addEventListener("click", playSelected);
renameSelectedButton.addEventListener("click", () => {
  askForName(selectedTrack(), selectedTrack().name);
});
deleteSelectedButton.addEventListener("click", deleteSelected);

// Choosing another track cancels a half-finished delete.
trackSelect.addEventListener("change", () => {
  deleteSelectedButton.textContent = "Delete";
});

closeTracksButton.addEventListener("click", () => tracksDialog.close());
