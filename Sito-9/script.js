// Mobile nav + gallery lightbox for Osteria da Nino (Sito-9)
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const links = document.getElementById('links');
  if (burger && links) {
    burger.addEventListener('click', () => links.classList.toggle('open'));
    links.addEventListener('click', e => { if (e.target.tagName === 'A') links.classList.remove('open'); });
  }

  // Lightbox
  const lb = document.getElementById('lightbox');
  if (lb) {
    const lbImg = lb.querySelector('img');
    const lbCap = lb.querySelector('.cap');
    const items = [...document.querySelectorAll('.gallery img')];
    let idx = 0;

    const open = i => {
      idx = (i + items.length) % items.length;
      lbImg.src = items[idx].dataset.full || items[idx].src;
      lbImg.alt = items[idx].alt;
      lbCap.textContent = items[idx].alt;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };

    items.forEach((img, i) => img.addEventListener('click', () => open(i)));
    lb.querySelector('.close').addEventListener('click', close);
    lb.querySelector('.prev').addEventListener('click', () => open(idx - 1));
    lb.querySelector('.next').addEventListener('click', () => open(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') open(idx + 1);
      if (e.key === 'ArrowLeft') open(idx - 1);
    });
  }
});
