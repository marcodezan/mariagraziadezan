// Sito v2 — piccoli comportamenti. Senza JavaScript il sito resta completo e leggibile.
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menu su telefono ---------- */
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu-principale');
  if (btn && menu) {
    var chiudi = function (rimettiFocus) {
      btn.setAttribute('aria-expanded', 'false');
      menu.removeAttribute('data-aperto');
      if (rimettiFocus) btn.focus();
    };
    btn.addEventListener('click', function () {
      var aperto = btn.getAttribute('aria-expanded') === 'true';
      if (aperto) {
        chiudi(false);
      } else {
        btn.setAttribute('aria-expanded', 'true');
        menu.setAttribute('data-aperto', '');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') chiudi(true);
    });
    document.addEventListener('click', function (e) {
      if (btn.getAttribute('aria-expanded') === 'true' && !menu.contains(e.target) && !btn.contains(e.target)) {
        chiudi(false);
      }
    });
  }

  /* ---------- Entrata morbida delle sezioni ---------- */
  var daMostrare = document.querySelectorAll('[data-entra]');
  if (!calmo && 'IntersectionObserver' in window) {
    // Ordine di entrata dentro ogni gruppo: titolo, testo, immagine…
    document.querySelectorAll('[data-gruppo]').forEach(function (gruppo) {
      gruppo.querySelectorAll('[data-entra]').forEach(function (el, i) {
        el.style.setProperty('--i', String(i));
      });
    });
    var osservatore = new IntersectionObserver(
      function (voci) {
        voci.forEach(function (v) {
          if (v.isIntersecting) {
            v.target.classList.add('visto');
            osservatore.unobserve(v.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0 }
    );
    daMostrare.forEach(function (el) {
      osservatore.observe(el);
    });
    // Rete di sicurezza: dopo 4 secondi tutto è comunque visibile
    window.setTimeout(function () {
      daMostrare.forEach(function (el) {
        el.classList.add('visto');
      });
    }, 4000);
  } else {
    daMostrare.forEach(function (el) {
      el.classList.add('visto');
    });
  }

  /* ---------- Home: la foto ferma cambia con la sezione ---------- */
  var foto = document.querySelectorAll('.palco__foto');
  var tappe = document.querySelectorAll('[data-foto]');
  if (foto.length && tappe.length && 'IntersectionObserver' in window) {
    var mostra = function (n) {
      foto.forEach(function (f, i) {
        var attiva = i === n;
        f.classList.toggle('attiva', attiva);
        f.setAttribute('aria-hidden', attiva ? 'false' : 'true');
      });
    };
    var osservaTappe = new IntersectionObserver(
      function (voci) {
        voci.forEach(function (v) {
          if (v.isIntersecting) mostra(Number(v.target.getAttribute('data-foto')));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    tappe.forEach(function (t) {
      osservaTappe.observe(t);
    });
  }

  /* ---------- Contatti: il messaggio guidato ---------- */
  var modulo = document.getElementById('messaggio');
  if (modulo) {
    var testo = modulo.querySelector('#testo-messaggio');
    var nome = modulo.querySelector('#nome');
    var waBtn = modulo.querySelector('[data-invia="whatsapp"]');
    var mailBtn = modulo.querySelector('[data-invia="email"]');
    var numero = modulo.getAttribute('data-whatsapp');
    var email = modulo.getAttribute('data-email');
    var modificatoAMano = false;

    var scelto = function (nomeCampo) {
      var r = modulo.querySelector('input[name="' + nomeCampo + '"]:checked');
      return r ? r.getAttribute('data-frase') : '';
    };

    var componi = function () {
      var n = nome.value.trim();
      var perChi = scelto('per-chi');
      var dove = scelto('dove');
      var frase = 'Buongiorno dottoressa,';
      frase += n ? ' sono ' + n + '. Vorrei' : ' vorrei';
      frase += ' fissare un primo colloquio';
      frase += perChi ? ' ' + perChi : '';
      frase += dove ? ', ' + dove : '';
      frase += '. Quando avrebbe disponibilità? Grazie.';
      return frase;
    };

    var aggiornaLink = function () {
      var t = testo.value.trim();
      waBtn.href = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(t);
      mailBtn.href =
        'mailto:' + email + '?subject=' + encodeURIComponent('Richiesta di un primo colloquio') + '&body=' + encodeURIComponent(t);
    };

    var aggiorna = function () {
      if (!modificatoAMano) testo.value = componi();
      aggiornaLink();
    };

    modulo.addEventListener('change', function (e) {
      if (e.target.type === 'radio') aggiorna();
    });
    nome.addEventListener('input', aggiorna);
    var riscrivi = modulo.querySelector('.riscrivi');
    testo.addEventListener('input', function () {
      modificatoAMano = true;
      if (riscrivi) riscrivi.hidden = false;
      aggiornaLink();
    });
    if (riscrivi) {
      riscrivi.addEventListener('click', function () {
        modificatoAMano = false;
        riscrivi.hidden = true;
        aggiorna();
        testo.focus();
      });
    }
    aggiorna();
  }
})();
