/* Opticent | Navigation: mobile menu panel and tap-to-open dropdowns */
(function () {
  var nav = document.getElementById('nav');
  var btn = document.getElementById('menuToggle');
  if (!nav || !btn) return;
  var mq = window.matchMedia('(max-width: 900px)');
  var waffle = btn.innerHTML;
  var closeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
  btn.setAttribute('aria-expanded', 'false');

  function closeDropdowns() {
    nav.querySelectorAll('.nav-dropdown.dd-open').forEach(function (li) {
      li.classList.remove('dd-open');
      li.firstElementChild.setAttribute('aria-expanded', 'false');
    });
  }
  function setOpen(open) {
    nav.classList.toggle('open', open);
    document.documentElement.classList.toggle('nav-locked', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.innerHTML = open ? closeIcon : waffle;
    if (open) nav.scrollTop = 0; else closeDropdowns();
  }

  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });

  /* On phones, tapping Products / Software expands its list instead of leaving the page */
  nav.querySelectorAll('.nav-dropdown > a').forEach(function (a) {
    a.setAttribute('aria-expanded', 'false');
    a.addEventListener('click', function (e) {
      if (!mq.matches) return;
      e.preventDefault();
      var li = a.parentElement;
      var willOpen = !li.classList.contains('dd-open');
      closeDropdowns();
      li.classList.toggle('dd-open', willOpen);
      a.setAttribute('aria-expanded', String(willOpen));
    });
  });

  /* Any real link closes the menu (also handles same-page links) */
  nav.querySelectorAll('.nav-links a:not([aria-haspopup]), .nav-cta, .logo-lockup').forEach(function (a) {
    a.addEventListener('click', function () { if (nav.classList.contains('open')) setOpen(false); });
  });

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false); });
  var onChange = function (e) { if (!e.matches) setOpen(false); };
  if (mq.addEventListener) mq.addEventListener('change', onChange); else mq.addListener(onChange);
  window.addEventListener('pageshow', function (e) { if (e.persisted) setOpen(false); });
})();
