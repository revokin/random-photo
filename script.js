const photo = document.getElementById('photo');
const btn = document.getElementById('newBtn');
const info = document.getElementById('info');

function loadRandom() {
  // Use picsum.photos which redirects to a random image. Append timestamp to avoid caching.
  const width = Math.min(window.innerWidth, 1200);
  const height = Math.round(width * 0.66);
  const url = `https://picsum.photos/${width}/${height}?random=${Date.now()}`;
  photo.src = url;
  info.textContent = 'Loading...';
}

photo.addEventListener('load', () => {
  info.textContent = `Loaded ${photo.naturalWidth}×${photo.naturalHeight}`;
});
photo.addEventListener('error', () => {
  info.textContent = 'Failed to load image. Try again.';
});

btn.addEventListener('click', loadRandom);
photo.addEventListener('click', loadRandom);
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    loadRandom();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  loadRandom();
});
