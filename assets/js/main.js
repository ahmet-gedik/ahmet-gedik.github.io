/* Ahmet Gedik — site betiği */
(function () {
  'use strict';

  /* mobil menü */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* aktif sayfa */
  var here = location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('#site-nav a');
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute('href');
    if (href === here || (here === '' && href === 'index.html')) {
      links[i].classList.add('is-active');
    }
  }

  /* yıl */
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }

  /* kaydırma animasyonu */
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !items.length) {
    for (var j = 0; j < items.length; j++) { items[j].classList.add('is-in'); }
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  for (var k = 0; k < items.length; k++) { io.observe(items[k]); }
})();

/* galeri: filtre + lightbox */
(function () {
  'use strict';

  var grid = document.getElementById('gallery-grid');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var lb = document.getElementById('lightbox');
  if (!grid || !chips.length) { return; }

  var items = Array.prototype.slice.call(grid.querySelectorAll('.g-item'));
  var visible = items.slice();

  function applyFilter(cat) {
    visible = [];
    items.forEach(function (it) {
      var cats = (it.getAttribute('data-cat') || '').split(' ');
      var show = cat === 'all' || cats.indexOf(cat) !== -1;
      it.hidden = !show;
      if (show) { visible.push(it); }
    });
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('is-active'); });
      c.classList.add('is-active');
      applyFilter(c.getAttribute('data-filter'));
    });
  });

  if (!lb) { return; }

  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var current = 0;
  var lastFocus = null;

  function show(index) {
    if (!visible.length) { return; }
    current = (index + visible.length) % visible.length;
    var it = visible[current];
    var img = it.querySelector('img');
    var cap = it.querySelector('figcaption');
    lbImg.src = it.querySelector('a').getAttribute('href');
    lbImg.alt = img ? img.getAttribute('alt') : '';
    var parcalar = cap ? Array.prototype.map.call(cap.children, function (c) {
      return c.textContent.replace(/\s+/g, ' ').trim();
    }) : [];
    lbCap.textContent = parcalar.filter(Boolean).join(' — ');
  }

  function open(item) {
    lastFocus = document.activeElement;
    show(visible.indexOf(item));
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('lb-close').focus();
  }

  function close() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) { lastFocus.focus(); }
  }

  grid.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('.g-link') : null;
    if (!link) { return; }
    e.preventDefault();
    open(link.parentElement);
  });

  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', function () { show(current - 1); });
  document.getElementById('lb-next').addEventListener('click', function () { show(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) { close(); } });

  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) { return; }
    if (e.key === 'Escape') { close(); }
    if (e.key === 'ArrowLeft') { show(current - 1); }
    if (e.key === 'ArrowRight') { show(current + 1); }
  });
})();

/* ---------- koyu / açık tema ---------- */
(function () {
  'use strict';
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var EN = root.lang === 'en';

  function koyu() { return root.getAttribute('data-theme') === 'dark'; }

  function etiketle() {
    if (!btn) { return; }
    btn.setAttribute('aria-pressed', koyu() ? 'true' : 'false');
    btn.setAttribute('aria-label', koyu()
      ? (EN ? 'Switch to light theme' : 'Açık temaya geç')
      : (EN ? 'Switch to dark theme' : 'Koyu temaya geç'));
    btn.title = btn.getAttribute('aria-label');
  }

  if (btn) {
    btn.addEventListener('click', function () {
      if (koyu()) { root.removeAttribute('data-theme'); } else { root.setAttribute('data-theme', 'dark'); }
      try { localStorage.setItem('ag-tema', koyu() ? 'dark' : 'light'); } catch (e) {}
      etiketle();
    });
  }
  etiketle();
})();

