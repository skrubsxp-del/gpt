const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const playlistEl = document.getElementById("playlist");
const nowPlayingEl = document.getElementById("now-playing");
const audio = document.getElementById("audio");
const playButton = document.getElementById("play-btn");
const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");
const shuffleButton = document.getElementById("shuffle-btn");

let tracks = [];
let currentIndex = 0;
let isPlaying = false;

function shuffleArray(items) {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
}

function buildTrackList(fileList) {
  const incoming = Array.from(fileList)
    .filter((file) => file.type.startsWith("audio/"))
    .map((file) => ({
      name: file.name,
      file,
      url: URL.createObjectURL(file),
    }));

  if (incoming.length === 0) {
    return;
  }

  tracks = [...tracks, ...incoming];
  shuffleArray(tracks);
  currentIndex = 0;
  renderPlaylist();
  loadTrack(currentIndex);
}

function loadTrack(index) {
  if (!tracks[index]) {
    nowPlayingEl.textContent = "Drop some audio to start.";
    audio.removeAttribute("src");
    audio.load();
    return;
  }

  const track = tracks[index];
  audio.src = track.url;
  nowPlayingEl.textContent = track.name;
  highlightTrack(index);
  if (isPlaying) {
    audio.play();
  }
}

function renderPlaylist() {
  playlistEl.innerHTML = "";
  tracks.forEach((track, index) => {
    const li = document.createElement("li");
    li.textContent = track.name;
    if (index === currentIndex) {
      li.classList.add("active");
    }
    playlistEl.appendChild(li);
  });
}

function highlightTrack(index) {
  Array.from(playlistEl.children).forEach((li, liIndex) => {
    li.classList.toggle("active", liIndex === index);
  });
}

function togglePlayback() {
  if (!audio.src) {
    loadTrack(currentIndex);
  }

  if (isPlaying) {
    audio.pause();
  } else {
    audio.play();
  }
}

function updatePlayButton() {
  playButton.textContent = isPlaying ? "⏸" : "▶";
}

function nextTrack() {
  if (tracks.length === 0) {
    return;
  }
  currentIndex = (currentIndex + 1) % tracks.length;
  loadTrack(currentIndex);
}

function prevTrack() {
  if (tracks.length === 0) {
    return;
  }
  currentIndex = (currentIndex - 1 + tracks.length) % tracks.length;
  loadTrack(currentIndex);
}

function reshuffle() {
  if (tracks.length === 0) {
    return;
  }
  shuffleArray(tracks);
  currentIndex = 0;
  renderPlaylist();
  loadTrack(currentIndex);
}

fileInput.addEventListener("change", (event) => {
  buildTrackList(event.target.files);
  event.target.value = "";
});

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("dragover");
  });
});

dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  if (event.dataTransfer?.files?.length) {
    buildTrackList(event.dataTransfer.files);
  }
});

audio.addEventListener("ended", () => {
  nextTrack();
});

audio.addEventListener("play", () => {
  isPlaying = true;
  updatePlayButton();
});

audio.addEventListener("pause", () => {
  isPlaying = false;
  updatePlayButton();
});

playButton.addEventListener("click", togglePlayback);
nextButton.addEventListener("click", nextTrack);
prevButton.addEventListener("click", prevTrack);
shuffleButton.addEventListener("click", reshuffle);
