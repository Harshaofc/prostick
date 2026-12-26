// if there is no video yet, show the sticker screen instead
const video = document.querySelector('video');
video.addEventListener('error', () => video.remove());
if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) video.remove();

const watcher = new IntersectionObserver(items => {
  items.forEach(item => {
    if (item.isIntersecting) item.target.classList.remove('hide');
  });
});

document.querySelectorAll('section:not(.intro)').forEach(section => {
  section.classList.add('hide');
  watcher.observe(section);
});
