// Shared nav + simple booking form handling for Osteria da Nino (Sito-2)
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const links = document.getElementById('links');
  if (burger && links) {
    burger.addEventListener('click', () => links.classList.toggle('open'));
  }

  const form = document.getElementById('bookForm');
  if (form) {
    const dateInput = form.querySelector('input[type="date"]');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const msg = document.getElementById('bookMsg');
      msg.textContent = `Grazie ${data.get('nome') || ''}! Abbiamo ricevuto la richiesta per ${data.get('persone')} persone il ${data.get('data')} alle ${data.get('ora')}. Ti richiameremo al più presto per confermare.`;
      msg.style.display = 'block';
      form.reset();
      if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
    });
  }
});
