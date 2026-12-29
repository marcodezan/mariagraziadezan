// Menu su telefono e tablet. Senza JavaScript le voci restano visibili.
(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (!btn || !menu) return;
  document.documentElement.classList.add('js');
  var imposta = function (aperto) {
    btn.setAttribute('aria-expanded', String(aperto));
    btn.textContent = aperto ? 'Chiudi' : 'Menu';
  };
  var aperto = function () { return btn.getAttribute('aria-expanded') === 'true'; };
  btn.addEventListener('click', function () { imposta(!aperto()); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && aperto()) { imposta(false); btn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (aperto() && !menu.contains(e.target) && !btn.contains(e.target)) imposta(false);
  });
})();
