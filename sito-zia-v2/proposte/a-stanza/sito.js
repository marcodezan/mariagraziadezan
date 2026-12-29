// Menu su telefono e tablet
(function () {
  var b = document.querySelector('.menu-btn');
  var m = document.getElementById('menu');
  if (!b || !m) return;
  function apri(si) {
    b.setAttribute('aria-expanded', String(si));
    b.textContent = si ? 'Chiudi' : 'Menu';
    m.classList.toggle('aperto', si);
  }
  b.addEventListener('click', function () { apri(b.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && m.classList.contains('aperto')) { apri(false); b.focus(); }
  });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) apri(false); });
})();
