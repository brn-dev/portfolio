(() => {
  const links = [...document.querySelectorAll('.gallery a')];
  const viewer = document.getElementById('viewer');
  const photo = document.getElementById('photo');
  const full = document.getElementById('full');
  const position = document.getElementById('position');
  const subject = document.getElementById('subject');
  let index = 0;

  document.getElementById('count').textContent =
    links.length === 1 ? '1 photograph' : `${links.length} photographs`;
  if (!viewer.showModal) return;

  function show(n) {
    index = (n + links.length) % links.length;
    const link = links[index];
    photo.alt = link.querySelector('img').alt;
    photo.src = link.href;
    full.href = link.href;
    position.textContent = `${index + 1} / ${links.length}`;
    subject.replaceChildren(link.querySelector('.caption').cloneNode(true));
  }

  links.forEach((link, i) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(i);
      viewer.showModal();
    });
  });

  document.getElementById('close').addEventListener('click', () => viewer.close());
  document.getElementById('previous').addEventListener('click', () => show(index - 1));
  document.getElementById('next').addEventListener('click', () => show(index + 1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  viewer.addEventListener('close', () => photo.removeAttribute('src'));

  let start;
  photo.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  });
  photo.addEventListener('touchend', event => {
    if (!start || window.visualViewport?.scale > 1) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy))) show(index + (dx > 0 ? -1 : 1));
  });
})();
