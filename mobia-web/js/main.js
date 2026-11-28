/* =========================================================
   MÖBIA · v3 · JavaScript (vanilla, sin dependencias)
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => reduceMQ.matches;
  const SVGNS = 'http://www.w3.org/2000/svg';

  /* ---------- Cabecera: estado al hacer scroll ---------- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menú móvil accesible ---------- */
  const menuBtn = $('.menu-btn');
  const nav = $('#nav');
  const mobileMQ = window.matchMedia('(max-width: 860px)');

  function setMenu(open, returnFocus) {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Cerrar' : 'Menú';
    if (open) $('a', nav).focus();
    else if (returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a') && mobileMQ.matches) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (!nav.classList.contains('is-open')) return;
    if (e.key === 'Escape') { setMenu(false, true); return; }
    if (e.key !== 'Tab') return;
    // Trampa de foco: botón + enlaces del menú
    const items = [menuBtn, ...$$('a', nav)];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  mobileMQ.addEventListener('change', () => setMenu(false));

  /* ---------- Ancla activa en la navegación ---------- */
  const navMap = { consultoria: 'consultoria', planes: 'consultoria', ecosystem: 'ecosystem', noticias: 'noticias', proximamente: 'noticias', contacto: 'contacto' };
  const navLinks = $$('.nav ul a');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const key = navMap[en.target.id];
      navLinks.forEach((a) => {
        const on = !!key && a.getAttribute('href') === '#' + key;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach((s) => spy.observe(s));

  /* ---------- Aparición al entrar en viewport ---------- */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced()) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        // Escalonado suave entre hermanos
        const sibs = el.parentElement ? $$(':scope > [data-reveal]', el.parentElement) : [];
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 80 + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Hero: cinta de flujo (líneas finas que giran como una Möbius) ---------- */
  (function heroFlow() {
    const svg = $('#flow');
    if (!svg) return;
    const W = 1600, H = 900, N = 22, STEP = 20;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const ribs = [];
    for (let i = 0; i < N; i++) {
      const p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('class', 'rib');
      const s = i / (N - 1) - 0.5;
      p.setAttribute('stroke-opacity', (0.05 + 0.13 * (1 - Math.abs(s) * 2)).toFixed(3));
      svg.appendChild(p);
      ribs.push({ el: p, s });
    }
    // Dos pulsos de luz: azul (Consultoría) y violeta (Ecosystem)
    const pulses = [
      { idx: 6, color: '#29B6F6', speed: 0.045, phase: 0 },
      { idx: 15, color: '#9B7BFF', speed: 0.035, phase: 0.55 }
    ].map((o) => {
      const p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('class', 'pulse');
      p.setAttribute('stroke', o.color);
      svg.appendChild(p);
      return Object.assign(o, { el: p });
    });

    function shape(t) {
      ribs.forEach((r) => {
        let d = '';
        for (let x = -100; x <= W + 100; x += STEP) {
          const u = x / W;
          const cy = 360 + 110 * Math.sin(u * Math.PI * 1.15 + 0.5 + t * 0.12);
          const spread = 210 * Math.cos(u * Math.PI * 1.7 - 0.5 + t * 0.18);
          const y = cy + r.s * spread + 18 * r.s * Math.sin(u * 9 + t * 0.3);
          d += (d ? 'L' : 'M') + x + ' ' + y.toFixed(1);
        }
        r.el.setAttribute('d', d);
      });
      pulses.forEach((p) => p.el.setAttribute('d', ribs[p.idx].el.getAttribute('d')));
    }

    let len = 2200;
    function drawPulses(t) {
      pulses.forEach((p) => {
        const seg = 160;
        p.el.setAttribute('stroke-dasharray', `${seg} ${len + seg}`);
        const k = ((t * p.speed + p.phase) % 1);
        p.el.setAttribute('stroke-dashoffset', String(seg - k * (len + seg)));
      });
    }

    shape(0);
    try { len = pulses[0].el.getTotalLength() || len; } catch (e) { /* noop */ }
    drawPulses(0.3);
    if (reduced()) return;

    let visible = true, raf = 0, start = performance.now();
    const loop = (now) => {
      const t = (now - start) / 1000;
      shape(t);
      drawPulses(t);
      raf = requestAnimationFrame(loop);
    };
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    }).observe(svg);
  })();

  /* ---------- Ecosystem: mapa de cadena de valor (DEMO) ---------- */
  const VALUE_CHAIN = {
    demo: true,
    disclaimer: 'Datos ficticios de demostración.',
    producto: 'Cuadro eléctrico industrial',
    eslabones: [
      { id: 'materiales', nombre: 'Chapa y materiales', descripcion: 'Chapa y perfiles para la envolvente.', inputs: ['Bobina de acero', 'Acero inoxidable', 'Perfiles DIN'], outputs: ['Chapa a formato', 'Perfiles', 'Tornillería'], capacidades: ['Corte de bobina', 'Corte a medida', 'Entrega JIT'], empresas: 42, verificadas: 18 },
      { id: 'corte-plegado', nombre: 'Corte y plegado', descripcion: 'Chapa convertida en piezas de envolvente.', inputs: ['Chapa a formato', 'Planos DXF/STEP'], outputs: ['Piezas plegadas', 'Placas de montaje', 'Envolvente en bruto'], capacidades: ['Corte láser', 'Plegado CNC', 'Soldadura MIG/TIG'], empresas: 67, verificadas: 29 },
      { id: 'tratamiento-superficial', nombre: 'Tratamiento superficial', descripcion: 'Protección y acabado de la envolvente.', inputs: ['Envolvente en bruto', 'Color RAL', 'Clase de corrosión'], outputs: ['Envolvente pintada', 'Piezas galvanizadas', 'Informe de espesor'], capacidades: ['Pintura en polvo', 'Galvanizado', 'Cincado'], empresas: 38, verificadas: 15 },
      { id: 'aparamenta', nombre: 'Aparamenta', descripcion: 'Componentes eléctricos y de control.', inputs: ['Esquema eléctrico', 'BOM'], outputs: ['Protecciones', 'Contactores y relés', 'PLC y HMI'], capacidades: ['Distribución multimarca', 'Kitting', 'Programación PLC'], empresas: 54, verificadas: 22 },
      { id: 'montaje-cableado', nombre: 'Montaje y cableado', descripcion: 'Envolvente, aparamenta y cableado, integrados.', inputs: ['Envolvente acabada', 'Kit de aparamenta', 'Esquemas'], outputs: ['Cuadro cableado', 'Dossier de montaje'], capacidades: ['Cuadros BT', 'Embarrado de cobre', 'Serie y bajo pedido'], empresas: 73, verificadas: 31 },
      { id: 'ensayo-certificacion', nombre: 'Ensayo', descripcion: 'Verificación antes del envío.', inputs: ['Cuadro montado', 'Protocolo de ensayos'], outputs: ['Informe de ensayos', 'Declaración de conformidad', 'Acta FAT'], capacidades: ['Ensayos UNE-EN 61439', 'Aislamiento', 'FAT con cliente'], empresas: 21, verificadas: 9 }
    ],
    relaciones: [
      ['materiales', 'corte-plegado'], ['corte-plegado', 'tratamiento-superficial'],
      ['tratamiento-superficial', 'montaje-cableado'], ['aparamenta', 'montaje-cableado'],
      ['montaje-cableado', 'ensayo-certificacion']
    ],
    fichas: [
      { eslabon: 'tratamiento-superficial', nombre: 'Empresa Demo A', ubicacion: 'Valencia (demo)', capacidad: 'Pintura en polvo', verificacion: 'Verificada', promocion: true },
      { eslabon: 'tratamiento-superficial', nombre: 'Empresa Demo B', ubicacion: 'Castellón (demo)', capacidad: 'Galvanizado', verificacion: 'Verificada', promocion: true },
      { eslabon: 'tratamiento-superficial', nombre: 'Empresa Demo C', ubicacion: 'Alicante (demo)', capacidad: 'Cincado', verificacion: 'Declarada', promocion: false }
    ]
  };
  // Posiciones (% del lienzo): escritorio en horizontal, móvil en vertical
  const POS = {
    wide: { materiales: [10, 36], 'corte-plegado': [30, 36], 'tratamiento-superficial': [50, 36], aparamenta: [50, 68], 'montaje-cableado': [71, 52], 'ensayo-certificacion': [90, 52] },
    narrow: { materiales: [8, 8], 'corte-plegado': [8, 27], 'tratamiento-superficial': [8, 47], aparamenta: [66, 58], 'montaje-cableado': [8, 70], 'ensayo-certificacion': [8, 91] }
  };

  (function valueChain() {
    const canvas = $('#map-canvas'), svg = $('#map-lines'), panel = $('#map-panel');
    if (!canvas) return;
    const narrowMQ = window.matchMedia('(max-width: 640px)');
    const byId = Object.fromEntries(VALUE_CHAIN.eslabones.map((e) => [e.id, e]));
    let active = 'tratamiento-superficial';

    const nodes = VALUE_CHAIN.eslabones.map((e) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'node';
      b.textContent = e.nombre;
      b.dataset.id = e.id;
      b.addEventListener('click', () => select(e.id));
      canvas.appendChild(b);
      return b;
    });

    const links = VALUE_CHAIN.relaciones.map(([a, b]) => {
      const base = document.createElementNS(SVGNS, 'path');
      const flow = document.createElementNS(SVGNS, 'path');
      flow.setAttribute('class', 'flow');
      svg.append(base, flow);
      return { a, b, base, flow };
    });

    function layout() {
      const pos = narrowMQ.matches ? POS.narrow : POS.wide;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      nodes.forEach((n) => {
        const [x, y] = pos[n.dataset.id];
        n.style.left = x + '%';
        n.style.top = y + '%';
      });
      links.forEach((l) => {
        const [x1, y1] = pos[l.a].map((v, i) => (v / 100) * (i ? h : w));
        const [x2, y2] = pos[l.b].map((v, i) => (v / 100) * (i ? h : w));
        let d;
        if (narrowMQ.matches && x1 !== x2) {
          // Móvil: la rama se incorpora al eje vertical por arriba
          d = `M${x1} ${y1}C${x2} ${y1} ${x2} ${y1} ${x2} ${y2}`;
        } else if (Math.abs(x2 - x1) >= Math.abs(y2 - y1)) {
          const mx = (x1 + x2) / 2;
          d = `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
        } else {
          const my = (y1 + y2) / 2;
          d = `M${x1} ${y1}C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
        }
        l.base.setAttribute('d', d);
        l.flow.setAttribute('d', d);
      });
    }

    const list = (arr) => arr.join(' · ');
    function select(id) {
      active = id;
      const e = byId[id];
      nodes.forEach((n) => {
        const on = n.dataset.id === id;
        n.classList.toggle('is-active', on);
        n.setAttribute('aria-pressed', String(on));
      });
      links.forEach((l) => {
        const on = l.a === id || l.b === id;
        l.base.classList.toggle('is-on', on);
        l.flow.classList.toggle('is-on', on);
      });
      panel.innerHTML = `
        <h3 class="panel__name">${e.nombre}</h3>
        <p class="panel__desc">${e.descripcion}</p>
        <div class="panel__cols">
          <div><h4>Entran</h4><p>${list(e.inputs)}</p></div>
          <div><h4>Salen</h4><p>${list(e.outputs)}</p></div>
          <div><h4>Capacidades</h4><p>${list(e.capacidades)}</p></div>
        </div>
        <p class="panel__count"><b>${e.empresas}</b> empresas · <b>${e.verificadas}</b> verificadas</p>
        <button type="button" class="btn btn--small btn--line panel__btn" aria-expanded="false" aria-controls="fichas">Ver empresas</button>
        <div class="fichas" id="fichas" hidden></div>`;
      const btn = $('.panel__btn', panel), box = $('#fichas', panel);
      btn.addEventListener('click', () => {
        const open = box.hidden;
        if (open && !box.childElementCount) {
          const fichas = VALUE_CHAIN.fichas.filter((f) => f.eslabon === id);
          box.innerHTML = fichas.length
            ? fichas.map((f) => `<div class="ficha"><b>${f.nombre}</b><span>${f.ubicacion} · ${f.capacidad}</span><span>${f.verificacion}${f.promocion ? ' · Promoción' : ''}</span></div>`).join('')
            : '<p class="ficha"><span>Sin fichas de ejemplo en este eslabón.</span></p>';
        }
        box.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Ocultar empresas' : 'Ver empresas';
      });
    }

    layout();
    select(active);
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(canvas);
    else window.addEventListener('resize', layout);
  })();

  /* ---------- Noticias: noria continua ---------- */
  (function noria() {
    const wrap = $('#noria'), track = $('#noria-track');
    if (!wrap) return;
    const data = (window.MOBIA_NEWS && Array.isArray(window.MOBIA_NEWS.items)) ? window.MOBIA_NEWS.items.slice() : [];
    const ctrl = $('.news__ctrl');
    if (!data.length) {
      wrap.innerHTML = '<p class="noria__empty">Volvemos pronto.</p>';
      ctrl.hidden = true;
      return;
    }
    const COLORS = { energia: '#A4D42A', industria: '#FF7A1A', cadena: '#9B7BFF', datos: '#29B6F6', robotica: '#29B6F6' };
    const fmt = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const safeUrl = (u) => (/^https?:\/\//i.test(u) ? u : '#');
    const date = (d) => { const t = new Date(d + 'T12:00:00'); return isNaN(t) ? '' : fmt.format(t).replace('.', ''); };

    data.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const card = (n, clone) => `
      <li${clone ? ' aria-hidden="true"' : ''}>
        <a class="card" href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener" style="--c:${COLORS[n.category] || '#8E98A2'}"${clone ? ' tabindex="-1"' : ''}>
          <span class="card__dot" aria-hidden="true"></span>
          <h3 class="card__title">${esc(n.title)}</h3>
          <p class="card__angle"><b>MÖBIA:</b> ${esc(n.angulo)}</p>
          <p class="card__meta">${esc(n.source)} · <time datetime="${esc(n.date)}">${date(n.date)}</time><span class="sr-only"> (se abre en una pestaña nueva)</span></p>
        </a>
      </li>`;
    track.innerHTML = data.map((n) => card(n, false)).join('') + data.map((n) => card(n, true)).join('');

    const items = $$(':scope > li', track);
    const SPEED = 26; // px/s, desplazamiento lento
    let x = 0, setW = 0, last = 0, raf = 0;
    let hover = false, focus = false, userPaused = reduced(), onScreen = false, tween = null;
    const pauseBtn = $('#news-pause');

    const measure = () => { setW = items[data.length].offsetLeft; };
    const step = () => (items[0] ? items[0].offsetWidth : 320);
    const wrapX = (v) => ((v % setW) + setW) % setW;
    const paint = () => { track.style.transform = `translate3d(${-wrapX(x)}px,0,0)`; };

    function syncPause() {
      pauseBtn.setAttribute('aria-pressed', String(userPaused));
      pauseBtn.setAttribute('aria-label', userPaused ? 'Reanudar' : 'Pausar');
    }

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (tween) {
        const k = Math.min((now - tween.t0) / tween.dur, 1);
        const e = 1 - Math.pow(1 - k, 3);
        x = tween.from + (tween.to - tween.from) * e;
        if (k >= 1) tween = null;
      } else if (!hover && !focus && !userPaused) {
        x += SPEED * dt;
      }
      paint();
      raf = onScreen ? requestAnimationFrame(frame) : 0;
    }
    function run() { if (!raf && onScreen) { last = performance.now(); raf = requestAnimationFrame(frame); } }

    function go(dir) {
      const s = step();
      const base = Math.round(x / s) * s;
      const to = base + dir * s;
      if (reduced()) { x = to; paint(); return; }
      tween = { from: x, to, t0: performance.now(), dur: 650 };
      run();
    }

    $('#news-prev').addEventListener('click', () => go(-1));
    $('#news-next').addEventListener('click', () => go(1));
    pauseBtn.addEventListener('click', () => { userPaused = !userPaused; syncPause(); });
    wrap.addEventListener('mouseenter', () => { hover = true; });
    wrap.addEventListener('mouseleave', () => { hover = false; });
    wrap.addEventListener('focusin', (e) => {
      focus = true;
      // Mantener visible la tarjeta enfocada con teclado
      const li = e.target.closest('li');
      if (!li) return;
      wrap.scrollLeft = 0;
      const left = li.offsetLeft - wrapX(x);
      if (left < 0 || left + li.offsetWidth > wrap.clientWidth) { x = li.offsetLeft; tween = null; paint(); }
    });
    wrap.addEventListener('focusout', (e) => { if (!wrap.contains(e.relatedTarget)) focus = false; });

    // Táctil: primer toque revela el ángulo MÖBIA, el segundo abre la noticia
    const noHover = window.matchMedia('(hover: none)');
    track.addEventListener('click', (e) => {
      const a = e.target.closest('.card');
      if (!a || !noHover.matches || a.classList.contains('is-open')) return;
      e.preventDefault();
      $$('.card.is-open', track).forEach((c) => c.classList.remove('is-open'));
      a.classList.add('is-open');
      hover = true;
      clearTimeout(a._t);
      a._t = setTimeout(() => { a.classList.remove('is-open'); hover = false; }, 6000);
    });

    measure();
    syncPause();
    paint();
    window.addEventListener('resize', () => { measure(); paint(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); paint(); });
    new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; if (onScreen) run(); }).observe(wrap);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) last = performance.now(); });
  })();

  /* ---------- Preselección del motivo (planes, Ecosystem, Avísame) ---------- */
  const motivo = $('#f-motivo');
  $$('[data-motivo]').forEach((a) => a.addEventListener('click', () => {
    motivo.value = a.dataset.motivo;
    motivo.dispatchEvent(new Event('change'));
  }));

  /* ---------- Formulario: validación + envío por mailto ---------- */
  (function form() {
    const f = $('#form');
    if (!f) return;
    const status = $('#form-status');
    const btn = $('button[type="submit"]', f);
    const fields = {
      name: $('#f-name'), email: $('#f-email'), company: $('#f-company'),
      motivo: $('#f-motivo'), msg: $('#f-msg'), privacy: $('#f-privacy')
    };
    const isNotify = () => /^Avísame/.test(fields.motivo.value);

    function check(key) {
      const el = fields[key];
      let err = '';
      if (key === 'privacy') err = el.checked ? '' : 'Necesitamos tu consentimiento.';
      else if (key === 'msg') err = (!el.value.trim() && !isNotify()) ? 'Obligatorio.' : '';
      else if (!el.value.trim()) err = 'Obligatorio.';
      else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) err = 'Email no válido.';
      const box = $('#e-' + key);
      box.textContent = err;
      el.closest('.field').classList.toggle('is-invalid', !!err);
      el.setAttribute('aria-invalid', String(!!err));
      if (err) el.setAttribute('aria-describedby', box.id); else el.removeAttribute('aria-describedby');
      return !err;
    }

    Object.keys(fields).forEach((k) => {
      const ev = (k === 'privacy' || k === 'motivo') ? 'change' : 'input';
      fields[k].addEventListener(ev, () => { if (fields[k].closest('.field').classList.contains('is-invalid')) check(k); });
    });
    fields.motivo.addEventListener('change', () => {
      fields.msg.required = !isNotify();
      if (fields.msg.closest('.field').classList.contains('is-invalid')) check('msg');
    });

    f.addEventListener('submit', (e) => {
      e.preventDefault();
      status.className = 'form__status';
      status.textContent = '';
      const bad = Object.keys(fields).filter((k) => !check(k));
      if (bad.length) { fields[bad[0]].focus(); return; }
      btn.disabled = true;
      btn.textContent = 'Enviando…';
      try {
        const v = (k) => fields[k].value.trim();
        const body = `Nombre: ${v('name')}\nEmail: ${v('email')}\nEmpresa: ${v('company')}\nMotivo: ${v('motivo')}\n\n${v('msg')}`;
        const href = 'mailto:hola@mobia.es?subject=' + encodeURIComponent('Web MÖBIA · ' + v('motivo')) + '&body=' + encodeURIComponent(body);
        window.location.href = href;
        status.classList.add('is-ok');
        status.textContent = 'Hecho. Te escribimos pronto.';
        f.reset();
        fields.msg.required = true;
      } catch (err) {
        status.classList.add('is-err');
        status.textContent = 'No se ha enviado. Inténtalo de nuevo o escríbenos a hola@mobia.es.';
      } finally {
        setTimeout(() => { btn.disabled = false; btn.textContent = 'Enviar'; }, 600);
      }
    });
  })();

  /* ---------- Cookies (una línea) ---------- */
  (function cookies() {
    const bar = $('#cookies');
    const KEY = 'mobia-cookies';
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* file:// o modo privado */ }
    if (saved) return;
    bar.hidden = false;
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cookies]');
      if (!b) return;
      try { localStorage.setItem(KEY, b.dataset.cookies); } catch (err) { /* noop */ }
      bar.hidden = true;
    });
  })();
})();
