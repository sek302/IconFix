(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var el = e.target, i = Array.prototype.indexOf.call(el.parentNode.children, el);
          el.style.transitionDelay = (i % 3) * 90 + 'ms';
          el.classList.add('in'); io.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // Cursor-follow highlight on feature cards.
  document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Count-up for the numbers in the stat row.
  var stats = document.querySelectorAll('.stat b');
  function run(el) {
    var m = /^(\d+)(.*)$/.exec(el.textContent.trim()); if (!m || reduce) return;
    var end = +m[1], suf = m[2], t0 = null;
    (function step(t) {
      if (!t0) t0 = t; var p = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target); so.unobserve(e.target); } }); }, { threshold: 0.6 });
    stats.forEach(function (s) { so.observe(s); });
  }
})();
