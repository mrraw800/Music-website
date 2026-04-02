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