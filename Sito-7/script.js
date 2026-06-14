// Nav behaviour for Osteria da Nino (Sito-7 · editoriale)
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const cover = document.querySelector('.cover');
  // Only the storytelling home (with a full-bleed cover) fades the nav in on scroll.
  // Inner pages keep the solid nav they ship with.
  if (nav && cover) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll);
  }

  const burger = document.getElementById('burger');
  const links = document.getElementById('links');
  if (burger && links) {
    burger.addEventListener('click', () => links.classList.toggle('open'));
    links.addEventListener('click', e => { if (e.target.tagName === 'A') links.classList.remove('open'); });
  }
});
