// Quiz mode: blur answers, click to reveal
const quizBtn = document.getElementById('quiz');
quizBtn.addEventListener('click', () => {
  const on = document.body.classList.toggle('quiz');
  quizBtn.textContent = 'Quiz mode: ' + (on ? 'on' : 'off');
  quizBtn.classList.toggle('on', on);
  document.querySelectorAll('.a.show').forEach(a => a.classList.remove('show'));
});
document.querySelectorAll('.a').forEach(a => {
  a.addEventListener('click', () => {
    if (document.body.classList.contains('quiz')) a.classList.add('show');
  });
});

// Search: hide cards that don't match
const search = document.getElementById('search');
search.addEventListener('input', () => {
  const term = search.value.trim().toLowerCase();
  document.querySelectorAll('.q, .film').forEach(card => {
    card.classList.toggle('hidden', term && !card.textContent.toLowerCase().includes(term));
  });
  document.querySelectorAll('section').forEach(sec => {
    const visible = sec.querySelectorAll('.q:not(.hidden), .film:not(.hidden)').length;
    sec.classList.toggle('hidden', term && visible === 0);
  });
});
