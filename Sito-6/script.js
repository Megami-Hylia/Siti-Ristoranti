// Multi-step booking wizard for Osteria da Nino (Sito-6)
document.addEventListener('DOMContentLoaded', () => {
  const wiz = document.getElementById('wizard');
  if (!wiz) return;

  const steps = [...wiz.querySelectorAll('.step')];
  const dots = [...document.querySelectorAll('.prog .dot')];
  const booking = { data: '', ora: '', persone: '' };
  let current = 0;

  // Min date = today
  const dateInput = wiz.querySelector('#data');
  dateInput.min = new Date().toISOString().split('T')[0];

  function show(i) {
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    dots.forEach((d, k) => {
      d.classList.toggle('active', k === i);
      d.classList.toggle('done', k < i);
    });
    current = i;
  }

  // Step 1: date
  wiz.querySelectorAll('[data-next]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (current === 0) {
        if (!dateInput.value) { dateInput.reportValidity(); return; }
        booking.data = dateInput.value;
      }
      show(current + 1);
    });
  });
  wiz.querySelectorAll('[data-back]').forEach(btn =>
    btn.addEventListener('click', () => show(current - 1)));

  // Step 2: time chips -> go to step 3
  wiz.querySelectorAll('.chip[data-ora]').forEach(chip => {
    chip.addEventListener('click', () => {
      booking.ora = chip.dataset.ora;
      show(2);
    });
  });

  // Step 3: people chips -> review (step 4)
  wiz.querySelectorAll('.chip[data-people]').forEach(chip => {
    chip.addEventListener('click', () => {
      booking.persone = chip.dataset.people;
      const fmt = new Date(booking.data + 'T00:00').toLocaleDateString('it-IT',
        { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      document.getElementById('rev-data').textContent = fmt;
      document.getElementById('rev-ora').textContent = booking.ora;
      document.getElementById('rev-persone').textContent =
        booking.persone + (booking.persone === '1' ? ' persona' : ' persone');
      show(3);
    });
  });

  // Confirm
  document.getElementById('confirmBtn').addEventListener('click', () => {
    const nome = document.getElementById('nome').value.trim();
    const tel = document.getElementById('tel').value.trim();
    if (!nome || !tel) {
      document.getElementById('reqMsg').style.display = 'block';
      return;
    }
    document.getElementById('done-name').textContent = nome.split(' ')[0];
    show(4);
  });
});
