// <site-header>: cabeçalho de todas as páginas (menu, menu do celular e logo).
// Uso no HTML:  <site-header pagina="servicos"></site-header>
//   pagina = item atual do menu: inicio, sobre, servicos, missoes, processo, tripulacao, faq ou contato.
// Carregue no <head>, depois de js/conteudo.js e antes de componentes/footer.js.
// Os links são montados a partir da raiz do site (a pasta acima de componentes/),
// então funcionam tanto no index.html quanto nas páginas dentro de paginas/.
(() => {
  const RAIZ = new URL('../', document.currentScript.src).href;
  const url = caminho => RAIZ + caminho;

  // itens do menu: id é também o id da seção correspondente no index.html
  const PAGINAS = [
    { id: 'sobre', href: 'paginas/sobre.html', label: 'Sobre' },
    { id: 'servicos', href: 'paginas/servicos.html', label: 'Serviços' },
    { id: 'missoes', href: 'paginas/missoes.html', label: 'Missões' },
    { id: 'processo', href: 'paginas/como-trabalhamos.html', label: 'Como trabalhamos' },
    { id: 'tripulacao', href: 'paginas/tripulacao.html', label: 'Tripulação' },
    { id: 'faq', href: 'paginas/faq.html', label: 'FAQ' }
  ];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const atualAttr = (id, atual) => id === atual ? ' aria-current="page"' : '';
  const menu = atual => PAGINAS.map(p => `<a href="${url(p.href)}" data-secao="${p.id}"${atualAttr(p.id, atual)}>${p.label}</a>`).join('\n');
  const marca = (w, h) => `<svg width="${w}" height="${h}" aria-hidden="true"><use href="#luna-logo"/></svg><span>LUNA</span>`;

  // compartilhado com componentes/footer.js
  window.LUNA.layout = { url, esc, atualAttr, menu, marca };

  // logo LUNA (definido uma vez, reutilizado com <use href="#luna-logo">)
  const LOGO = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="lg0" x1="463" y1="764" x2="196.5" y2="352" gradientUnits="userSpaceOnUse"><stop stop-color="#966AF1"/><stop offset="1" stop-color="#BB94F6"/></linearGradient>
<linearGradient id="lg1" x1="685" y1="475" x2="880" y2="400" gradientUnits="userSpaceOnUse"><stop stop-color="#261658"/><stop offset="1" stop-color="#382472"/></linearGradient>
<linearGradient id="lg2" x1="940" y1="370" x2="1222" y2="504" gradientUnits="userSpaceOnUse"><stop stop-color="#7D51D9"/><stop offset="1" stop-color="#8B5DF5"/></linearGradient>
<linearGradient id="lg3" x1="-20" y1="30" x2="-20" y2="630" gradientUnits="userSpaceOnUse"><stop stop-color="#D0C4ED"/><stop offset="0.730769" stop-color="#8751F8"/></linearGradient>
<linearGradient id="lg4" x1="1080" y1="477" x2="504" y2="780" gradientUnits="userSpaceOnUse"><stop stop-color="#6D3AF3"/><stop offset="1" stop-color="#5930C5"/></linearGradient>
<symbol id="luna-logo" viewBox="0 0 1280 776">
<path d="M463 664C453 666.5 443.5 669 435.5 671C417.11 676.59 396.82 679.24 378.01 683.18C320.29 695.27 254 705.19 195.93 690.79C182.39 687.44 169.11 682.44 157.08 675.34C107.93 646.37 109.01 592.18 128.3 544.94C159.28 469.08 244.9 384.49 311.41 337.56C331.21 323.59 351.39 310.02 371.5 296.5C383.61 287.36 399.5 278 412.5 270.5C396.5 277.5 379 287 367.6 292.96C341.95 306.77 317.85 322.53 293.23 338.02C202.33 395.24 102.37 474.2 45.8903 566.86C21.2703 607.26 -2.10966 663.35 22.6103 708.96C42.5203 745.7 87.4003 760.17 126.51 763.1C208.47 769.25 288.48 740.54 363.5 711C386.78 701.84 408.18 693.2 431 683C441 679 453.5 670 463 664Z" fill="url(#lg0)"/>
<path d="M675 476C747 447 835.5 415.195 900.5 389.195C865.5 412.195 826.5 439.195 799.5 457.195C776.5 473.695 781.5 472.195 742 473.195C717.5 474.195 692 475 675 476Z" fill="url(#lg1)"/>
<path d="M913 383C943 371.5 992 357 1010.91 352.68C1059.96 339.12 1115.34 328.99 1165.52 342.63C1200.61 352.17 1225.85 375.52 1223.43 413.92C1222.74 424.89 1219.94 435.63 1215.82 445.8C1208.74 463.28 1198.77 479.99 1187.52 495.09C1173.67 513.68 1157.61 530.81 1141.68 547.61C1123 567 1100.5 587 1084.5 602C1116.5 583 1173.94 526.75 1189.39 509.5C1222.19 472.88 1275.43 398.14 1248.31 347.27C1233.83 320.1 1203.83 310.75 1175.04 308.76C1119.88 304.96 1065.06 320.55 1013.63 338.86C990 347 936.5 367.5 913 383Z" fill="url(#lg2)"/>
<path d="M417 222C417 182 426 164 460 144L663 29C668 26 670 28 670 34V471C670 476 668 479 664 482C664 482 461.5 633 446 628C430.5 623 418 590 417 550V222Z" fill="url(#lg3)"/>
<path d="M463 664L770 477C776 473 780 472 788 472H1116C1126 472 1126 476 1119 482L915 673C850 735 760 753 680 753C590 753 515 720 463 664Z" fill="url(#lg4)"/>
<path d="M1077 8C1082 74 1098 123 1193 128C1098 133 1082 182 1077 244C1072 182 1056 133 960 128C1056 123 1072 74 1077 8Z" fill="#9367F7"/>
</symbol>
</defs>
</svg>`;

  customElements.define('site-header', class extends HTMLElement {
    connectedCallback() {
      if (this.dataset.pronto) return;
      this.dataset.pronto = '1';
      const atual = this.getAttribute('pagina') || '';
      this.innerHTML = `${LOGO}
<header class="nav" id="nav">
<span class="progress" id="progress" aria-hidden="true"></span>
<div class="nav-in">
<a href="${url('index.html')}" class="brand" aria-label="LUNA, voltar ao início">${marca(48, 29)}</a>
<nav class="nav-links" aria-label="Principal">
${menu(atual)}
</nav>
<a href="${url('paginas/contato.html')}" class="btn btn-primary nav-cta">Fale com a gente</a>
<button type="button" class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="drawer">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F5F3FF" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
</button>
</div>
</header>

<div class="drawer" id="drawer" aria-hidden="true">
<div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">
<div class="top">
<a href="${url('index.html')}" class="brand">${marca(42, 25)}</a>
<button type="button" class="m-close" style="position:static" id="drawer-close" aria-label="Fechar menu">×</button>
</div>
<nav aria-label="Menu móvel">
${menu(atual)}
</nav>
<a href="${url('paginas/contato.html')}" class="btn btn-primary">Fale com a gente</a>
</div>
</div>`;
    }
  });
})();
