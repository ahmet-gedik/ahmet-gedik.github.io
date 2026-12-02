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
