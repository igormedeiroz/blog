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

function copiarPerguntasTag(botao) {
  const tag = botao.closest('.tag-template');
  const perguntas = tag.querySelectorAll(
    '.pergunta-tag .titulo-pergunta'
  );

  const linhas = [];

  perguntas.forEach((pergunta, indice) => {
    linhas.push(
      (indice + 1) + '. ' +
      pergunta.innerText.trim()
    );
  });

  const texto = 'ANNUAL TAG — Retrospectiva do meu ano\n\n' +
    linhas.slice(0, 15).join('\n') +
    '\n\nFavoritos do ano\n\n' +
    linhas.slice(15).join('\n');

  const mensagem = botao.parentElement.querySelector(
    '.mensagem-copia-tag'
  );

  navigator.clipboard.writeText(texto)
    .then(() => {
      mensagem.textContent = 'Perguntas copiadas com sucesso!';
    })
    .catch(() => {
      mensagem.textContent =
        'Não foi possível copiar. Verifica as permissões do navegador.';
    });
}