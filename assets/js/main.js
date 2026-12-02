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
