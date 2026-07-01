// Select HTML elements
const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");
const autoplay = document.getElementById("autoplay");
const playerCard = document.querySelector(".player-card");

// Song data
const songs = [
  {
    title: "Inspirational Corporate",
    artist: "LiteSaturation",
    src: "songs/song1.mp3",
    cover: "images/cover1.jpg"
  },
  {
    title: "Summer Walk",
    artist: "AlexGrohl",
    src: "songs/song2.mp3",
    cover: "images/cover2.jpg"
  },
  {
    title: "Chill Vibes",
    artist: "ComaStudio",
    src: "songs/song3.mp3",
    cover: "images/cover3.jpg"
  },
  {
    title: "Happy Day",
    artist: "Lesfm",
    src: "songs/song4.mp3",
    cover: "images/cover4.jpg"
  }
];

let songIndex = 0;
let isPlaying = false;

// Load song details
function loadSong(index) {
  const song = songs[index];

  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  cover.src = song.cover;

  updatePlaylistActive();
}

// Play song
function playSong() {
  isPlaying = true;
  audio.play();

  playIcon.classList.remove("fa-play");
  playIcon.classList.add("fa-pause");

  playerCard.classList.add("playing");
}

// Pause song
function pauseSong() {
  isPlaying = false;
  audio.pause();

  playIcon.classList.remove("fa-pause");
  playIcon.classList.add("fa-play");

  playerCard.classList.remove("playing");
}

// Toggle play and pause
playBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

// Previous song
function prevSong() {
  songIndex--;

  if (songIndex < 0) {
    songIndex = songs.length - 1;
  }

  loadSong(songIndex);
  playSong();
}

// Next song
function nextSong() {
  songIndex++;

  if (songIndex >= songs.length) {
    songIndex = 0;
  }

  loadSong(songIndex);
  playSong();
}

prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);

// Format time into minutes and seconds
function formatTime(time) {
  if (isNaN(time)) {
    return "0:00";
  }

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// Update progress bar
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progress.value = progressPercent;

    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

// Seek song using progress bar
progress.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

// Update duration when song metadata loads
audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

// Volume control
volume.addEventListener("input", () => {
  audio.volume = volume.value / 100;
});

// Autoplay next song
audio.addEventListener("ended", () => {
  if (autoplay.checked) {
    nextSong();
  } else {
    pauseSong();
  }
});

// Create playlist dynamically
function createPlaylist() {
  playlistEl.innerHTML = "";

  songs.forEach((song, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <img src="${song.cover}" alt="${song.title}">
      <div class="playlist-info">
        <h3>${song.title}</h3>
        <p>${song.artist}</p>
      </div>
    `;

    li.addEventListener("click", () => {
      songIndex = index;
      loadSong(songIndex);
      playSong();
    });

    playlistEl.appendChild(li);
  });
}

// Highlight active song
function updatePlaylistActive() {
  const playlistItems = document.querySelectorAll(".playlist li");

  playlistItems.forEach((item, index) => {
    if (index === songIndex) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

// Keyboard controls
document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();

    if (isPlaying) {
      pauseSong();
    } else {
      playSong();
    }
  }

  if (event.key === "ArrowRight") {
    nextSong();
  }

  if (event.key === "ArrowLeft") {
    prevSong();
  }
});

// Initial setup
createPlaylist();
loadSong(songIndex);
audio.volume = volume.value / 100;