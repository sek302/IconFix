(function () {
  var KEY = 'iconfix-lang';
  var LANGS = ['en', 'tr', 'de', 'es', 'fr', 'pt-BR'];
  var CODES = { 'en': 'EN', 'tr': 'TR', 'de': 'DE', 'es': 'ES', 'fr': 'FR', 'pt-BR': 'PT' };

  // Maps any language tag (e.g. "de-AT", "pt", "pt_br") to a supported language or null.
  function match(tag) {
    if (!tag) return null;
    var t = String(tag).toLowerCase().replace('_', '-');
    for (var i = 0; i < LANGS.length; i++) {
      var l = LANGS[i].toLowerCase();
      if (t === l || t.split('-')[0] === l.split('-')[0]) return LANGS[i];
    }
    return null;
  }

  var btn = document.querySelector('.lang-btn');
  var menu = document.getElementById('lang-menu');

  function setLang(l, persist) {
    document.documentElement.lang = l;
    if (persist) { try { localStorage.setItem(KEY, l); } catch (e) {} }
    document.querySelectorAll('.lang-menu button').forEach(function (b) {
      b.setAttribute('aria-checked', b.dataset.set === l ? 'true' : 'false');
    });
    var cur = document.querySelector('.lang-cur');
    if (cur) cur.textContent = CODES[l];
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }

  function choose() {
    // 1) explicit ?lang= (used by language-specific share links)
    var q = /[?&]lang=([A-Za-z_-]+)/.exec(location.search);
    if (q && match(q[1])) return { l: match(q[1]), persist: true };
    // 2) the visitor's saved choice
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved && LANGS.indexOf(saved) >= 0) return { l: saved, persist: false };
    // 3) the browser language, if supported; otherwise English
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < prefs.length; i++) { var m = match(prefs[i]); if (m) return { l: m, persist: false }; }
    return { l: 'en', persist: false };
  }

  var c = choose();
  setLang(c.l, c.persist);

  // Language menu (keyboard accessible: Enter/Space/Arrow keys open it, arrows move, Esc closes).
  function items() { return Array.prototype.slice.call(menu.querySelectorAll('button')); }
  function open(focusSel) {
    menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
    var list = items();
    var target = focusSel ? list.filter(function (b) { return b.getAttribute('aria-checked') === 'true'; })[0] || list[0] : null;
    if (target) target.focus();
  }
  function close(refocus) {
    menu.hidden = true; btn.setAttribute('aria-expanded', 'false');
    if (refocus) btn.focus();
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { menu.hidden ? open(true) : close(false); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); open(true); }
    });
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      setLang(b.dataset.set, true); close(true);
    });
    menu.addEventListener('keydown', function (e) {
      var list = items(), i = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (e.key === 'Tab') { close(false); }
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !e.target.closest('.lang')) close(false);
    });
  }

  // Point download buttons at the installer and the portable zip of the latest release.
  var links = document.querySelectorAll('[data-download]');
  var ports = document.querySelectorAll('[data-portable]');
  if (!links.length && !ports.length) return;
  fetch('https://api.github.com/repos/sek302/IconFix/releases/latest')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel) return;
      var assets = rel.assets || [];
      var exe = assets.filter(function (a) { return /\.exe$/i.test(a.name); })[0];
      var zip = assets.filter(function (a) { return /\.zip$/i.test(a.name); })[0];
      links.forEach(function (a) { if (exe) a.href = exe.browser_download_url; });
      ports.forEach(function (a) { if (zip) a.href = zip.browser_download_url; });
      document.querySelectorAll('[data-version]').forEach(function (el) { el.textContent = rel.tag_name; });
    })
    .catch(function () {});
})();
