(() => {
  if (!('IntersectionObserver' in window)) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  for (const video of document.querySelectorAll('#swarmbots video')) {
    let inView = false;
    let autoplay = true;

    function canPlay() {
      return inView && !document.hidden && !reducedMotion.matches;
    }

    function updatePlayback() {
      video.loop = !reducedMotion.matches;
      if (!canPlay()) {
        video.pause();
      } else if (autoplay && video.paused) {
        video.play().catch(error => {
          // A quick scroll can interrupt play(). Only a policy block needs manual play.
          if (error.name === 'NotAllowedError') autoplay = false;
        });
      }
    }

    // Keep a visitor's pause in effect when the demo scrolls back into view.
    video.addEventListener('pause', () => {
      if (canPlay()) autoplay = false;
    });
    video.addEventListener('play', () => { autoplay = true; });

    const observer = new IntersectionObserver(entries => {
      inView = entries[entries.length - 1].isIntersecting;
      updatePlayback();
    });
    observer.observe(video);
    document.addEventListener('visibilitychange', updatePlayback);
    reducedMotion.addEventListener('change', updatePlayback);
  }
})();
