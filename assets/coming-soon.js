/* SocietyOS coming-soon: portal ("Sign in") panel */
(function () {
  var backdrop = document.getElementById('portalPanel');
  var toggle = document.getElementById('signinToggle');
  if (!backdrop || !toggle) return;
  var lastFocus = null;

  function open() {
    lastFocus = document.activeElement;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    var first = backdrop.querySelector('a, button');
    if (first) first.focus();
  }
  function close() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  toggle.addEventListener('click', open);
  backdrop.addEventListener('click', function (e) { if (e.target === backdrop) close(); });
  backdrop.querySelectorAll('[data-close]').forEach(function (el) { el.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && backdrop.classList.contains('open')) close(); });

  if (location.hash === '#portals') {
    open();
    history.replaceState(null, '', location.pathname);
  }
})();
