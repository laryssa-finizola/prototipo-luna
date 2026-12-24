// <site-footer>: rodapé de todas as páginas, com o botão do WhatsApp e o modal.
// Uso no HTML:  <site-footer></site-footer>
// Carregue no <head>, depois de componentes/header.js (usa os links e o logo dele).
(() => {
  const { url, esc, atualAttr, menu, marca } = window.LUNA.layout;

  customElements.define('site-footer', class extends HTMLElement {
    connectedCallback() {
      if (this.dataset.pronto) return;
      this.dataset.pronto = '1';
      const atual = document.querySelector('site-header')?.getAttribute('pagina') || '';
      const servicos = (window.LUNA?.SERVICES || [])
        .map((s, i) => `<a href="${url('paginas/servicos.html')}#servico-${i + 1}">${esc(s.title)}</a>`).join('\n');
      this.innerHTML = `<footer>
<div class="wrap foot">
<div class="foot-top">
<div class="foot-brand">
<a href="${url('index.html')}" class="brand">${marca(48, 29)}</a>
<p>Tecnologia feita por estudantes, com padrão de mercado.</p>
<a href="${url('paginas/contato.html')}" class="btn btn-primary" style="width:max-content">Fale com a gente</a>
</div>
<nav class="foot-col" aria-label="Rodapé">
<span class="mono">Navegação</span>
<a href="${url('index.html')}"${atualAttr('inicio', atual)}>Início</a>
${menu(atual)}
<a href="${url('paginas/contato.html')}"${atualAttr('contato', atual)}>Contato</a>
</nav>
<div class="foot-col">
<span class="mono">Serviços</span>
${servicos}
</div>
</div>
<div class="foot-bottom">
<span>© 2026 LUNA — Empresa Júnior de Computação da UEPB · CNPJ [00.000.000/0001-00]</span>
<div><a href="https://instagram.com/luna.uepb">Instagram</a><a href="#">LinkedIn</a><a href="https://github.com/lunauepb">GitHub</a></div>
</div>
</div>
</footer>

<a href="${url('paginas/contato.html')}" class="wa" aria-label="Falar no WhatsApp">
<span class="tip" aria-hidden="true">Fale com a gente no WhatsApp</span>
<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1B1438" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/></svg>
</a>

<!-- MODAL (serviços e cases) -->
<dialog id="modal" aria-labelledby="m-title">
<div class="m-in" id="m-body"></div>
</dialog>`;
    }
  });
})();
