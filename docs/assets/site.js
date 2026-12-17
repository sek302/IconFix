(function () {
  var KEY = 'iconfix-lang';
  function setLang(l) {
    document.documentElement.lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.set === l);
    });
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  // A ?lang=tr|en query (used by language-specific share links) overrides the saved choice.
  var q = /[?&]lang=(tr|en)\b/.exec(location.search);
  if (q) saved = q[1];
  var nav = (navigator.language || 'en').toLowerCase();
  setLang(saved || (nav.indexOf('tr') === 0 ? 'tr' : 'en'));
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.set); });
  });

  // Point download buttons at the installer of the latest release.
  var links = document.querySelectorAll('[data-download]');
  if (!links.length) return;
  fetch('https://api.github.com/repos/sek302/IconFix/releases/latest')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel) return;
      var exe = (rel.assets || []).find(function (a) { return /\.exe$/i.test(a.name); });
      links.forEach(function (a) { if (exe) a.href = exe.browser_download_url; });
      document.querySelectorAll('[data-version]').forEach(function (el) { el.textContent = rel.tag_name; });
    })
    .catch(function () {});
})();
