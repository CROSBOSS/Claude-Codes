/* ==========================================================================
   MÖBIA · Interacciones (vanilla JS, sin dependencias)
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Utilidades ------------------------------------------------------------ */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // Separador de miles con punto (es-ES no agrupa números de 4 cifras por defecto)
  function fmtInt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function parseISODate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function fmtDate(s, long) {
    var d = parseISODate(s);
    if (!d) return '';
    return d.toLocaleDateString('es-ES', long
      ? { day: 'numeric', month: 'long', year: 'numeric' }
      : { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function storage(key, val) {
    try {
      if (val === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, val);
    } catch (e) { return null; }
  }

  /* 1. Cabecera: estado al hacer scroll, menú móvil, ancla activa ---------- */
  var header = $('.site-header');
  var navToggle = $('.nav-toggle');
  var nav = $('#main-nav');
  var rail = $('.flow-rail');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    root.classList.toggle('is-scrolled', y > 20);
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    if (rail) rail.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setNav(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    $('.nav-toggle__label', navToggle).textContent = open ? 'Cerrar' : 'Menú';
    nav.classList.toggle('is-open', open);
    doc.body.classList.toggle('nav-open', open);
    if (open) { var first = $('a', nav); if (first) first.focus(); }
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && nav.classList.contains('is-open')) setNav(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (e.key === 'Escape') { setNav(false); navToggle.focus(); return; }
      if (e.key === 'Tab') {
        // Trampa de foco: botón de menú + enlaces del panel
        var items = [navToggle].concat($$('a', nav));
        // El botón va después del panel en el DOM: se calcula el siguiente a mano
        var i = items.indexOf(doc.activeElement);
        var n = items.length;
        e.preventDefault();
        items[i === -1 ? 0 : (i + (e.shiftKey ? -1 : 1) + n) % n].focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024 && nav.classList.contains('is-open')) setNav(false);
    });
  }

  // Ancla activa + color del carril según la sección visible
  var navLinks = $$('.main-nav a[href^="#"]:not(.btn)');
  var sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
        var acc = getComputedStyle(en.target).getPropertyValue('--accent').trim();
        if (acc && rail) rail.style.setProperty('--rail', acc);
        if (acc) nav.style.setProperty('--nav-accent', acc);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { secObs.observe(s); });
  }

  /* 2. Ticker: duplica la lista para un bucle continuo -------------------- */
  var tickerTrack = $('.ticker__track');
  if (tickerTrack) {
    var list = $('.ticker__list', tickerTrack);
    var clone = list.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    $$('a', clone).forEach(function (a) { a.tabIndex = -1; });
    tickerTrack.appendChild(clone);
  }

  /* 3. Apariciones con IntersectionObserver + contadores ------------------ */
  var reveals = $$('.reveal');
  reveals.forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('reveal'); });
    var i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty('--d', (Math.min(i, 5) * 0.08) + 's');
  });

  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    if (reduceMotion.matches) { el.textContent = fmtInt(target) + suffix; return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmtInt(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = '0' + suffix;
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-visible');
        $$('[data-count]', en.target).forEach(animateCount);
        if (en.target.hasAttribute('data-count')) animateCount(en.target);
        $$('[data-countdown]', en.target).forEach(animateCountdown);
        $$('[data-clock]', en.target).forEach(animateClock);
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* 3b. HECHO: contador de páginas 200 → 1 y reloj de bolsa 36:00 h ------- */
  function tween(dur, fn) {
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      fn(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function setPages(el, n, from) {
    el.textContent = n;
    var bar = el.parentNode.querySelector('.meter__pages span');
    if (bar) bar.style.setProperty('--w', Math.max(0.5, n / from * 100).toFixed(2) + '%');
  }
  function setClock(el, mins, total) {
    var h = Math.floor(mins / 60), m = Math.floor(mins % 60);
    el.textContent = (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
    var ring = el.parentNode.querySelector('.meter__ring-fill');
    if (ring) ring.style.setProperty('--off', (100 - mins / total * 100).toFixed(2));
  }
  function animateCountdown(el) {
    var from = +el.getAttribute('data-countdown'), to = +el.getAttribute('data-to');
    if (reduceMotion.matches) { setPages(el, to, from); return; }
    tween(2000, function (e) { setPages(el, Math.round(from - (from - to) * e), from); });
  }
  function animateClock(el) {
    var total = +el.getAttribute('data-clock') * 60;
    if (reduceMotion.matches) { setClock(el, total, total); return; }
    tween(2200, function (e) { setClock(el, total * e, total); });
  }
  // Estado inicial (antes de entrar en viewport) solo si hay animación
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    $$('[data-countdown]').forEach(function (el) { setPages(el, +el.getAttribute('data-countdown'), +el.getAttribute('data-countdown')); });
    $$('[data-clock]').forEach(function (el) { setClock(el, 0, 1); });
  } else {
    $$('[data-countdown]').forEach(function (el) { setPages(el, +el.getAttribute('data-to'), +el.getAttribute('data-countdown')); });
  }

  /* 3c. HECHO: letras H-E-C-H-O sticky que avanzan con el scroll ---------- */
  (function initPhases() {
    var letters = $$('.hecho-letters .hl');
    var phases = $$('.phase');
    if (!letters.length || !phases.length) return;
    var progress = $('.phases__progress span');
    var count = $('.phases__count'), name = $('.phases__name');
    function activate(i) {
      letters.forEach(function (l, k) {
        l.classList.toggle('is-active', k === i);
        l.classList.toggle('is-done', k < i);
        if (k === i) l.setAttribute('aria-current', 'step'); else l.removeAttribute('aria-current');
      });
      phases.forEach(function (p, k) { p.classList.toggle('is-active', k === i); });
      if (progress) progress.parentNode.style.setProperty('--p', ((i + 1) / phases.length * 100) + '%');
      if (count) count.textContent = '0' + (i + 1) + ' / 0' + phases.length;
      var h = $('.phase__name', phases[i]);
      if (name && h) name.textContent = h.textContent;
    }
    activate(0);
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) activate(phases.indexOf(en.target)); });
      }, { rootMargin: '-45% 0px -50% 0px' });
      phases.forEach(function (p) { obs.observe(p); });
    }
    letters.forEach(function (l, i) {
      l.addEventListener('click', function () {
        var t = phases[i];
        t.setAttribute('tabindex', '-1');
        t.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
        t.focus({ preventScroll: true });
        activate(i);
      });
    });
  })();

  /* 3d. Alias de anclas antiguas (enlaces ya compartidos) ------------------ */
  (function initAliases() {
    var ALIAS = { 'operaciones': 'consultoria', 'metodo': 'hecho', 'industrial-energy': 'proximamente' };
    function fix() {
      var h = decodeURIComponent(location.hash.slice(1));
      if (!ALIAS[h]) return false;
      var t = doc.getElementById(ALIAS[h]);
      if (history.replaceState) history.replaceState(null, '', '#' + ALIAS[h]);
      if (t) t.scrollIntoView({ behavior: 'instant', block: 'start' });
      return true;
    }
    var fixed = fix();
    window.addEventListener('hashchange', fix);
    // Recoloca tras cargar fuentes e imágenes SVG (la altura de la página cambia)
    function rescroll() {
      var t = doc.getElementById(location.hash.slice(1));
      if (t) t.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    if (fixed) window.addEventListener('load', function () {
      rescroll();
      // Las fuentes web pueden cambiar la altura después de "load"
      if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { setTimeout(rescroll, 120); });
    });
  })();

  /* 4. Mapa interactivo de cadena de valor (DEMO) ------------------------- */
  var VC_ICONS = {
    'layers': '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
    'scissors': '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5L20 19M8.5 16.5L20 5"/>',
    'spray': '<rect x="4" y="9" width="8" height="12" rx="1.5"/><path d="M6 9V6h4v3M10 6h2"/><path d="M15 6h.01M18 4h.01M18 8h.01M21 6h.01M15 10h.01M21 10h.01"/>',
    'cpu': '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    'wrench': '<path d="M14.7 6.3a4.5 4.5 0 0 0-5.9 5.9L3 18l3 3 5.8-5.8a4.5 4.5 0 0 0 5.9-5.9l-2.9 2.9-2.4-.6-.6-2.4z"/>',
    'badge-check': '<path d="M12 2.5l2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.9-2.4-1.8 1-2.8-1-2.8 2.4-1.8.9-2.9 3 .2z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'
  };
  var VC_AREAS = {
    'materiales': 'materiales', 'corte-plegado': 'corte', 'tratamiento-superficial': 'tratamiento',
    'aparamenta': 'aparamenta', 'montaje-cableado': 'montaje', 'ensayo-certificacion': 'ensayo'
  };

  (function initValueChain() {
    var dataEl = $('#value-chain-data');
    var nodesEl = $('#vc-nodes');
    var linksEl = $('#vc-links');
    var panel = $('#vc-panel');
    var graph = $('#vc-graph');
    if (!dataEl || !nodesEl || !panel) return;
    var data;
    try { data = JSON.parse(dataEl.textContent); } catch (e) { return; }
    var eslabones = (data.eslabones || []).slice().sort(function (a, b) { return a.orden - b.orden; });
    var byId = {};
    eslabones.forEach(function (e) { byId[e.id] = e; });
    var current = null;

    var meta = $('#vc-meta');
    if (meta) meta.textContent = 'Producto: ' + data.producto + ' · Geografía: ' + data.geografia + ' · Actualizado: ' + data.actualizado;

    // Nodos
    nodesEl.innerHTML = eslabones.map(function (e) {
      return '<button type="button" class="vc-node" data-id="' + esc(e.id) + '" aria-pressed="false" style="grid-area:' + (VC_AREAS[e.id] || 'auto') + '">' +
        '<span class="vc-node__top"><svg class="vc-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (VC_ICONS[e.icono] || '') + '</svg>' +
        '<span class="vc-node__ord">' + String(e.orden).padStart(2, '0') + '</span></span>' +
        '<span class="vc-node__name">' + esc(e.nombre) + '</span>' +
        '<span class="vc-node__count"><b>' + e.empresas + '</b> empresas · DEMO</span>' +
        '</button>';
    }).join('');

    // Conectores SVG calculados a partir de la posición real de los nodos
    function drawLinks() {
      if (!linksEl) return;
      var g = graph.getBoundingClientRect();
      var out = '<defs><marker id="vcArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#9B7BFF"/></marker></defs>';
      (data.relaciones || []).forEach(function (r) {
        var a = $('.vc-node[data-id="' + r.de + '"]', nodesEl);
        var b = $('.vc-node[data-id="' + r.a + '"]', nodesEl);
        if (!a || !b) return;
        var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        var A = { l: ra.left - g.left, r: ra.right - g.left, t: ra.top - g.top, b: ra.bottom - g.top };
        var B = { l: rb.left - g.left, r: rb.right - g.left, t: rb.top - g.top, b: rb.bottom - g.top };
        A.cx = (A.l + A.r) / 2; A.cy = (A.t + A.b) / 2; B.cx = (B.l + B.r) / 2; B.cy = (B.t + B.b) / 2;
        var dx = B.cx - A.cx, dy = B.cy - A.cy, d;
        var h = A.b - A.t;
        if (Math.abs(dx) < 20 && Math.abs(dy) > h * 2.2) {
          // Mismo eje vertical saltando un nodo: rodear por la derecha
          var x = Math.max(A.r, B.r) + 18;
          d = 'M' + A.r + ' ' + A.cy + ' C' + x + ' ' + A.cy + ' ' + x + ' ' + B.cy + ' ' + (B.r + 4) + ' ' + B.cy;
        } else if (Math.abs(dx) >= Math.abs(dy)) {
          var sx = dx > 0 ? A.r : A.l, ex = dx > 0 ? B.l - 4 : B.r + 4, mx = (sx + ex) / 2;
          d = 'M' + sx + ' ' + A.cy + ' C' + mx + ' ' + A.cy + ' ' + mx + ' ' + B.cy + ' ' + ex + ' ' + B.cy;
        } else {
          var sy = dy > 0 ? A.b : A.t, ey = dy > 0 ? B.t - 4 : B.b + 4, my = (sy + ey) / 2;
          d = 'M' + A.cx + ' ' + sy + ' C' + A.cx + ' ' + my + ' ' + B.cx + ' ' + my + ' ' + B.cx + ' ' + ey;
        }
        var on = current && (r.de === current || r.a === current) ? ' is-active' : '';
        out += '<path class="vc__link' + on + '" d="' + d + '" marker-end="url(#vcArrow)"/>';
        out += '<path class="vc__link vc__link--flow' + on + '" d="' + d + '"/>';
      });
      linksEl.innerHTML = out;
    }

    function list(items, cls) {
      return '<ul' + (cls ? ' class="' + cls + '"' : '') + '>' + (items || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
    }

    function renderPanel(e) {
      var pct = e.empresas ? Math.round(e.verificadas / e.empresas * 100) : 0;
      panel.innerHTML =
        '<div class="vc-panel">' +
        '<div class="vc-panel__head"><h4 class="visually-hidden">Eslabón seleccionado</h4><p class="vc-panel__title">' + esc(e.nombre) + '</p><span class="pill pill--demo">DEMO</span></div>' +
        '<p class="vc-panel__desc">' + esc(e.descripcion) + '</p>' +
        '<div class="vc-panel__count"><span>' + e.empresas + ' empresas · ' + e.verificadas + ' verificadas</span><span class="pill pill--demo">DEMO</span>' +
        '<span class="vc-panel__bar" aria-hidden="true"><span style="width:0" data-w="' + pct + '%"></span></span></div>' +
        '<div class="vc-panel__cols"><div><h4>Entran</h4>' + list(e.inputs) + '</div><div><h4>Salen</h4>' + list(e.outputs) + '</div></div>' +
        '<h4>Capacidades típicas</h4>' + list(e.capacidades, 'caps') +
        '<h4>Empresas identificadas</h4>' +
        '<button type="button" class="btn btn--primary btn--sm" id="vc-show" aria-expanded="false" aria-controls="vc-fichas">Ver empresas del eslabón</button>' +
        '<div id="vc-fichas"></div>' +
        '</div>';
      requestAnimationFrame(function () {
        var bar = $('.vc-panel__bar span', panel);
        if (bar) requestAnimationFrame(function () { bar.style.width = bar.getAttribute('data-w'); });
      });
      $('#vc-show', panel).addEventListener('click', function () {
        var btn = this;
        var box = $('#vc-fichas', panel);
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        if (open) { box.innerHTML = ''; return; }
        var fichas = (data.fichas_ejemplo || []).filter(function (f) { return f.eslabon === e.id; });
        if (!fichas.length) {
          box.innerHTML = '<p class="vc-notice">En la versión completa verás el listado filtrable.</p>';
          return;
        }
        box.innerHTML = '<div class="vc-fichas"><div class="vc-fichas__bar"><label for="vc-sort">Ordenar por:</label>' +
          '<select id="vc-sort"><option value="rel">Relevancia técnica</option><option value="score">Puntuación de compradores</option></select></div>' +
          '<div id="vc-fichas-list"></div><p class="vc-notice">En la versión completa verás el listado filtrable.</p></div>';
        var sortSel = $('#vc-sort', box);
        function paint() {
          var mode = sortSel.value;
          var sorted = fichas.slice().sort(function (a, b) {
            if (mode === 'score') return (b.valoracion_demo || 0) - (a.valoracion_demo || 0);
            var pa = a.posicion == null ? 99 : a.posicion, pb = b.posicion == null ? 99 : b.posicion;
            return pa - pb;
          });
          $('#vc-fichas-list', box).innerHTML = sorted.map(function (f) {
            var rating = f.valoracion_demo != null
              ? '<span class="ficha__rating"><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg>' + String(f.valoracion_demo).replace('.', ',') + '</span> · ' + f.resenas_demo + ' reseñas (demo)'
              : 'Sin reseñas todavía';
            return '<article class="ficha' + (f.promocion ? ' ficha--promo' : '') + '">' +
              '<div class="ficha__top"><span class="ficha__name">' + esc(f.nombre) + '</span>' +
              (f.promocion ? '<span class="pill pill--promo">Promoción</span>' : '') +
              '<span class="pill ' + (f.verificacion === 'Verificada' ? 'pill--ok' : 'pill--decl') + '">' + esc(f.verificacion) + '</span>' +
              '<span class="pill pill--demo">DEMO</span></div>' +
              '<p class="ficha__meta" style="margin:0">' + esc(f.ubicacion) + ' · Plan ' + esc(f.plan) + (f.posicion ? ' · puesto ' + f.posicion : '') + '</p>' +
              '<p class="ficha__meta" style="margin:0">' + esc((f.capacidades || []).join(' · ')) + '</p>' +
              '<p class="ficha__meta" style="margin:0">' + rating + '</p>' +
              '</article>';
          }).join('');
        }
        sortSel.addEventListener('change', paint);
        paint();
      });
    }

    function select(id, focus) {
      if (!byId[id]) return;
      current = id;
      $$('.vc-node', nodesEl).forEach(function (n) {
        var on = n.getAttribute('data-id') === id;
        n.setAttribute('aria-pressed', String(on));
        if (on && focus) n.focus();
      });
      renderPanel(byId[id]);
      drawLinks();
    }

    nodesEl.addEventListener('click', function (e) {
      var b = e.target.closest('.vc-node');
      if (b) select(b.getAttribute('data-id'));
    });
    // Navegación con flechas entre eslabones
    nodesEl.addEventListener('keydown', function (e) {
      if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(e.key) < 0) return;
      var btns = $$('.vc-node', nodesEl);
      var i = btns.indexOf(doc.activeElement);
      if (i < 0) return;
      e.preventDefault();
      var n = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? (i + 1) % btns.length : (i - 1 + btns.length) % btns.length;
      select(btns[n].getAttribute('data-id'), true);
    });

    select('tratamiento-superficial');
    var raf;
    window.addEventListener('resize', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(drawLinks); });
    if ('ResizeObserver' in window) new ResizeObserver(function () { drawLinks(); }).observe(graph);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(drawLinks);
  })();

  /* 5. Noria de noticias -------------------------------------------------- */
  (function initNews() {
    var box = $('#news');
    if (!box) return;
    var CATS = {
      industria: { label: 'Industria', color: 'var(--orange)' },
      energia: { label: 'Energía', color: 'var(--lime)' },
      robotica: { label: 'Robótica', color: 'var(--blue)' },
      cadena: { label: 'Cadena de valor', color: 'var(--violet)' },
      datos: { label: 'Datos', color: 'var(--teal)' }
    };
    var NEWS = window.MOBIA_NEWS;
    var items = (NEWS && Array.isArray(NEWS.items)) ? NEWS.items.filter(function (it) {
      return it && it.title && CATS[it.category];
    }) : [];

    var viewport = $('#news-viewport'), track = $('#news-track'), filters = $('#news-filters');
    var btnPrev = $('#news-prev'), btnNext = $('#news-next'), btnToggle = $('#news-toggle');
    var status = $('#news-status');

    // Degradación: sin datos, se oculta la noria y se muestra un aviso
    if (!items.length) {
      [viewport, filters, $('.news__controls', box)].forEach(function (el) { if (el) el.hidden = true; });
      $('#news-empty').hidden = false;
      return;
    }

    items.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    if (NEWS.updated) $('#news-updated').textContent = 'Actualizado el ' + fmtDate(NEWS.updated, true) + ' · ' + items.length + ' noticias con fuente';

    var filter = 'all';
    var userPaused = false, hoverPaused = false, inView = true;
    var offset = 0, setWidth = 0, tween = null, lastTs = 0;
    var SPEED = 38; // px por segundo
    var isStatic = reduceMotion.matches;

    // Chips de filtro
    var counts = {};
    items.forEach(function (it) { counts[it.category] = (counts[it.category] || 0) + 1; });
    var chips = [{ k: 'all', label: 'Todas', n: items.length }].concat(Object.keys(CATS).filter(function (k) { return counts[k]; }).map(function (k) {
      return { k: k, label: CATS[k].label, n: counts[k], c: CATS[k].color };
    }));
    filters.innerHTML = chips.map(function (c) {
      return '<button type="button" class="fchip" data-filter="' + c.k + '" aria-pressed="' + (c.k === 'all') + '"' +
        (c.c ? ' style="--c:' + c.c + '"' : '') + '>' + esc(c.label) + ' <small>' + c.n + '</small></button>';
    }).join('');
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('.fchip');
      if (!b) return;
      filter = b.getAttribute('data-filter');
      $$('.fchip', filters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render();
      if (status) status.textContent = 'Mostrando ' + current().length + ' noticias' + (filter === 'all' ? '' : ' de ' + CATS[filter].label);
    });

    function current() {
      return filter === 'all' ? items : items.filter(function (it) { return it.category === filter; });
    }

    function card(it, hidden) {
      var cat = CATS[it.category];
      var url = /^https?:\/\//i.test(it.url || '') ? it.url : null;
      var tab = hidden ? ' tabindex="-1"' : '';
      return '<li class="news-card" style="--c:' + cat.color + '"' + (hidden ? ' aria-hidden="true"' : '') + '>' +
        '<div class="news-card__meta"><span class="news-card__cat">' + esc(cat.label) + '</span>' +
        '<time datetime="' + esc(it.date) + '">' + esc(fmtDate(it.date)) + '</time></div>' +
        '<h4 class="news-card__title">' + esc(it.title) + '</h4>' +
        (it.summary ? '<p class="news-card__summary">' + esc(it.summary) + '</p>' : '') +
        (it.angulo ? '<p class="news-card__angle"><b>Ángulo MÖBIA</b>' + esc(it.angulo) + '</p>' : '') +
        '<div class="news-card__foot"><span>' + esc(it.source || '') + (it.region ? ' · ' + esc(it.region) : '') + '</span>' +
        (url ? '<a class="news-card__link" href="' + esc(url) + '" target="_blank" rel="noopener"' + tab + '>Leer en la fuente <svg class="ico" aria-hidden="true"><use href="#i-external"/></svg><span class="visually-hidden"> (se abre en una pestaña nueva)</span></a>' : '') +
        '</div></li>';
    }

    function render() {
      var list = current();
      offset = 0; tween = null;
      var html = list.map(function (it) { return card(it, false); }).join('');
      track.innerHTML = html;
      track.style.transform = '';
      viewport.scrollLeft = 0;
      if (isStatic) { setWidth = 0; return; }
      // Clona el set las veces necesarias para rellenar el carril sin huecos
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 20;
      setWidth = track.scrollWidth + gap;
      var copies = Math.max(1, Math.ceil(viewport.clientWidth / setWidth) + 1);
      var clones = '';
      for (var c = 0; c < copies; c++) clones += list.map(function (it) { return card(it, true); }).join('');
      track.insertAdjacentHTML('beforeend', clones);
    }

    function stepSize() {
      var first = $('.news-card', track);
      var gap = parseFloat(getComputedStyle(track).columnGap) || 20;
      return first ? first.getBoundingClientRect().width + gap : 300;
    }

    function move(dir) {
      if (isStatic) {
        viewport.scrollBy({ left: dir * stepSize(), behavior: 'smooth' });
        return;
      }
      var from = offset;
      var to = Math.round((offset + dir * stepSize()) / stepSize()) * stepSize();
      if (dir > 0 && to <= from) to += stepSize();
      if (dir < 0 && to >= from) to -= stepSize();
      tween = { from: from, to: to, start: null, dur: 520 };
    }

    function loop(ts) {
      var dt = lastTs ? Math.min(64, ts - lastTs) / 1000 : 0;
      lastTs = ts;
      if (!isStatic && setWidth > 0 && inView) {
        if (tween) {
          if (!tween.start) tween.start = ts;
          var p = Math.min(1, (ts - tween.start) / tween.dur);
          var e = 1 - Math.pow(1 - p, 3);
          offset = tween.from + (tween.to - tween.from) * e;
          if (p >= 1) tween = null;
        } else if (!userPaused && !hoverPaused && !doc.hidden) {
          offset += SPEED * dt;
        }
        offset = ((offset % setWidth) + setWidth) % setWidth;
        if (tween) {
          // normaliza el destino al mismo ciclo
          var shift = tween.to - (tween.from + (tween.to - tween.from));
          void shift;
        }
        track.style.transform = 'translate3d(' + (-offset).toFixed(2) + 'px,0,0)';
      }
      requestAnimationFrame(loop);
    }

    function setPaused(p) {
      userPaused = p;
      btnToggle.setAttribute('aria-pressed', String(p));
      btnToggle.setAttribute('aria-label', p ? 'Reanudar' : 'Pausar');
      $('use', btnToggle).setAttribute('href', p ? '#i-play' : '#i-pause');
    }

    btnPrev.addEventListener('click', function () { move(-1); });
    btnNext.addEventListener('click', function () { move(1); });
    btnToggle.addEventListener('click', function () { setPaused(!userPaused); });
    viewport.addEventListener('mouseenter', function () { hoverPaused = true; });
    viewport.addEventListener('mouseleave', function () { hoverPaused = false; });
    viewport.addEventListener('focusin', function () { hoverPaused = true; });
    viewport.addEventListener('focusout', function (e) { if (!viewport.contains(e.relatedTarget)) hoverPaused = false; });
    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    });
    // Arrastre táctil simple en modo animado
    var touchX = null;
    viewport.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; hoverPaused = true; }, { passive: true });
    viewport.addEventListener('touchend', function (e) {
      if (touchX == null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
      touchX = null; hoverPaused = false;
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { inView = en[0].isIntersecting; }).observe(viewport);
    }

    function applyMotionPref() {
      isStatic = reduceMotion.matches;
      box.classList.toggle('is-static', isStatic);
      btnToggle.hidden = isStatic;
      render();
    }
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', applyMotionPref);
    var rT;
    window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(render, 200); });

    applyMotionPref();
    requestAnimationFrame(loop);
  })();

  /* 6. Formulario de contacto (validación + mailto) ----------------------- */
  (function initForm() {
    var form = $('#contact-form');
    if (!form) return;
    var motivo = $('#f-motivo');
    var reto = $('#f-reto');
    var MAIL = 'hola@mobia.es';
    var MSG = {
      req: 'Este campo es obligatorio.',
      email: 'Introduce un email válido.',
      priv: 'Necesitamos tu consentimiento para responderte.',
      reto: 'Cuéntanos un poco más. Con dos frases nos basta para preparar la Hora cero.'
    };
    // Placeholder del reto según el motivo
    var PH_DEFAULT = 'Qué está pasando, desde cuándo y qué indicador te preocupa.';
    var PH = {
      ecosystem: 'Qué producto o capacidad buscas, en qué geografía y qué sistema usáis (CRM/ERP).',
      api: 'Qué producto o capacidad buscas, en qué geografía y qué sistema usáis (CRM/ERP).',
      proveedor: 'En qué eslabones compites y qué capacidades tienes comprobadas.',
      'espera-industrial': 'Opcional: qué proceso o activo te gustaría automatizar.',
      'espera-energy': 'Opcional: qué proceso o activo te gustaría automatizar.'
    };
    function isWaitlist() { return /^espera-/.test(motivo.value); }

    function setError(field, msg) {
      var wrap = field.closest('.field');
      var err = doc.getElementById('e-' + field.id.replace('f-', ''));
      wrap.classList.toggle('is-invalid', !!msg);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg || '';
    }
    function validate(field) {
      var v = (field.type === 'checkbox') ? field.checked : field.value.trim();
      var msg = '';
      if (field.id === 'f-privacidad') msg = v ? '' : MSG.priv;
      else if (field.required && !v) msg = MSG.req;
      else if (field.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = MSG.email;
      else if (field.id === 'f-reto' && field.required && v.length < 20) msg = MSG.reto;
      setError(field, msg);
      return !msg;
    }

    // Lista de espera: el reto pasa a opcional y cambia el placeholder
    function updateMotivo() {
      var wait = isWaitlist();
      reto.required = !wait;
      $('#reto-req').hidden = wait;
      $('#reto-opt').hidden = !wait;
      reto.placeholder = PH[motivo.value] || PH_DEFAULT;
      if (wait) setError(reto, '');
    }
    motivo.addEventListener('change', updateMotivo);

    // Preselección del motivo desde cualquier CTA con data-motivo (p. ej. "Avísame")
    doc.addEventListener('click', function (e) {
      var a = e.target.closest('[data-motivo]');
      if (!a) return;
      var val = a.getAttribute('data-motivo');
      var ok = Array.prototype.some.call(motivo.options, function (o) { return o.value === val; });
      if (!ok) return;
      motivo.value = val;
      setError(motivo, '');
      updateMotivo();
    });

    var fields = $$('#f-nombre, #f-empresa, #f-email, #f-motivo, #f-reto, #f-privacidad', form);
    fields.forEach(function (f) {
      var invalid = function () { return f.closest('.field').classList.contains('is-invalid'); };
      f.addEventListener('blur', function () { if (f.value || invalid()) validate(f); });
      f.addEventListener('change', function () { if (invalid()) validate(f); });
      f.addEventListener('input', function () { if (invalid()) validate(f); });
    });

    var statusEl = $('#form-status'), submit = $('#f-submit');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      fields.forEach(function (f) { if (!validate(f) && !firstBad) firstBad = f; });
      statusEl.className = 'form-status'; statusEl.textContent = '';
      if (firstBad) { firstBad.focus(); return; }

      var fd = new FormData(form);
      var g = function (k) { return (fd.get(k) || '').toString().trim(); };
      var motivoTxt = motivo.options[motivo.selectedIndex].text;
      var wait = isWaitlist();
      var line = motivo.value === 'espera-industrial' ? 'Industrial' : 'Energy';
      var body = [
        'Nombre: ' + g('nombre'), 'Empresa: ' + g('empresa'), 'Cargo: ' + (g('cargo') || '-'),
        'Email: ' + g('email'), 'Teléfono: ' + (g('telefono') || '-'), 'Motivo: ' + motivoTxt,
        'Sector: ' + (g('sector') || '-'), '', 'Reto:', g('reto') || '-', '',
        'Acepta privacidad: sí', 'Quiere novedades: ' + (fd.get('novedades') ? 'sí' : 'no')
      ].join('\n');
      var href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('[Web] ' + motivoTxt + ' · ' + g('empresa')) + '&body=' + encodeURIComponent(body);

      var label = submit.innerHTML;
      submit.disabled = true;
      submit.textContent = 'Enviando…';
      setTimeout(function () {
        try {
          window.location.href = href;
          statusEl.className = 'form-status is-ok';
          statusEl.textContent = wait
            ? 'Hecho. Estás en la lista. Te avisaremos en cuanto abramos MÖBIA ' + line + '.'
            : 'Hecho. Hemos recibido tu mensaje y te escribiremos pronto a ' + g('email') + '.';
          form.reset();
          updateMotivo();
        } catch (err) {
          statusEl.className = 'form-status is-error';
          statusEl.textContent = 'No hemos podido enviar el mensaje. Inténtalo de nuevo o escríbenos a ' + MAIL + '.';
        }
        submit.disabled = false;
        submit.innerHTML = label;
      }, 600);
    });
  })();

  /* 7. Banner de cookies -------------------------------------------------- */
  (function initCookies() {
    var bar = $('#cookie');
    if (!bar) return;
    var KEY = 'mobia-cookies';
    var cfg = $('#cookie-config'), cfgBtn = $('[data-cookie="config"]', bar), analytics = $('#cookie-analytics');
    function close(val) { storage(KEY, val); bar.hidden = true; }
    if (!storage(KEY)) bar.hidden = false;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cookie]');
      if (!b) return;
      var a = b.getAttribute('data-cookie');
      if (a === 'accept') close('all');
      if (a === 'reject') close('technical');
      if (a === 'save') close(analytics.checked ? 'all' : 'technical');
      if (a === 'config') {
        var open = cfg.hidden;
        cfg.hidden = !open;
        cfgBtn.setAttribute('aria-expanded', String(open));
      }
    });
    var reopen = $('#cookie-reopen');
    if (reopen) reopen.addEventListener('click', function () {
      analytics.checked = storage(KEY) === 'all';
      bar.hidden = false; cfg.hidden = false; cfgBtn.setAttribute('aria-expanded', 'true');
      analytics.focus();
    });
  })();

  /* 8. Enlaces legales pendientes (evitan saltar al inicio) -------------- */
  $$('.js-legal').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
    a.setAttribute('title', 'Documento pendiente de publicación');
  });
})();
