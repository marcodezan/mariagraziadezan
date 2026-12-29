// Senza JavaScript la pagina resta completa: il menu è aperto e i link inviano il messaggio base.

/* Menu su telefono e tablet */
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

/* Messaggio guidato: tutto resta nel browser, il sito non salva e non spedisce niente */
(function () {
  var box = document.getElementById('messaggio');
  if (!box) return;
  var testo = box.querySelector('textarea');
  var riscrivi = box.querySelector('.riscrivi');
  var minori = box.querySelector('.guida__minori');
  var wa = box.querySelector('[data-invia="whatsapp"]');
  var mail = box.querySelector('[data-invia="email"]');
  var aMano = false;
  var scelto = function (nome) { return box.querySelector('input[name="' + nome + '"]:checked'); };
  var aggiorna = function () {
    var chi = scelto('per-chi');
    var dove = scelto('dove');
    minori.hidden = !(chi && chi.value === 'figlio');
    if (!aMano) {
      testo.value = 'Buongiorno dottoressa, vorrei fissare un primo colloquio' +
        (chi ? ' ' + chi.dataset.frase : '') + (dove ? ', ' + dove.dataset.frase : '') +
        '. Quando avrebbe disponibilità? Grazie.';
    }
    var t = encodeURIComponent(testo.value.trim());
    wa.href = box.dataset.whatsapp + '?text=' + t;
    mail.href = 'mailto:' + box.dataset.email + '?subject=' + encodeURIComponent(box.dataset.oggetto) + '&body=' + t;
  };
  box.addEventListener('change', function (e) { if (e.target.type === 'radio') aggiorna(); });
  testo.addEventListener('input', function () { aMano = true; riscrivi.hidden = false; aggiorna(); });
  riscrivi.addEventListener('click', function () { aMano = false; riscrivi.hidden = true; aggiorna(); testo.focus(); });
  aggiorna();
})();
