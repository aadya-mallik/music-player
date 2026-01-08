const songs = [
  {
    title: "Bol Na Halka Halka",
    artist: "Rahat Fateh Ali Khan",
    src: "bolna.mp3",
    cover: "bolna.jpg"
  },
  {
    title: "Bardali",
    artist: "Sushant KC",
    src: "bardali.mp3",
    cover: "bardali.jpg"
  },
  {
    title: "Hum Tum",
    artist: "Alka Yagnik",
    src: "humtum.mp3",
    cover: "humtum.jpg"
  }
];

let songIndex = 0;
let isPlaying = false;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

function loadSong(index) {
  audio.src = songs[index].src;
  title.textContent = songs[index].title;
  artist.textContent = songs[index].artist;
  cover.src = songs[index].cover;
  progress.value = 0;
}

function formatTime(time) {
  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60);
  return ;
}

playBtn.onclick = () => {
  if (!isPlaying) {
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸️";
  } else {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶️";
  }
};

nextBtn.onclick = () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸️";
};

prevBtn.onclick = () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songIndex);
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸️";
};

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

function setVolume(value) {
  audio.volume = value;
}

/* ⭐ LOAD FIRST SONG ON PAGE LOAD */
loadSong(songIndex);