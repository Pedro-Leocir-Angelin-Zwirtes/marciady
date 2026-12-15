/* ==========================================================================
   Escola de Dança Márcia Dy — Scripts do site
   Sem dependências. Funciona abrindo os arquivos direto no navegador.
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.MD_DATA || {};
  const ESCOLA = DATA.escola || {};
  const TZ = 'America/Sao_Paulo';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     API — ponto único de acesso aos dados.
     Quando houver banco de dados, troque por, por exemplo:
       eventos: () => fetch('/api/eventos').then(r => r.json()),
       galeria: () => fetch('/api/galeria').then(r => r.json()),
     ------------------------------------------------------------------------ */
  const API = {
    eventos: () => Promise.resolve((DATA.eventos || []).map((e) => ({ ...e }))),
    galeria: () => Promise.resolve((DATA.galeria || []).map((g) => ({ ...g })))
  };

  /* Utilidades ------------------------------------------------------------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (name, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  const waLink = (msg) => `https://wa.me/${ESCOLA.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
  const pad = (n) => String(n).padStart(2, '0');

  const dtf = (opts) => new Intl.DateTimeFormat('pt-BR', { timeZone: TZ, ...opts });
  const F = {
    day: dtf({ day: '2-digit' }),
    month: dtf({ month: 'short' }),
    year: dtf({ year: 'numeric' }),
    long: dtf({ day: 'numeric', month: 'long', year: 'numeric' }),
    time: dtf({ hour: '2-digit', minute: '2-digit' })
  };
  const monthShort = (d) => F.month.format(d).replace('.', '');

  function toast(msg) {
    const el = $('.toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove('is-visible'), 4200);
  }

  /* Estrelas ---------------------------------------------------------------- */
  function initStars(root = document) {
    $$('.starfield:not([data-ready])', root).forEach((field) => {
      const total = Number(field.dataset.stars) || 60;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < total; i++) {
        const s = document.createElement('i');
        const big = Math.random() < 0.1;
        const size = big ? Math.random() * 6 + 6 : Math.random() * 1.8 + 0.6;
        if (big) s.className = 'is-big';
        s.style.cssText = `left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * 100).toFixed(2)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;--t:${(Math.random() * 4 + 2.5).toFixed(2)}s;--d:${(-Math.random() * 6).toFixed(2)}s`;
        frag.appendChild(s);
      }
      field.appendChild(frag);
      field.dataset.ready = '1';
    });
  }

  /* Faíscas que sobem do livro --------------------------------------------- */
  function initSparks() {
    $$('[data-sparks]').forEach((box) => {
      const n = Number(box.dataset.sparks) || 14;
      for (let i = 0; i < n; i++) {
        const s = document.createElement('span');
        s.className = 'book__spark';
        s.style.cssText = `left:${44 + Math.random() * 12}%;--x:${(Math.random() * 220 - 110).toFixed(0)}px;--t:${(Math.random() * 3 + 3.5).toFixed(2)}s;--d:${(-Math.random() * 6).toFixed(2)}s`;
        box.appendChild(s);
      }
    });
  }

  /* Cabeçalho, menu mobile e botão de topo ---------------------------------- */
  function initHeader() {
    const header = $('.site-header');
    const toTop = $('.to-top');
    const toggle = $('.nav__toggle');
    const menu = $('#menu-mobile');

    const onScroll = () => {
      const y = window.scrollY;
      header && header.classList.toggle('is-scrolled', y > 30);
      toTop && toTop.classList.toggle('is-visible', y > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

    if (!toggle || !menu) return;
    const setMenu = (open) => {
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.setAttribute('aria-hidden', String(!open));
      if (open) setTimeout(() => { const a = $('a', menu); a && a.focus(); }, 350);
    };
    toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); toggle.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth > 1140) setMenu(false); });
  }

  /* Animações de entrada ---------------------------------------------------- */
  let revealObserver;
  function initReveal(root = document) {
    $$('[data-stagger]', root).forEach((group) => {
      const step = parseFloat(group.dataset.stagger) || 0.08;
      $$(':scope > [data-reveal]', group).forEach((el, i) => el.style.setProperty('--delay', `${(i * step).toFixed(2)}s`));
    });
    const els = $$('[data-reveal]:not(.is-visible)', root);
    if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-visible')); return; }
    revealObserver = revealObserver || new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); revealObserver.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => revealObserver.observe(el));
  }

  /* Contadores animados ----------------------------------------------------- */
  function initCounters() {
    const els = $$('[data-count]');
    if (!els.length) return;
    const run = (el) => {
      const target = Number(el.dataset.count);
      if (reduceMotion) { el.textContent = target; return; }
      const dur = 1600; const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.3 });
    els.forEach((el) => io.observe(el));
  }

  /* Parallax suave ---------------------------------------------------------- */
  function initParallax() {
    const els = $$('[data-parallax]');
    if (!els.length || reduceMotion) return;
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const speed = Number(el.dataset.parallax) || 0.08;
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* Links de WhatsApp com mensagem pronta (atributo data-wa) --------------- */
  function initWhatsAppLinks(root = document) {
    $$('[data-wa]', root).forEach((a) => {
      a.href = waLink(a.dataset.wa);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  /* ========================================================================
     EVENTOS
     ======================================================================== */
  function prepareEvents(list) {
    const now = new Date();
    list.forEach((ev) => {
      ev.start = new Date(ev.inicio);
      ev.end = ev.fim ? new Date(ev.fim) : new Date(ev.start.getTime() + 3 * 36e5);
      ev.upcoming = ev.end >= now;
      ev.live = ev.start <= now && now <= ev.end;
    });
    const upcoming = list.filter((e) => e.upcoming).sort((a, b) => a.start - b.start);
    const past = list.filter((e) => !e.upcoming).sort((a, b) => b.start - a.start);
    return { upcoming, past, all: [...upcoming, ...past] };
  }

  const dateText = (ev) => ev.dataTexto || `${F.long.format(ev.start)} · ${F.time.format(ev.start).replace(':', 'h')}`;
  const statusText = (ev) => (ev.live ? 'Acontecendo' : ev.upcoming ? 'Em breve' : 'Realizado');
  const statusClass = (ev) => (ev.live ? 'status--live' : ev.upcoming ? 'status--soon' : '');
  const fullTitle = (ev) => `${ev.titulo}${ev.subtitulo ? ` ${ev.subtitulo}` : ''}`;

  function badgeParts(ev) {
    return ev.precisao === 'mes'
      ? { big: monthShort(ev.start), small: F.year.format(ev.start) }
      : { big: F.day.format(ev.start), small: monthShort(ev.start) };
  }
  function dateBadge(ev) {
    const b = badgeParts(ev);
    return `<span class="date-badge"><span class="date-badge__day">${esc(b.big)}</span><span class="date-badge__month">${esc(b.small)}</span></span>`;
  }
  function coverHTML(ev) {
    const c = ev.capa || {};
    if (c.imagem) return `<div class="cover cover--image"><img src="${esc(c.imagem)}" alt="" loading="lazy"></div>`;
    return `<div class="cover cover--${esc(c.tema || 'era-uma-vez')}"><div class="starfield" data-stars="34"></div><div class="cover__inner">${icon(c.icone || 'sparkle', 'cover__icon')}<span class="cover__label">${esc(c.rotulo || ev.titulo)}</span></div></div>`;
  }

  function eventCard(ev) {
    return `
      <article class="event-card${ev.upcoming ? '' : ' is-past'}" data-reveal data-id="${esc(ev.id)}" data-status="${ev.upcoming ? 'proximos' : 'realizados'}" data-cat="${esc(ev.categoria)}">
        <button class="event-card__hit" type="button" data-open-event="${esc(ev.id)}" aria-label="Ver detalhes: ${esc(fullTitle(ev))}"></button>
        <div class="event-card__cover">${coverHTML(ev)}${dateBadge(ev)}<span class="status ${statusClass(ev)}">${statusText(ev)}</span></div>
        <div class="event-card__body">
          <span class="event-card__cat">${esc(ev.categoria)}</span>
          <h3 class="event-card__title">${esc(ev.titulo)}${ev.subtitulo ? ` <em>${esc(ev.subtitulo)}</em>` : ''}</h3>
          <p class="event-card__meta">${icon('calendar')}${esc(dateText(ev))}</p>
          <p class="event-card__excerpt">${esc(ev.resumo)}</p>
          <span class="event-card__more">Ver detalhes ${icon('arrow-right')}</span>
        </div>
      </article>`;
  }

  function nextCardInner(ev, { linkToPage = true } = {}) {
    if (!ev) {
      return `
        <div class="starfield" data-stars="50"></div>
        <span class="eyebrow">Agenda</span>
        <h3 class="next-card__title">Novidades <span class="script">em breve</span></h3>
        <p class="next-card__text">Estamos preparando os próximos encontros. Acompanhe o nosso Instagram para não perder nenhuma novidade!</p>
        <div class="next-card__actions"><a class="btn btn--light" href="${esc(ESCOLA.instagramUrl)}" target="_blank" rel="noopener">${icon('instagram')} @${esc(ESCOLA.instagram)}</a></div>`;
    }
    const cta = ev.cta || { texto: 'Quero participar', whatsapp: `Olá! Gostaria de mais informações sobre: ${fullTitle(ev)}.` };
    const detailsHref = linkToPage ? `eventos.html#evento=${encodeURIComponent(ev.id)}` : `#evento=${encodeURIComponent(ev.id)}`;
    return `
      <div class="starfield" data-stars="50"></div>
      <span class="eyebrow">${ev.live ? 'Acontecendo agora' : 'Próximo evento'}</span>
      <h3 class="next-card__title">${esc(ev.titulo)}${ev.subtitulo ? `<span class="script">${esc(ev.subtitulo)}</span>` : ''}</h3>
      <p class="next-card__date">${icon('calendar')} ${esc(dateText(ev))}</p>
      <p class="next-card__text">${esc(ev.resumo)}</p>
      <div data-countdown="${ev.start.toISOString()}" data-end="${ev.end.toISOString()}"></div>
      <div class="next-card__actions">
        <a class="btn btn--primary" href="${waLink(cta.whatsapp)}" target="_blank" rel="noopener">${icon('whatsapp')} ${esc(cta.texto)}</a>
        <a class="link-arrow link-arrow--light" href="${detailsHref}">Detalhes ${icon('arrow-right')}</a>
      </div>`;
  }

  /* Contagem regressiva */
  function startCountdowns(root = document) {
    $$('[data-countdown]:not([data-ready])', root).forEach((el) => {
      el.dataset.ready = '1';
      const target = new Date(el.dataset.countdown).getTime();
      const end = new Date(el.dataset.end || el.dataset.countdown).getTime();
      el.className = 'countdown';
      el.innerHTML = ['dias', 'horas', 'min', 'seg'].map((l, i) =>
        `<div class="countdown__item"><span class="countdown__num" data-cd="${i}">00</span><span class="countdown__label">${l}</span></div>`).join('');
      el.setAttribute('role', 'timer');
      el.setAttribute('aria-label', 'Contagem regressiva para o evento');
      const nums = $$('[data-cd]', el);
      const tick = () => {
        const now = Date.now();
        const diff = target - now;
        if (diff <= 0) {
          clearInterval(timer);
          el.className = 'countdown countdown--live';
          el.textContent = now <= end ? 'Acontecendo agora!' : 'Evento encerrado';
          return;
        }
        const v = [Math.floor(diff / 864e5), Math.floor((diff % 864e5) / 36e5), Math.floor((diff % 36e5) / 6e4), Math.floor((diff % 6e4) / 1e3)];
        nums.forEach((n, i) => { const t = pad(v[i]); if (n.textContent !== t) n.textContent = t; });
      };
      const timer = setInterval(tick, 1000);
      tick();
    });
  }

  /* Início: chip do hero + agenda */
  async function initHomeEvents() {
    const chip = $('[data-next-event]');
    const nextBox = $('[data-next-card]');
    const list = $('[data-agenda-list]');
    if (!chip && !nextBox && !list) return;
    const { upcoming, past } = prepareEvents(await API.eventos());
    const next = upcoming[0];

    if (chip && next) {
      chip.href = `eventos.html#evento=${encodeURIComponent(next.id)}`;
      chip.innerHTML = `${dateBadge(next)}<span><small>${next.live ? 'Acontecendo agora' : 'Próximo evento'}</small><strong>${esc(fullTitle(next))}</strong></span>`;
      chip.hidden = false;
    }
    if (nextBox) { nextBox.innerHTML = nextCardInner(next); initStars(nextBox); startCountdowns(nextBox); }
    if (list) {
      const items = [...upcoming.slice(1), ...past].slice(0, 4);
      list.innerHTML = items.map((ev) => {
        const b = badgeParts(ev);
        return `
          <a class="agenda-item" data-reveal href="eventos.html#evento=${encodeURIComponent(ev.id)}">
            <span class="agenda-item__date"><span class="agenda-item__day">${esc(b.big)}</span><span class="agenda-item__month">${esc(b.small)}</span></span>
            <div>
              <span class="agenda-item__cat">${esc(ev.categoria)} · ${statusText(ev)}</span>
              <h3 class="agenda-item__title">${esc(ev.titulo)}${ev.subtitulo ? ` <em>${esc(ev.subtitulo)}</em>` : ''}</h3>
              <p class="agenda-item__meta">${esc(ev.resumo)}</p>
            </div>
            <span class="agenda-item__arrow">${icon('arrow-right')}</span>
          </a>`;
      }).join('');
      list.setAttribute('data-stagger', '0.1');
      initReveal(list.parentElement);
    }
  }

  /* Página de eventos: destaque, filtros, lista e modal */
  async function initEventsPage() {
    const grid = $('[data-events-grid]');
    if (!grid) return;
    const data = prepareEvents(await API.eventos());
    const byId = Object.fromEntries(data.all.map((e) => [e.id, e]));

    const banner = $('[data-next-banner]');
    if (banner) {
      const next = data.upcoming[0];
      const inner = nextCardInner(next, { linkToPage: false });
      // Reorganiza em duas colunas: texto | contagem + ações
      const tmp = document.createElement('div');
      tmp.innerHTML = inner;
      const side = document.createElement('div');
      side.className = 'next-banner__side';
      const cd = $('[data-countdown]', tmp);
      const actions = $('.next-card__actions', tmp);
      if (cd) side.appendChild(cd);
      if (actions) side.appendChild(actions);
      const main = document.createElement('div');
      while (tmp.firstChild) main.appendChild(tmp.firstChild);
      const stars = $('.starfield', main);
      banner.innerHTML = '';
      if (stars) banner.appendChild(stars);
      const wrap = document.createElement('div');
      wrap.className = 'next-banner';
      wrap.append(main, side);
      banner.appendChild(wrap);
      initStars(banner); startCountdowns(banner);
    }

    let status = 'todos';
    let cat = 'todas';
    const render = () => {
      const list = data.all.filter((e) =>
        (status === 'todos' || (status === 'proximos' ? e.upcoming : !e.upcoming)) &&
        (cat === 'todas' || e.categoria === cat));
      grid.innerHTML = list.length
        ? list.map(eventCard).join('')
        : `<div class="empty-state"><span class="script">Em breve</span><p>Nenhum evento encontrado com esses filtros. Que tal acompanhar as novidades no <a href="${esc(ESCOLA.instagramUrl)}" target="_blank" rel="noopener"><strong>Instagram</strong></a>?</p></div>`;
      initStars(grid);
      grid.setAttribute('data-stagger', '0.08');
      initReveal(grid.parentElement);
    };

    // Filtros de categoria gerados a partir dos dados
    const catBox = $('[data-cat-filters]');
    if (catBox) {
      const cats = [...new Set(data.all.map((e) => e.categoria))];
      catBox.innerHTML = ['todas', ...cats].map((c, i) =>
        `<button class="chip chip--soft${i === 0 ? ' is-active' : ''}" type="button" data-cat="${esc(c)}" aria-pressed="${i === 0}">${c === 'todas' ? 'Todas as categorias' : esc(c)}</button>`).join('');
    }
    const bindFilters = (selector, attr, setter) => {
      $$(selector).forEach((btn) => btn.addEventListener('click', () => {
        $$(selector).forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active'); btn.setAttribute('aria-pressed', 'true');
        setter(btn.dataset[attr]); render();
      }));
    };
    bindFilters('[data-status-filter]', 'statusFilter', (v) => { status = v; });
    bindFilters('[data-cat-filters] [data-cat]', 'cat', (v) => { cat = v; });
    render();

    // Modal
    const modal = createModal();
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-event]');
      if (btn && byId[btn.dataset.openEvent]) { e.preventDefault(); modal.open(byId[btn.dataset.openEvent], btn); }
    });
    const fromHash = () => {
      const m = location.hash.match(/^#evento=(.+)$/);
      if (m && byId[decodeURIComponent(m[1])]) modal.open(byId[decodeURIComponent(m[1])]);
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  function createModal() {
    const modal = $('#event-modal');
    if (!modal) return { open() {} };
    const body = $('[data-modal-body]', modal);
    let lastFocus = null;

    const close = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (location.hash.startsWith('#evento=')) history.replaceState(null, '', location.pathname + location.search);
      lastFocus && lastFocus.focus && lastFocus.focus();
    };
    const open = (ev, trigger) => {
      lastFocus = trigger || document.activeElement;
      const info = [];
      if (!ev.sessoes) info.push(`<li>${icon('calendar')}<span>${esc(dateText(ev))}</span></li>`);
      if (ev.local) info.push(`<li>${icon('pin')}<span>${esc(ev.local)}</span></li>`);
      (ev.destaques || []).forEach((d) => info.push(`<li>${icon('sparkle')}<span>${esc(d)}</span></li>`));
      const sessions = ev.sessoes ? `<ul class="sessions">${ev.sessoes.map((s) => `<li><strong>${esc(s.hora)}</strong><span>${esc(s.dia)}${s.obs ? `<small>${esc(s.obs)}</small>` : ''}</span></li>`).join('')}</ul>` : '';
      const cta = ev.upcoming
        ? `<a class="btn btn--primary" href="${waLink((ev.cta && ev.cta.whatsapp) || `Olá! Gostaria de mais informações sobre: ${fullTitle(ev)}.`)}" target="_blank" rel="noopener">${icon('whatsapp')} ${esc((ev.cta && ev.cta.texto) || 'Quero participar')}</a>`
        : `<a class="btn btn--dark" href="${esc(ESCOLA.instagramUrl)}" target="_blank" rel="noopener">${icon('instagram')} Ver fotos no Instagram</a>`;

      body.innerHTML = `
        <div class="modal__cover">${coverHTML(ev)}${dateBadge(ev)}<span class="status ${statusClass(ev)}">${statusText(ev)}</span></div>
        <div class="modal__content">
          <span class="eyebrow">${esc(ev.categoria)}</span>
          <h2 id="modal-title">${esc(ev.titulo)}</h2>
          ${ev.subtitulo ? `<span class="script">${esc(ev.subtitulo)}</span>` : ''}
          ${sessions}
          <ul class="info-list">${info.join('')}</ul>
          <div class="modal__text">${(ev.descricao || [ev.resumo]).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
          <div class="modal__actions">${cta}</div>
        </div>`;
      initStars(body);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      $('.modal__dialog', modal).scrollTop = 0;
      setTimeout(() => $('.modal__close', modal).focus(), 60);
    };

    $$('[data-close]', modal).forEach((el) => el.addEventListener('click', close));
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') trapFocus(e, $('.modal__dialog', modal));
    });
    return { open, close };
  }

  function trapFocus(e, container) {
    const f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0]; const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ========================================================================
     GALERIA
     ======================================================================== */
  async function initGallery() {
    const grid = $('[data-gallery]');
    if (!grid) return;
    const items = await API.galeria();
    grid.innerHTML = items.map((g, i) => `
      <button class="masonry__item" type="button" data-index="${i}" data-cat="${esc(g.categoria)}" aria-label="Ampliar foto: ${esc(g.titulo)}">
        <img src="${esc(g.thumb || g.src)}" alt="${esc(g.titulo)}" loading="lazy" ${g.w ? `width="${g.w}" height="${g.h}"` : ''}>
        <span class="masonry__caption"><span><small>${esc(g.categoria)}</small><strong>${esc(g.titulo)}</strong></span>${icon('zoom')}</span>
      </button>`).join('');

    const buttons = $$('.masonry__item', grid);
    const filters = $$('[data-gallery-filter]');
    filters.forEach((btn) => btn.addEventListener('click', () => {
      filters.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('is-active'); btn.setAttribute('aria-pressed', 'true');
      const c = btn.dataset.galleryFilter;
      buttons.forEach((el) => {
        const show = c === 'todas' || el.dataset.cat === c;
        el.classList.toggle('is-hidden', !show);
        el.classList.remove('is-entering');
        if (show) { void el.offsetWidth; el.classList.add('is-entering'); }
      });
    }));

    // Lightbox
    const lb = $('#lightbox');
    if (!lb) return;
    const img = $('.lightbox__img', lb);
    const cap = $('.lightbox__caption', lb);
    const count = $('.lightbox__count', lb);
    let visible = []; let pos = 0; let lastFocus = null;

    const show = (p) => {
      pos = (p + visible.length) % visible.length;
      const g = items[visible[pos]];
      img.classList.remove('is-switching'); void img.offsetWidth; img.classList.add('is-switching');
      img.src = g.src; img.alt = g.titulo;
      cap.textContent = g.titulo;
      count.textContent = `${pad(pos + 1)} / ${pad(visible.length)}`;
    };
    const open = (index, trigger) => {
      lastFocus = trigger;
      visible = buttons.filter((b) => !b.classList.contains('is-hidden')).map((b) => Number(b.dataset.index));
      show(Math.max(0, visible.indexOf(index)));
      lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(() => $('.lightbox__close', lb).focus(), 60);
    };
    const close = () => {
      lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lastFocus && lastFocus.focus();
    };
    buttons.forEach((b) => b.addEventListener('click', () => open(Number(b.dataset.index), b)));
    $('.lightbox__close', lb).addEventListener('click', close);
    $('.lightbox__prev', lb).addEventListener('click', () => show(pos - 1));
    $('.lightbox__next', lb).addEventListener('click', () => show(pos + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(pos - 1);
      if (e.key === 'ArrowRight') show(pos + 1);
      if (e.key === 'Tab') trapFocus(e, lb);
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(pos + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ========================================================================
     MODALIDADES — destaca a modalidade visível no menu de pílulas
     ======================================================================== */
  function initPillNav() {
    const pills = $$('.pill-nav [href^="#"]');
    if (!pills.length || !('IntersectionObserver' in window)) return;
    const map = new Map(pills.map((p) => [p.getAttribute('href').slice(1), p]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        pills.forEach((p) => p.classList.remove('is-active'));
        const p = map.get(en.target.id);
        if (p) { p.classList.add('is-active'); p.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ========================================================================
     FORMULÁRIO DE CONTATO → WhatsApp
     (quando houver back-end, enviar também via fetch POST para /api/contatos)
     ======================================================================== */
  function initContactForm() {
    const form = $('#formulario');
    if (!form) return;

    // Pré-seleção via URL: contato.html?modalidade=Ballet&interesse=Matrícula
    const params = new URLSearchParams(location.search);
    const mod = params.get('modalidade');
    if (mod && form.modalidade) {
      const opt = Array.from(form.modalidade.options).find((o) => o.value.toLowerCase() === mod.toLowerCase());
      if (opt) form.modalidade.value = opt.value;
    }
    const int = params.get('interesse');
    if (int) { const r = $$('input[name="interesse"]', form).find((i) => i.value.toLowerCase() === int.toLowerCase()); if (r) r.checked = true; }

    // Máscara de telefone
    const tel = form.telefone;
    tel && tel.addEventListener('input', () => {
      const d = tel.value.replace(/\D/g, '').slice(0, 11);
      let out = d;
      if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
      if (d.length > 7) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
      tel.value = out;
    });

    const setError = (field, msg) => {
      const wrap = field.closest('.field');
      wrap.classList.toggle('has-error', !!msg);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      const err = $('.field__error', wrap);
      if (err) err.textContent = msg || '';
    };
    const validate = () => {
      let ok = true;
      const nome = form.nome.value.trim();
      if (nome.length < 3) { setError(form.nome, 'Informe seu nome completo.'); ok = false; } else setError(form.nome, '');
      const digits = form.telefone.value.replace(/\D/g, '');
      if (digits.length < 10) { setError(form.telefone, 'Informe um WhatsApp válido com DDD.'); ok = false; } else setError(form.telefone, '');
      return ok;
    };
    $$('input, select, textarea', form).forEach((el) => el.addEventListener('blur', () => { if (el.closest('.has-error')) validate(); }));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) { const f = $('.has-error input', form); f && f.focus(); return; }
      const v = (name) => (form[name] ? form[name].value.trim() : '');
      const interesse = ($('input[name="interesse"]:checked', form) || {}).value || 'Informações';
      const lines = [
        'Olá! Vim pelo site da Escola de Dança Márcia Dy. ✨',
        '',
        `*Interesse:* ${interesse}`,
        `*Modalidade:* ${v('modalidade') || 'Ainda não sei'}`,
        `*Nome:* ${v('nome')}`
      ];
      if (v('aluno')) lines.push(`*Aluno(a):* ${v('aluno')}${v('idade') ? ` (${v('idade')} anos)` : ''}`);
      else if (v('idade')) lines.push(`*Idade do(a) aluno(a):* ${v('idade')} anos`);
      lines.push(`*WhatsApp:* ${v('telefone')}`);
      if (v('mensagem')) lines.push('', v('mensagem'));
      const url = waLink(lines.join('\n'));
      const win = window.open(url, '_blank');
      if (win) win.opener = null; else location.href = url;
      toast('Abrimos o WhatsApp com a sua mensagem pronta. É só enviar!');
    });
  }

  /* Ano no rodapé ----------------------------------------------------------- */
  function initYear() { $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); }); }

  /* Inicialização ----------------------------------------------------------- */
  function init() {
    initStars();
    initSparks();
    initHeader();
    initWhatsAppLinks();
    initYear();
    initReveal();
    initCounters();
    initParallax();
    initPillNav();
    initContactForm();
    initHomeEvents();
    initEventsPage();
    initGallery();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