/* ---------- istemci tarafı arama ---------- */
(function () {
  'use strict';
  var overlay = document.getElementById('search-overlay');
  if (!overlay) { return; }

  var input = document.getElementById('search-input');
  var list = document.getElementById('search-results');
  var acBtn = document.getElementById('search-open');
  var kapaBtn = document.getElementById('search-close');
  var EN = document.documentElement.lang === 'en';
  var dosya = (EN ? '../assets/' : 'assets/') + 'search-index.json';
  var kayitlar = null;
  var yukleniyor = false;
  var secili = -1;
  var sonOdak = null;
  var metin = {
    bos: EN ? 'Type at least two letters.' : 'En az iki harf yaz.',
    yok: EN ? 'No results found.' : 'Sonuç bulunamadı.',
    kapali: EN ? 'Search is unavailable right now.' : 'Arama şu an kullanılamıyor.'
  };

  function katla(s) {
    return (s || '').toLocaleLowerCase('tr')
      .replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[ğĞ]/g, 'g')
      .replace(/[üÜ]/g, 'u').replace(/[öÖ]/g, 'o').replace(/[çÇ]/g, 'c')
      .replace(/[âÂ]/g, 'a').replace(/[îÎ]/g, 'i');
  }

  function yukle() {
    if (kayitlar || yukleniyor) { return; }
    yukleniyor = true;
    fetch(dosya, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.json(); })
      .then(function (j) {
        var dil = EN ? 'en' : 'tr';
        kayitlar = j.filter(function (x) { return x.l === dil; });
        if (input.value.trim().length > 1) { ciz(); }
      })
      .catch(function () {
        yukleniyor = false;
        list.innerHTML = '<li class="search-empty">' + metin.kapali + '</li>';
      });
  }

  function ciz() {
    var q = katla(input.value.trim());
    secili = -1;
    list.innerHTML = '';
    if (q.length < 2) { list.innerHTML = '<li class="search-empty">' + metin.bos + '</li>'; return; }
    if (!kayitlar) { yukle(); return; }

    var kelimeler = q.split(/\s+/).filter(Boolean);
    var bulunan = [];
    kayitlar.forEach(function (k) {
      var t = katla(k.t), d = katla(k.d), p = katla(k.p);
      var puan = 0;
      for (var i = 0; i < kelimeler.length; i++) {
        var w = kelimeler[i];
        if (t.indexOf(w) !== -1) { puan += 4; }
        if (d.indexOf(w) !== -1) { puan += 2; }
        if (p.indexOf(w) !== -1) { puan += 1; }
        if (puan === 0) { return; }
      }
      puan += Math.max(0, 3 - Math.floor(t.length / 40));
      bulunan.push({ k: k, p: puan });
    });

    bulunan.sort(function (a, b) { return b.p - a.p; });
    var ilk = bulunan.slice(0, 8);
    if (!ilk.length) { list.innerHTML = '<li class="search-empty">' + metin.yok + '</li>'; return; }

    ilk.forEach(function (o, i) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = o.k.u;
      a.innerHTML = '<span class="r-page">' + o.k.p + '</span>'
        + '<span class="r-title">' + o.k.t + '</span>'
        + '<span class="r-desc">' + o.k.d + '</span>';
      if (i === 0) { a.classList.add('is-sel'); secili = 0; }
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function ac() {
    sonOdak = document.activeElement;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    yukle();
    input.focus();
    input.select();
  }

  function kapat() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (sonOdak) { sonOdak.focus(); }
  }

  function gez(yon) {
    var baglar = list.querySelectorAll('a');
    if (!baglar.length) { return; }
    secili = (secili + yon + baglar.length) % baglar.length;
    for (var i = 0; i < baglar.length; i++) { baglar[i].classList.toggle('is-sel', i === secili); }
    baglar[secili].scrollIntoView({ block: 'nearest' });
  }

  if (acBtn) { acBtn.addEventListener('click', ac); }
  if (kapaBtn) { kapaBtn.addEventListener('click', kapat); }
  overlay.addEventListener('click', function (e) { if (e.target === overlay) { kapat(); } });
  input.addEventListener('input', ciz);

  document.addEventListener('keydown', function (e) {
    if (overlay.classList.contains('is-open')) {
      if (e.key === 'Escape') { kapat(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); gez(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); gez(-1); }
      if (e.key === 'Enter' && secili > -1) {
        var bag = list.querySelectorAll('a')[secili];
        if (bag) { e.preventDefault(); bag.click(); }
      }
      return;
    }
    var etkin = document.activeElement;
    var yaziyor = etkin && (/^(INPUT|TEXTAREA|SELECT)$/.test(etkin.tagName) || etkin.isContentEditable);
    if (!yaziyor && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
      e.preventDefault();
      ac();
    }
  });
})();
