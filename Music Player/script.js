// Demo playlist. Replace the src values with MP3 files you own or are
// licensed to use, placed inside the assets/audio folder.
const songs = [
  {
    title: "Midnight Drive",
    artist: "Demo Artist",
    album: "Chill Sessions",
    duration: "Demo audio",
    src: "assets/audio/midnight-drive.mp3"
  },
  {
    title: "Golden Hour",
    artist: "Demo Artist",
    album: "Soft Focus",
    duration: "Demo audio",
    src: "assets/audio/golden-hour.mp3"
  },
  {
    title: "Ocean Lights",
    artist: "Demo Artist",
    album: "Late Night",
    duration: "Demo audio",
    src: "assets/audio/ocean-lights.mp3"
  }
];

const audio = document.getElementById("audio");
const titleEl = document.getElementById("trackTitle");
const artistEl = document.getElementById("trackArtist");
const albumEl = document.getElementById("trackAlbum");
const playlistEl = document.getElementById("playlist");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");
const autoplay = document.getElementById("autoplay");
const statusEl = document.getElementById("status");

let currentIndex = 0;
let isShuffle = false;
let isRepeat = false;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderPlaylist() {
  playlistEl.innerHTML = "";
  songs.forEach((song, index) => {
    const item = document.createElement("li");
    item.className = `track${index === currentIndex ? " active" : ""}`;
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", `Play ${song.title} by ${song.artist}`);
    item.innerHTML = `
      <span class="track-index">${String(index + 1).padStart(2, "0")}</span>
      <span><span class="track-title">${song.title}</span><br>
      <span class="track-artist">${song.artist}</span></span>
      <span class="track-duration" data-duration="${index}">--:--</span>
    `;
    item.addEventListener("click", () => selectSong(index, true));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectSong(index, true);
      }
    });
    playlistEl.appendChild(item);
  });
  document.getElementById("trackCount").textContent = `${songs.length} TRACKS`;
}

function loadSong(index) {
  currentIndex = (index + songs.length) % songs.length;
  const song = songs[currentIndex];
  titleEl.textContent = song.title;
  artistEl.textContent = song.artist;
  albumEl.textContent = song.album.toUpperCase();
  audio.src = song.src;
  audio.load();
  progress.value = 0;
  currentTimeEl.textContent = "0:00";
  durationEl.textContent = "0:00";
  renderPlaylist();
}

async function selectSong(index, shouldPlay = false) {
  loadSong(index);
  if (shouldPlay) await playSong();
}

async function playSong() {
  if (!audio.src) loadSong(currentIndex);
  try {
    await audio.play();
    playBtn.textContent = "Ⅱ";
    playBtn.setAttribute("aria-label", "Pause");
    statusEl.textContent = "Playing";
  } catch (error) {
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "Play");
    statusEl.textContent = "Add the MP3 file for this track to assets/audio, then press play.";
  }
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶";
  playBtn.setAttribute("aria-label", "Play");
  statusEl.textContent = "Paused";
}

function nextSong() {
  if (isShuffle && songs.length > 1) {
    let nextIndex = currentIndex;
    while (nextIndex === currentIndex) {
      nextIndex = Math.floor(Math.random() * songs.length);
    }
    loadSong(nextIndex);
  } else {
    loadSong(currentIndex + 1);
  }
  if (autoplay.checked) playSong();
}

function previousSong() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  loadSong(currentIndex - 1);
  if (autoplay.checked) playSong();
}

playBtn.addEventListener("click", () => {
  if (audio.paused) playSong();
  else pauseSong();
});
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("active", isShuffle);
  statusEl.textContent = isShuffle ? "Shuffle on" : "Shuffle off";
});
repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("active", isRepeat);
  statusEl.textContent = isRepeat ? "Repeat current track on" : "Repeat off";
});

audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
  const durationNode = playlistEl.querySelector(`[data-duration="${currentIndex}"]`);
  if (durationNode) durationNode.textContent = formatTime(audio.duration);
});
audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration) || audio.duration === 0) return;
  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});
progress.addEventListener("input", () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  }
});
volume.addEventListener("input", () => {
  audio.volume = Number(volume.value);
});
audio.addEventListener("ended", () => {
  if (isRepeat) {
    audio.currentTime = 0;
    playSong();
  } else {
    nextSong();
  }
});
audio.addEventListener("error", () => {
  statusEl.textContent = "Audio file not found. Add your MP3 files to assets/audio.";
});

audio.volume = Number(volume.value);
loadSong(currentIndex);
