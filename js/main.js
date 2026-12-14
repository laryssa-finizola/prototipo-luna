// Funciona em todas as páginas: cada bloco só roda se a seção dele existir.
// O conteúdo editável fica em js/conteudo.js. As páginas de paginas/ já o carregam
// no <head>; o index.html não, então aqui ele é carregado antes de iniciar.
(() => {
  const JS = document.currentScript.src;
  const CONTATO = new URL('../paginas/contato.html', JS).href;
  if (window.LUNA) return iniciar();
  const s = document.createElement('script');
  s.src = new URL('conteudo.js', JS).href;
  s.onload = iniciar;
  document.head.append(s);

function iniciar() {
  const { WORDS, SERVICES, CASES, FAQ } = window.LUNA;
  const CHIPS = SERVICES.map(s => s.chip).concat('Ainda não sei');

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let saturnBoost = 0; // a rolagem dá um empurrão no giro do planeta

  // ---------- palavra digitando no H1 ----------
  const wordEl = $('#word');
  if (!wordEl) {
    // página sem o hero
  } else if (reduced) {
    let i = 0;
    setInterval(() => { i = (i + 1) % WORDS.length; wordEl.textContent = WORDS[i]; }, 2400);
  } else {
    let wi = 0, ci = WORDS[0].length, deleting = false;
    const tick = () => {
      const w = WORDS[wi];
      if (!deleting && ci === w.length) { deleting = true; return setTimeout(tick, 1700); }
      if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % WORDS.length; return setTimeout(tick, 250); }
      ci += deleting ? -1 : 1;
      wordEl.textContent = WORDS[wi].slice(0, ci);
      setTimeout(tick, deleting ? 45 : 85);
    };
    setTimeout(tick, 1200);
  }

  // ---------- planeta de partículas (hero) ----------
  // Feito do zero em Canvas 2D: sem bibliotecas, funciona offline.
  (() => {
    const cv = $('#saturn'); if (!cv || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    const small = matchMedia('(max-width: 640px)').matches;
    const N_SPHERE = small ? 900 : 1800, N_RING = small ? 1800 : 3800;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const sphere = Array.from({ length: N_SPHERE }, (_, i) => {
      const y = 1 - (i / (N_SPHERE - 1)) * 2, r = Math.sqrt(1 - y * y), p = i * golden;
      return [Math.cos(p) * r, y, Math.sin(p) * r];
    });
    // anel em faixas, com vãos entre elas (como os anéis de Saturno)
    const bands = [[1.38, 1.72, .45], [1.80, 2.12, .4], [2.20, 2.34, .15]];
    const ringColors = ['#A78BFA', '#8B5CF6', '#C4B5FD', '#E9D5FF', '#7C3AED'];
    const ring = Array.from({ length: N_RING }, () => {
      let u = Math.random(), b = bands[0];
      for (const band of bands) { if (u < band[2]) { b = band; break; } u -= band[2]; }
      const r = b[0] + Math.random() * (b[1] - b[0]);
      return { r, a: Math.random() * Math.PI * 2, y: (Math.random() - .5) * .03, c: ringColors[(Math.random() * ringColors.length) | 0], s: Math.random() < .08 ? 1.9 : 1.2, w: .5 / Math.pow(r, 1.5) };
    });

    let W = 0, H = 0, dpr = 1, R = 1, cx = 0, cy = 0, t = 0, last = 0, running = false, visible = true;
    let mx = 0, my = 0, tx = 0, ty = 0;
    const TILT = 0.52, ROLL = -0.26;

    const resize = () => {
      const b = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = b.width; H = b.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(H * 0.27, W / 5.0); cx = W / 2; cy = H / 2;
      if (!running) draw();
    };

    // gira em Y (planeta), inclina em X e rola em Z; devolve [x, y, z, escala]
    const proj = (x, y, z, spin, tilt, roll) => {
      const cs = Math.cos(spin), ss = Math.sin(spin);
      const x1 = x * cs + z * ss, z1 = -x * ss + z * cs;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const y2 = y * ct - z1 * st, z2 = y * st + z1 * ct;
      const cr = Math.cos(roll), sr = Math.sin(roll);
      const x3 = x1 * cr - y2 * sr, y3 = x1 * sr + y2 * cr;
      const s = 7 / (7 + z2);
      return [cx + x3 * R * s, cy + y3 * R * s, z2, s];
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const tilt = TILT + my * 0.12, roll = ROLL + mx * 0.10, spin = t * 0.18;
      // brilho atrás do planeta
      const g = ctx.createRadialGradient(cx, cy, R * .2, cx, cy, R * 2.6);
      g.addColorStop(0, 'rgba(124,58,237,.28)'); g.addColorStop(1, 'rgba(124,58,237,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      const front = [];
      // anel: parte de trás primeiro
      for (const p of ring) {
        const a = p.a + t * p.w;
        const q = proj(Math.cos(a) * p.r, p.y, Math.sin(a) * p.r, 0, tilt, roll);
        if (q[2] > 0) { ctx.globalAlpha = .35 + .25 * (1 - q[2] / 2.4); ctx.fillStyle = p.c; ctx.fillRect(q[0], q[1], p.s, p.s); }
        else front.push(q, p);
      }
      // corpo do planeta (esconde o anel que passa por trás)
      ctx.globalAlpha = 1;
      const body = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R * 1.03);
      body.addColorStop(0, '#2A1F57'); body.addColorStop(.6, '#150F2E'); body.addColorStop(1, '#0C0920');
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R * 1.03, 0, Math.PI * 2); ctx.fill();
      // pontos da superfície (só o lado da frente)
      ctx.fillStyle = '#C4B5FD';
      for (const v of sphere) {
        const q = proj(v[0], v[1], v[2], spin, tilt, roll);
        if (q[2] >= 0) continue;
        const d = -q[2];
        ctx.globalAlpha = .15 + .75 * d;
        const sz = 1 + d * .9;
        ctx.fillRect(q[0], q[1], sz, sz);
      }
      // anel: parte da frente por cima
      for (let i = 0; i < front.length; i += 2) {
        const q = front[i], p = front[i + 1];
        ctx.globalAlpha = .75 + .25 * Math.min(1, -q[2] / 2.4);
        ctx.fillStyle = p.c; ctx.fillRect(q[0], q[1], p.s, p.s);
      }
      ctx.globalAlpha = 1;
    };

    const loop = now => {
      if (!running) return;
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      t += dt + saturnBoost; saturnBoost *= .92; mx += (tx - mx) * .05; my += (ty - my) * .05;
      draw(); requestAnimationFrame(loop);
    };
    const start = () => { if (reduced || running || !visible || document.hidden) return; running = true; last = 0; requestAnimationFrame(loop); };
    const stop = () => { running = false; };

    new ResizeObserver(resize).observe(cv);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(cv);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    const hero = $('#topo');
    hero.addEventListener('pointermove', e => {
      const b = cv.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (b.width / 2)));
      ty = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / (b.height / 2)));
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    resize(); start();
  })();

  // ---------- menu móvel ----------
  const drawer = $('#drawer'), burger = $('#burger');
  const setDrawer = open => {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('#drawer-close').focus(); else burger.focus({ preventScroll: true });
  };
  burger.addEventListener('click', () => setDrawer(true));
  $('#drawer-close').addEventListener('click', () => setDrawer(false));
  drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('a')) setDrawer(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false); });

  // ---------- menu destaca a seção atual ----------
  // (nas páginas de paginas/ o item atual já vem marcado pelo componentes/header.js)
  if ($('#topo')) {
    const links = $$('.nav-links a[href^="#"]');
    const byId = Object.fromEntries(links.map(a => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.removeAttribute('aria-current'));
        const a = byId[en.target.id];
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).concat('topo').forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // ---------- aparecer ao rolar (bloco inteiro ou filhos em cascata) ----------
  const revealables = () => $$('.reveal, .stagger');
  const markIn = el => { el.classList.add('in'); if (el.classList.contains('stagger')) setTimeout(() => el.classList.add('done'), 1300); };
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { markIn(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    // espera o script montar cases e FAQ antes de observar
    requestAnimationFrame(() => revealables().forEach(el => io.observe(el)));
  } else {
    requestAnimationFrame(() => revealables().forEach(el => { el.classList.add('in', 'done'); }));
  }

  // ---------- efeitos ligados à rolagem ----------
  (() => {
    const nav = $('#nav'), bar = $('#progress'), orbit = $('.orbit');
    const pillars = $$('.pillar'), steps = $('#steps'), stepEls = $$('.step');
    let lastY = scrollY, ticking = false;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const update = () => {
      ticking = false;
      const y = scrollY, vh = innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      nav.classList.toggle('scrolled', y > 24);
      // planeta sobe devagar (parallax) e gira mais rápido enquanto rola
      if (orbit && !reduced && y < vh * 1.2) orbit.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
      saturnBoost = Math.min(.12, saturnBoost + Math.abs(y - lastY) * 0.0004);
      lastY = y;
      // pilares: acende o que está mais perto do meio da tela
      let best = null, bestD = Infinity;
      pillars.forEach(p => { const r = p.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - vh * 0.5); if (d < bestD) { bestD = d; best = p; } });
      pillars.forEach(p => p.classList.toggle('on', p === best));
      // linha do tempo: preenche conforme a seção sobe na tela
      if (steps) {
        const r = steps.getBoundingClientRect();
        const prog = clamp((vh * 0.8 - r.top) / (vh * 0.45), 0, 1);
        steps.style.setProperty('--p', prog.toFixed(3));
        stepEls.forEach((s, i) => s.classList.toggle('on', prog > 0 && prog >= i / (stepEls.length - 1) - 0.02));
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  })();

  // ---------- serviços: brilho que segue o mouse ----------
  $$('.svc').forEach(card => card.addEventListener('pointermove', e => {
    const b = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - b.left}px`);
    card.style.setProperty('--my', `${e.clientY - b.top}px`);
  }));

  // ---------- modal ----------
  const modal = $('#modal'), mBody = $('#m-body');
  let lastFocus = null;
  const openModal = html => {
    lastFocus = document.activeElement;
    mBody.innerHTML = '<button type="button" class="m-close" data-close aria-label="Fechar">×</button>' + html;
    modal.showModal();
  };
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('[data-close]')) modal.close();
    const go = e.target.closest('[data-start]');
    if (go) { modal.close(); goToContact(go.dataset.start); }
  });
  modal.addEventListener('close', () => { if (lastFocus) lastFocus.focus({ preventScroll: true }); });
  const goToContact = tipo => {
    if (!$('#form')) { location.href = CONTATO + '?tipo=' + encodeURIComponent(tipo); return; }
    selectChip(tipo);
    $('#contato').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setTimeout(() => $('#f-nome').focus({ preventScroll: true }), reduced ? 0 : 600);
  };

  const openService = i => {
    const s = SERVICES[i];
    openModal(`
      <span class="mono" style="color:var(--accent-2);font-size:11px">Serviço</span>
      <h3 id="m-title">${esc(s.title)}</h3>
      <p>${esc(s.desc)}</p>
      <ul class="m-list">${s.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="m-meta">
        <div><span class="mono">Ideal para</span><span>${esc(s.paraQuem)}</span></div>
        <div><span class="mono">Prazo médio</span><span>${esc(s.prazo)}</span></div>
      </div>
      <div class="m-actions">
        <button type="button" class="btn btn-primary" data-start="${esc(s.chip)}">Começar um projeto →</button>
        <button type="button" class="btn btn-ghost" data-close>Voltar</button>
      </div>`);
  };
  $$('[data-service]').forEach(b => b.addEventListener('click', () => openService(+b.dataset.service)));

  const openCase = i => {
    const c = CASES[i];
    openModal(`
      <div class="m-case"><div class="ph">Print do projeto ${i + 1}</div></div>
      <span class="mono" style="color:var(--accent-2);font-size:11px">${esc(c.type)}</span>
      <h3 id="m-title">${esc(c.name)}</h3>
      <p>${esc(c.client)}</p>
      <div class="m-blocks">
        <div><span class="mono">Desafio</span><p>[O problema que o cliente tinha, em 1–2 frases.]</p></div>
        <div><span class="mono">Solução</span><p>[O que a LUNA construiu e como.]</p></div>
        <div><span class="mono">Resultado</span><p><strong style="color:var(--accent-2);font-size:22px">${esc(c.metric)}</strong> ${esc(c.label)}</p></div>
      </div>
      <div class="m-actions">
        <button type="button" class="btn btn-primary" data-start="${esc(c.type)}">Quero algo parecido →</button>
        <button type="button" class="btn btn-ghost" data-close>Voltar</button>
      </div>`);
  };

  // ---------- serviços em detalhe (servicos.html) ----------
  const svcList = $('#svc-list');
  if (svcList) {
    svcList.innerHTML = SERVICES.map((s, i) => `
    <article class="card svc-detail" id="servico-${i + 1}" aria-labelledby="svc-t-${i}">
      <div class="svc-detail-head">
        <span class="mono">${String(i + 1).padStart(2, '0')}</span>
        <h2 id="svc-t-${i}">${esc(s.title)}</h2>
        <p>${esc(s.desc)}</p>
        <a class="btn btn-primary" href="${CONTATO}?tipo=${esc(encodeURIComponent(s.chip))}">Começar um projeto <span aria-hidden="true">→</span></a>
      </div>
      <div class="svc-detail-body">
        <ul class="m-list">${s.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="m-meta">
          <div><span class="mono">Ideal para</span><span>${esc(s.paraQuem)}</span></div>
          <div><span class="mono">Prazo médio</span><span>${esc(s.prazo)}</span></div>
        </div>
      </div>
    </article>`).join('');
  }

  // ---------- cases: carrossel (index) e grade completa (missoes.html) ----------
  const caseCard = (c, i) => `
    <article class="card case">
      <div class="ph">Print do projeto ${i + 1}</div>
      <div class="case-body">
        <span class="mono" style="color:var(--accent-2);font-size:11px">${esc(c.type)}</span>
        <h3>${esc(c.name)}</h3>
        <p class="cli">${esc(c.client)}</p>
        <p class="res"><strong>${esc(c.metric)}</strong> <span>${esc(c.label)}</span></p>
        <button type="button" class="link" data-case="${i}">Ver missão completa <span aria-hidden="true">→</span></button>
      </div>
    </article>`;
  const caseGrid = $('#case-grid');
  if (caseGrid) caseGrid.innerHTML = CASES.map(caseCard).join('');

  const track = $('#track');
  if (track) {
    track.innerHTML = CASES.map(caseCard).join('');
    initCarousel(track);
  }
  $$('[data-case]').forEach(b => b.addEventListener('click', () => openCase(+b.dataset.case)));

  function initCarousel(track) {
    const dots = $('#dots');
    const cards = $$('.case', track);
    dots.innerHTML = cards.map((_, i) => `<button type="button" aria-label="Ir para a missão ${i + 1}"></button>`).join('');
    const dotBtns = $$('button', dots);
    const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const current = () => Math.round(track.scrollLeft / step());
    const update = () => {
      const i = current(), max = track.scrollWidth - track.clientWidth - 2;
      dotBtns.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      $('#prev').disabled = track.scrollLeft <= 2;
      $('#next').disabled = track.scrollLeft >= max;
    };
    const go = i => track.scrollTo({ left: i * step(), behavior: reduced ? 'auto' : 'smooth' });
    $('#prev').addEventListener('click', () => go(current() - 1));
    $('#next').addEventListener('click', () => go(current() + 1));
    dotBtns.forEach((d, i) => d.addEventListener('click', () => go(i)));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); } });
    addEventListener('resize', update);
    update();
    // arrastar com o mouse (no toque o navegador já arrasta sozinho)
    let drag = null;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    });
    addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 5) { drag.moved = true; track.classList.add('drag'); }
      if (drag.moved) track.scrollLeft = drag.left - dx;
    });
    addEventListener('pointerup', () => {
      if (!drag) return;
      const moved = drag.moved; drag = null;
      if (moved) {
        track.classList.remove('drag');
        go(current()); // encaixa no card mais próximo
        // o clique que vem logo depois de soltar não deve abrir o case
        const swallow = e => { e.stopPropagation(); e.preventDefault(); };
        track.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => track.removeEventListener('click', swallow, { capture: true }), 0);
      }
    });
  }

  // ---------- FAQ ----------
  const faqList = $('#faq-list');
  if (faqList) {
    faqList.innerHTML = FAQ.map(([q, a], i) => `
      <div class="card qa${i === 0 ? ' open' : ''}">
        <h3><button type="button" class="q" aria-expanded="${i === 0}" aria-controls="fa-${i}" id="fq-${i}">
          <span>${esc(q)}</span><span class="pm" aria-hidden="true">+</span></button></h3>
        <div class="a" id="fa-${i}" role="region" aria-labelledby="fq-${i}"><div><p>${esc(a)}</p></div></div>
      </div>`).join('');
    $$('.q', faqList).forEach(btn => btn.addEventListener('click', () => {
      const item = btn.closest('.qa'), willOpen = !item.classList.contains('open');
      $$('.qa', faqList).forEach(q => { q.classList.remove('open'); $('.q', q).setAttribute('aria-expanded', 'false'); });
      if (willOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    }));
  }

  // ---------- formulário ----------
  const form = $('#form');
  let chosen = '';
  function selectChip(label) {
    chosen = label;
    $$('#chips .chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.chip === label)));
    const chipsEl = $('#chips');
    if (chipsEl) { chipsEl.removeAttribute('aria-invalid'); $('#e-tipo').textContent = ''; }
  }
  if (form) {
    const chipsEl = $('#chips');
    chipsEl.innerHTML = CHIPS.map(c => `<button type="button" class="chip" aria-pressed="false" data-chip="${esc(c)}">${esc(c)}</button>`).join('');
    $$('.chip', chipsEl).forEach(b => b.addEventListener('click', () => selectChip(b.dataset.chip)));
  
    // contato.html?tipo=Automação já chega com a opção marcada
    const tipo = new URLSearchParams(location.search).get('tipo');
    if (tipo && CHIPS.includes(tipo)) selectChip(tipo);
  
    const success = $('#success'), submit = $('#submit');
    const setErr = (input, errEl, msg) => {
      errEl.textContent = msg;
      if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };
    const validate = () => {
      const nome = $('#f-nome'), contato = $('#f-contato');
      let firstBad = null;
      const v = contato.value.trim();
      const okContato = /\S+@\S+\.\S+/.test(v) || v.replace(/\D/g, '').length >= 10;
      setErr(nome, $('#e-nome'), nome.value.trim() ? '' : 'Diga como podemos te chamar.');
      if (!nome.value.trim()) firstBad = firstBad || nome;
      setErr(contato, $('#e-contato'), !v ? 'Deixe um WhatsApp ou e-mail.' : okContato ? '' : 'Confira o número (com DDD) ou o e-mail.');
      if (!v || !okContato) firstBad = firstBad || contato;
      if (!chosen) { chipsEl.setAttribute('aria-invalid', 'true'); $('#e-tipo').textContent = 'Escolha uma opção, mesmo que seja “Ainda não sei”.'; firstBad = firstBad || $('.chip', chipsEl); }
      return firstBad;
    };
    $('#f-nome').addEventListener('input', e => { if (e.target.value.trim()) setErr(e.target, $('#e-nome'), ''); });
    $('#f-contato').addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') validate(); });
  
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = validate();
      if (bad) { bad.focus(); return; }
      submit.setAttribute('aria-busy', 'true'); submit.textContent = 'Enviando…';
      setTimeout(() => {
        form.hidden = true; success.hidden = false;
        $('#success-title').focus();
        submit.removeAttribute('aria-busy'); submit.textContent = 'Enviar minha ideia →';
      }, 900);
    });
    $('#again').addEventListener('click', () => {
      form.reset(); chosen = ''; selectChip('');
      $$('[aria-invalid]', form).forEach(el => el.removeAttribute('aria-invalid'));
      success.hidden = true; form.hidden = false; $('#f-nome').focus();
    });
  }
}
})();
