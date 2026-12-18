// Comportamento do site (sem dependências): cabeçalho e rodapé comuns, links externos e voltar ao topo.
(() => {
  const S = window.SC, L = S.links;
  // caminhos relativos à raiz do site: funcionam no computador e no TapSync
  const BASE = new URL('../', document.currentScript.src).href;
  const pg = dir => new URL(dir ? `${dir}/index.html` : 'index.html', BASE).href;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ext = k => `href="${L[k] || L.contato}" target="_blank" rel="noopener"`;
  const pagina = document.body.dataset.pagina;
  const NAV = [['servicos', 'Serviços'], ['galeria', 'Galeria'], ['sobre', 'Sobre']];

  $('[data-sc-topo]').outerHTML = `<header class="topo">
    <a class="marca" href="${pg('')}">Mathielo Fotografia</a>
    <nav class="menu" aria-label="Principal">${NAV.map(([d, n]) => `<a href="${pg(d)}"${d === pagina ? ' aria-current="page"' : ''}>${n}</a>`).join('')}<a ${ext('whatsapp')}>Contato</a></nav>
    <button class="menu-btn" type="button" aria-expanded="false" aria-label="Abrir menu"><span></span><span></span></button>
  </header>`;
  $('[data-sc-rodape]').outerHTML = `<footer class="rodape">
    <div class="rodape-in">
      <form class="rodape-lista" data-ext>
        <h2>Novidades</h2>
        <p>Deixe seu e-mail para saber de datas abertas, minissessões e novidades.</p>
        <div><input type="email" name="email" placeholder="Seu e-mail" aria-label="Seu e-mail" required maxlength="120"><button class="botao" type="submit">Assinar</button></div>
      </form>
      <nav aria-label="Mapa do site"><h2>Mapa do site</h2><a href="${pg('servicos')}">Serviços</a><a href="${pg('galeria')}">Galeria</a><a href="${pg('sobre')}">Sobre</a></nav>
      <div class="rodape-redes"><h2>Siga</h2><a ${ext('instagram')}>Instagram</a><a ${ext('whatsapp')}>WhatsApp</a></div>
    </div>
    <p class="rodape-marca larga" aria-hidden="true">Mathielo</p>
    <div class="rodape-fim">
      <p>© 2026 ${S.nome} · Desenvolvido por <a ${ext('credito')}>Correa Digital</a></p>
      <button class="botao topo-btn" type="button">Voltar ao topo ↑</button>
    </div>
  </footer>`;
  $('.topo-btn').onclick = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const mb = $('.menu-btn');
  mb.onclick = () => { const o = document.body.classList.toggle('menu-aberto'); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); };

  // nome gigante ocupa a largura exata da página (a fonte larga varia de largura entre navegadores)
  const encaixa = () => $$('.nome-gigante, .rodape-marca').forEach(e => {
    e.style.fontSize = '100px';
    const s = document.createElement('span'); s.textContent = e.textContent; s.style.whiteSpace = 'nowrap'; e.replaceChildren(s);
    const livre = e.clientWidth - parseFloat(getComputedStyle(e).paddingLeft) - parseFloat(getComputedStyle(e).paddingRight);
    e.style.fontSize = `${Math.floor(100 * livre / s.getBoundingClientRect().width * .995)}px`;
  });
  (document.fonts?.ready || Promise.resolve()).then(encaixa);
  addEventListener('resize', encaixa);

  // botões externos e formulários levam para S.links
  $$('[data-link]').forEach(a => { a.href = L[a.dataset.link] || L.contato; a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-texto]').forEach(e => e.textContent = S[e.dataset.texto]);
  $$('form[data-ext]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); if (f.reportValidity()) { window.open(L.contato, '_blank', 'noopener'); f.reset(); } }));
})();
