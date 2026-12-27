document.addEventListener(&quot;DOMContentLoaded&quot;, function () {
  document.querySelectorAll(&quot;.post-body img&quot;).forEach(function (img) {
    let src = img.getAttribute(&quot;src&quot;);

    if (!src) return;

    // Remove os tamanhos que o Blogger adiciona à URL
    src = src.replace(/\/s\d+(-[a-z]+)?\//i, &quot;/s0/&quot;);
    src = src.replace(/=s\d+(-[a-z]+)?/i, &quot;=s0&quot;);

    img.removeAttribute(&quot;width&quot;);
    img.removeAttribute(&quot;height&quot;);
    img.src = src;
  });
});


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