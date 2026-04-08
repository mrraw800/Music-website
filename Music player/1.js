/* ════════════════════════════════════════════
   KARWAAN – Music Player  |  script.js
   ════════════════════════════════════════════ */

// ── DOM References ────────────────────────────
const toggleBtn     = document.getElementById('toggleBtn');
const sidebar       = document.getElementById('sidebar');

const audio         = document.getElementById('audio');
const playBtn       = document.getElementById('play');
const prevBtn       = document.getElementById('prev');
const nextBtn       = document.getElementById('next');
const progress      = document.getElementById('progress');
const volumeControl = document.getElementById('volume-control');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl   = document.getElementById('total-time');
const volIcon       = document.getElementById('vol-icon');

const playlistToggle = document.getElementById('playlistToggle');
const playlistItems  = document.getElementById('playlistItems');

// ── Sidebar Toggle ────────────────────────────
toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('hidden');
});

// ── Playlist Toggle ───────────────────────────
playlistToggle.addEventListener('click', () => {
    playlistItems.classList.toggle('hidden');
});

// ── Greeting by Time of Day ───────────────────
(function setGreeting() {
    const hour = new Date().getHours();
    const greetingEl = document.getElementById('greeting');
    if (!greetingEl) return;

    let greeting = 'Good Evening';
    if (hour >= 5  && hour < 12) greeting = 'Good Morning';
    else if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';

    greetingEl.textContent = greeting;
})();

// ── Helper: Format seconds → m:ss ────────────
function formatTime(sec) {
    if (isNaN(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

// ── Play / Pause ──────────────────────────────
playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play()
            .then(() => {
                playBtn.innerHTML = "<i class='bx bx-pause'></i>";
            })
            .catch(err => console.warn('Playback error:', err));
    } else {
        audio.pause();
        playBtn.innerHTML = "<i class='bx bx-play'></i>";
    }
});

// ── Previous / Next (stub – extend with song list) ──
prevBtn.addEventListener('click', () => {
    audio.currentTime = 0;      // restart current song (replace with prev-song logic)
});

nextBtn.addEventListener('click', () => {
    audio.currentTime = 0;      // replace with next-song logic
    audio.pause();
    playBtn.innerHTML = "<i class='bx bx-play'></i>";
});

// ── Progress Bar: update as audio plays ──────
audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    progress.value = pct;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
});

// ── Total duration once metadata loaded ───────
audio.addEventListener('loadedmetadata', () => {
    if (totalTimeEl) totalTimeEl.textContent = formatTime(audio.duration);
});

// ── Seek ──────────────────────────────────────
progress.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// ── Volume ────────────────────────────────────
volumeControl.addEventListener('input', () => {
    const v = parseFloat(volumeControl.value);
    audio.volume = v;
    if (!volIcon) return;

    if (v === 0)       volIcon.className = 'bx bx-volume-mute';
    else if (v < 0.4)  volIcon.className = 'bx bx-volume-low';
    else               volIcon.className = 'bx bx-volume-full';
});

// Click the volume icon to mute / unmute
volIcon.addEventListener('click', () => {
    if (audio.volume > 0) {
        volIcon._lastVol = audio.volume;
        audio.volume = 0;
        volumeControl.value = 0;
        volIcon.className = 'bx bx-volume-mute';
    } else {
        const restore = volIcon._lastVol || 1;
        audio.volume = restore;
        volumeControl.value = restore;
        volIcon.className = restore < 0.4 ? 'bx bx-volume-low' : 'bx bx-volume-full';
    }
});

// ── Song Ends ─────────────────────────────────
audio.addEventListener('ended', () => {
    playBtn.innerHTML = "<i class='bx bx-play'></i>";
    progress.value = 0;
    if (currentTimeEl) currentTimeEl.textContent = '0:00';
});



const homeBtn = document.getElementById('homeBtn');
const categoryBtn = document.getElementById('categoryBtn');
const artistBtn = document.getElementById('artistBtn');

homeBtn.addEventListener('click', () => {
    window.location.href = 'Home.html';
});

categoryBtn.addEventListener('click', () => {
    window.location.href = 'category.html';
});

artistBtn.addEventListener('click', () => {
    window.location.href = 'artist.html';
});