document.querySelectorAll('.album-review').forEach(function (review) {
  const player = review.querySelector('.album-player');
  const hint = review.querySelector('.album-hint');
  if (!player) return;

  function toggleTracklist() {
    const isOpen = review.classList.toggle('is-open');
    player.setAttribute('aria-expanded', isOpen);
    if (hint) {
      hint.textContent = isOpen ? 'clique para fechar' : 'clique para abrir';
    }
  }

  player.addEventListener('click', toggleTracklist);
  player.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTracklist();
    }
  });
});