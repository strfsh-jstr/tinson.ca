// A photo project's gallery (_layouts/project.html): clicking a picture opens the whole of it, uncropped, full
// screen. Arrow keys or the side buttons step through the pictures; Escape, the close button or a click on the
// picture closes it. Without this script each picture links to its file.
(() => {
  const plates = [...document.querySelectorAll('.plates .plate')];
  if (!plates.length) return;

  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Picture, full screen');
  box.innerHTML =
    '<img alt="">' +
    '<button type="button" class="prev" aria-label="Previous picture">‹</button>' +
    '<button type="button" class="next" aria-label="Next picture">›</button>' +
    '<button type="button" class="close" aria-label="Close">×</button>';
  document.body.append(box);
  const img = box.querySelector('img');
  let at = 0;

  const show = (i) => {
    at = (i + plates.length) % plates.length;
    const source = plates[at].querySelector('img');
    img.src = plates[at].href;
    img.alt = source.alt;
  };

  plates.forEach((plate, i) => plate.addEventListener('click', (e) => {
    e.preventDefault();
    show(i);
    box.showModal();
  }));

  box.querySelector('.prev').addEventListener('click', (e) => { e.stopPropagation(); show(at - 1); });
  box.querySelector('.next').addEventListener('click', (e) => { e.stopPropagation(); show(at + 1); });
  box.querySelector('.close').addEventListener('click', () => box.close());
  // a click anywhere but the step buttons closes it
  box.addEventListener('click', (e) => { if (!e.target.closest('.prev,.next')) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  // back to the picture that was opened, so keyboard users keep their place
  box.addEventListener('close', () => plates[at].focus({ preventScroll: true }));
})();
