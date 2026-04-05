const toggleBtn = document.getElementById('playlistToggles');
const playlist= document.getElementById('playlistitems');

toggleBtn.addEventListener("click", () => {
playlist.classList.toggle("hidden");

// Optional: Change the button text based on the state
if(playlist.classList.contains("hidden")) {
    toggleBtn.innerHTML = "Playlists ▶";
} else {
    toggleBtn.innerHTML = "Playlists ▼";
}
});


const toggleBtn2 = document.getElementById('toggleBtn2');
const sidebar = document.querySelector('.sidebar'); 

toggleBtn2.addEventListener("click", () => {
sidebar.classList.toggle("hidden");
});

// ── Variables ──────────────────────────
const audio         = document.getElementById('audio');
const playBtn       = document.getElementById('play');
const prevBtn       = document.getElementById('prev');
const nextBtn       = document.getElementById('next');
const progress      = document.getElementById('progress');
const volumeControl = document.getElementById('volume-control');
const currentTime   = document.getElementById('current-time');
const totalTime     = document.getElementById('total-time');
const volIcon       = document.getElementById('vol-icon');

// ── Helper: format seconds to m:ss ─────
function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

// ── Play / Pause ────────────────────────
playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playBtn.innerHTML = "<i class='bx bx-pause'></i>";
    } else {
        audio.pause();
        playBtn.innerHTML = "<i class='bx bx-play'></i>";
    }
});

// ── Progress Bar Update ─────────────────
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
        currentTime.textContent = formatTime(audio.currentTime);
    }
});

// ── Show total duration when loaded ────
audio.addEventListener('loadedmetadata', () => {
    totalTime.textContent = formatTime(audio.duration);
});

// ── Seek ────────────────────────────────
progress.addEventListener('input', () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// ── Volume ──────────────────────────────
volumeControl.addEventListener('input', () => {
    audio.volume = volumeControl.value;

    // Change icon based on volume
    if (volumeControl.value == 0) {
        volIcon.className = 'bx bx-volume-mute';
    } else if (volumeControl.value < 0.5) {
        volIcon.className = 'bx bx-volume-low';
    } else {
        volIcon.className = 'bx bx-volume-full';
    }
});

// ── Song Ends ───────────────────────────
audio.addEventListener('ended', () => {
    playBtn.innerHTML = "<i class='bx bx-play'></i>";
    progress.value = 0;
    currentTime.textContent = '0:00';
});