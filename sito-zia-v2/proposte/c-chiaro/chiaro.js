// Proposta C, "Chiaro". Senza JavaScript la pagina resta completa: i link inviano il messaggio base.
(function () {
  'use strict';

  /* Menu su telefono e tablet */
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function apri(si) {
    btn.setAttribute('aria-expanded', String(si));
    btn.textContent = si ? 'Chiudi' : 'Menu';
    menu.classList.toggle('aperto', si);
  }
  btn.addEventListener('click', function () {
    apri(btn.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('aperto')) {
      apri(false);
      btn.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('aperto') && !e.target.closest('.testata')) apri(false);
  });

  /* Messaggio guidato: tutto resta nel browser, niente viene salvato o spedito dal sito */
  var box = document.getElementById('messaggio');
  var testo = document.getElementById('testo');
  var foglio = box.querySelector('.foglio');
  var riscrivi = box.querySelector('.riscrivi');
  var minori = box.querySelector('.messaggio__minori');
  var wa = box.querySelector('[data-invia="whatsapp"]');
  var mail = box.querySelector('[data-invia="email"]');
  var aMano = false;

  function scelto(nome) {
    return box.querySelector('input[name="' + nome + '"]:checked');
  }
  function componi() {
    var chi = scelto('per-chi');
    var dove = scelto('dove');
    return (
      'Buongiorno dottoressa, vorrei fissare un primo colloquio' +
      (chi ? ' ' + chi.dataset.frase : '') +
      (dove ? ', ' + dove.dataset.frase : '') +
      '. Quando avrebbe disponibilità? Grazie.'
    );
  }
  function link() {
    var t = encodeURIComponent(testo.value.trim());
    wa.href = box.dataset.whatsapp + '?text=' + t;
    mail.href = 'mailto:' + box.dataset.email + '?subject=' + encodeURIComponent('Richiesta di un primo colloquio') + '&body=' + t;
  }
  function aggiorna() {
    var chi = scelto('per-chi');
    minori.hidden = !(chi && chi.value === 'figlio');
    if (!aMano) {
      var nuovo = componi();
      if (nuovo !== testo.value) {
        testo.value = nuovo;
        // Un lampo d'azzurro mostra che il testo è cambiato
        foglio.classList.remove('scritto');
        void foglio.offsetWidth;
        foglio.classList.add('scritto');
      }
    }
    link();
  }
  box.addEventListener('change', function (e) {
    if (e.target.type === 'radio') aggiorna();
  });
  testo.addEventListener('input', function () {
    aMano = true;
    riscrivi.hidden = false;
    link();
  });
  riscrivi.addEventListener('click', function () {
    aMano = false;
    riscrivi.hidden = true;
    aggiorna();
    testo.focus();
  });
  aggiorna();

  /* "Prenota per la coppia" porta al messaggio con la scelta già fatta */
  document.querySelectorAll('[data-per-chi]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var r = box.querySelector('input[value="' + a.dataset.perChi + '"]');
      r.checked = true;
      aggiorna();
      box.scrollIntoView();
      r.focus({ preventScroll: true });
    });
  });
})();
