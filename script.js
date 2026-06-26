const video   = document.getElementById('wildlifeVideo');
const wrapper = document.getElementById('videoWrapper');
const btn     = document.getElementById('toggleBtn');
let isHidden  = false;

function toggleVideo() {
  if (!isHidden) {
    video.pause();
    wrapper.classList.add('hidden');
    btn.textContent = 'Play Video';
    btn.setAttribute('aria-pressed', 'true');
    isHidden = true;
  } else {
    wrapper.classList.remove('hidden');
    video.play();
    btn.textContent = 'Hide Video';
    btn.setAttribute('aria-pressed', 'false');
    isHidden = false;
  }
}