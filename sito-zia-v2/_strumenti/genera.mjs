// Genera le pagine HTML statiche del sito v2 a partire da contenuti.mjs.
// Uso (dalla cartella sito-zia-v2):  node _strumenti/genera.mjs
// Il risultato sono file HTML normali: per vedere il sito non serve nessun build.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  dati, mappaLink, navigazione, notaMinori, home, passi, passiChiusura, chiusura,
  chiSono, areePagina, aree, primoColloquio, faq, contatti,
} from './contenuti.mjs';

const radice = join(dirname(fileURLToPath(import.meta.url)), '..');
const s = dati.studio;
const AGGIORNATO = '3 novembre 2026';

/* ---------- Aiuti ---------- */
const esc = (t) =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Testo sicuro + segnaposto gialli per i dati mancanti
const seg = (t) =>
  esc(t).replace(/\[(DA (?:COMPLETARE|VERIFICARE)):\s*([^\]]+)\]/g, '<mark class="segnaposto">[$1: $2]</mark>');

const paragrafi = (lista, attr = '') => lista.map((p) => `<p${attr}>${seg(p)}</p>`).join('\n');

// Le foto, già convertite in AVIF, WebP e JPG in assets/img/
const FOTO = {
  ritratto: { w: [480, 800, 1200], r: 1 },
  'alla-scrivania': { w: [400, 622], r: 640 / 622 },
  viso: { w: [200, 400], r: 1 },
  'studio-diplomi': { w: [480, 900], r: 1600 / 900 },
  'studio-sedie': { w: [480, 900], r: 1600 / 900 },
  'studio-stanza': { w: [600, 1030], r: 900 / 1030 },
};
export const ALT = {
  ritratto: 'Maria Grazia De Zan, psicologa, sorridente su uno sfondo chiaro',
  'alla-scrivania': 'Maria Grazia De Zan seduta alla scrivania del suo studio',
  'studio-diplomi': 'Lo studio ad Acilia: i titoli di studio incorniciati alla parete, una libreria e le sedie per il colloquio',
  'studio-sedie': 'La stanza dei colloqui ad Acilia, con le sedie rosa attorno a un tavolino e quadri botanici alla parete',
  'studio-stanza': 'La stanza dei colloqui vista dall’ingresso: il tavolo scuro, le sedie rosa e i quadri alla parete',
};

function foto(pre, nome, { alt = ALT[nome] ?? '', sizes = '100vw', prioritaria = false, classe = '' } = {}) {
  const f = FOTO[nome];
  const set = (ext) => f.w.map((w) => `${pre}assets/img/${nome}-${w}.${ext} ${w}w`).join(', ');
  const grande = f.w[f.w.length - 1];
  return `<picture${classe ? ` class="${classe}"` : ''}>
  <source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">
  <source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">
  <img src="${pre}assets/img/${nome}-${grande}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${grande}" height="${Math.round(grande * f.r)}" alt="${esc(alt)}"${prioritaria ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">
</picture>`;
}

const tratto = `<svg class="tratto" viewBox="0 0 340 26" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M4 17 C 46 9, 78 21, 122 15 S 196 6, 236 12 S 302 19, 336 9"/><path class="tratto__ripasso" d="M14 19 C 60 13, 98 21, 150 16 S 236 11, 290 15"/></svg>`;

const icona = {
  telefono: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.6 3.5h2.6l1.4 4-2 1.4a12 12 0 0 0 6.5 6.5l1.4-2 4 1.4v2.6a1.6 1.6 0 0 1-1.7 1.6A16.5 16.5 0 0 1 5 5.2a1.6 1.6 0 0 1 1.6-1.7Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6Z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>',
};

/* ---------- Dati strutturati (schema.org) ---------- */
function datiStrutturati(extra) {
  const home = `${dati.dominio}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MedicalBusiness', 'LocalBusiness'],
        '@id': `${home}#studio`,
        name: `${dati.nomeCompleto}, ${dati.titolo}`,
        description:
          'Psicologa clinica con formazione sistemico-relazionale ad Acilia (Roma) e online. Colloqui per adolescenti, adulti, coppie e famiglie; sostegno alla genitorialità; DSA e ADHD.',
        url: home,
        image: `${dati.dominio}/og-image.jpg`,
        telephone: '+39 347 772 1576',
        email: dati.email,
        priceRange: '60–80 €',
        currenciesAccepted: 'EUR',
        availableLanguage: 'it',
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${s.via} (presso ${s.presso})`,
          postalCode: s.cap,
          addressLocality: `${s.citta} (${s.quartiere})`,
          addressRegion: 'RM',
          addressCountry: 'IT',
        },
        areaServed: [
          { '@type': 'Place', name: 'Acilia, Roma' },
          { '@type': 'City', name: 'Roma' },
        ],
        sameAs: [dati.facebook],
        employee: { '@id': `${home}#psicologa` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Colloqui psicologici',
          itemListElement: dati.tariffe.map((t) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: t.voce },
            price: t.prezzo,
            priceCurrency: 'EUR',
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${home}#psicologa`,
        name: dati.nomeCompleto,
        jobTitle: 'Psicologa clinica',
        hasOccupation: { '@type': 'Occupation', name: 'Psicologa', occupationLocation: { '@type': 'City', name: 'Roma' } },
        image: `${dati.dominio}/assets/img/ritratto-800.jpg`,
        worksFor: { '@id': `${home}#studio` },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Sapienza Università di Roma' },
        knowsAbout: [
          'Psicologia clinica', 'Approccio sistemico-relazionale', 'Sostegno alla genitorialità',
          'Adolescenza', 'DSA', 'ADHD', 'Coppia e famiglia', 'Disturbi dell’umore',
        ],
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Iscrizione all’albo professionale',
          name: `Iscrizione all’${dati.albo.ordine}, sezione ${dati.albo.sezione}, n. ${dati.albo.numero}`,
          recognizedBy: { '@type': 'Organization', name: dati.albo.ordine },
        },
      },
      { '@type': 'WebSite', '@id': `${home}#sito`, url: home, name: `${dati.nomeCompleto}, Psicologa`, inLanguage: 'it-IT' },
      ...(extra ? [extra] : []),
    ],
  };
}

/* ---------- Parti comuni ---------- */
function testata(pre, percorso) {
  const voci = navigazione
    .map(({ href, etichetta }) => {
      const attiva = percorso === href;
      return `<li><a href="${pre}${href}"${attiva ? ' aria-current="page"' : ''}>${etichetta}</a></li>`;
    })
    .join('');
  return `<header class="testata">
  <div class="contenitore testata__riga">
    <a class="marchio" href="${pre || './'}" aria-label="${dati.nomeCompleto}, psicologa: pagina iniziale">
      <span class="marchio__nome" translate="no">${dati.nome}</span>
      <span class="marchio__ruolo">Psicologa ad Acilia e online</span>
    </a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-principale"><span class="menu-btn__linee" aria-hidden="true"></span>Menu</button>
    <nav id="menu-principale" class="menu" aria-label="Principale">
      <ul class="menu__voci">${voci}</ul>
      <a class="menu__telefono" href="${dati.telefonoLink}">${dati.telefono}</a>
      <a class="btn menu__cta" href="${pre}contatti/#messaggio">Prenota un colloquio</a>
    </nav>
  </div>
</header>`;
}

function barra(pre) {
  return `<nav class="barra" aria-label="Contatti rapidi">
  <a class="barra__voce" href="${dati.telefonoLink}">${icona.telefono}Chiama</a>
  <a class="barra__voce" href="${dati.whatsappLink}" rel="noopener">${icona.whatsapp}WhatsApp</a>
  <a class="barra__voce" href="mailto:${dati.email}">${icona.email}Email</a>
  <a class="btn" href="${pre}contatti/#messaggio">Prenota</a>
</nav>`;
}

function blocchiChiusura(pre) {
  const [utente, dominio] = dati.email.split('@');
  return `<section class="chiusura" aria-labelledby="chiusura-titolo">
  <div class="contenitore" data-gruppo>
    <h2 id="chiusura-titolo" data-entra>${esc(chiusura.titolo)}</h2>
    <p class="chiusura__testo" data-entra>${esc(chiusura.testo)}</p>
    <a class="chiusura__email" href="mailto:${dati.email}" translate="no" data-entra><span>${utente}@</span><span>${dominio}</span></a>
    <div class="chiusura__righe" data-entra>
      <div class="azioni">
        <a class="btn" href="${pre}contatti/#messaggio">Prenota un primo colloquio</a>
        <a class="btn btn--contorno" href="${dati.telefonoLink}">${icona.telefono}${dati.telefono}</a>
      </div>
      <p class="chiusura__nota">${esc(notaMinori)}</p>
    </div>
  </div>
</section>`;
}

function piede(pre) {
  const voci = [{ href: '', etichetta: 'Pagina iniziale' }, ...navigazione]
    .map(({ href, etichetta }) => `<li><a href="${pre}${href || (pre ? '' : './')}">${etichetta}</a></li>`)
    .join('');
  return `<footer class="piede">
  <div class="contenitore piede__griglia">
    <figure class="piede__foto">${foto(pre, 'studio-stanza', { sizes: '(min-width: 64rem) 36rem, 100vw' })}</figure>
    <div class="piede__corpo">
      <p class="piede__nome">${dati.nomeCompleto}</p>
      <p class="piede__ruolo">Psicologa · ${dati.orari}, in studio ad ${s.quartiere} e online</p>
      <nav aria-label="Pagine del sito"><ul class="piede__menu">${voci}</ul></nav>
      <div class="piede__blocchi">
        <div>
          <h2>Studio</h2>
          <address>presso ${s.presso}<br>${s.via}<br>${s.cap} ${s.citta} (${s.quartiere})</address>
          <a href="${mappaLink}" rel="noopener">Apri in Google Maps</a>
        </div>
        <div>
          <h2>Contatti</h2>
          <ul class="piede__lista">
            <li><a href="${dati.telefonoLink}">${dati.telefono}</a></li>
            <li><a href="${dati.whatsappLink}" rel="noopener">WhatsApp</a></li>
            <li><a href="mailto:${dati.email}">${dati.email}</a></li>
            <li><a href="${dati.facebook}" rel="noopener">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div class="piede__legale">
        <p>${dati.nomeCompleto} · Psicologa · Iscritta all’${dati.albo.ordine} n. ${dati.albo.numero} · P.IVA ${seg(dati.partitaIva)}</p>
        <p><a href="${pre}privacy-policy/">Privacy Policy</a><a href="${pre}cookie-policy/">Cookie Policy</a></p>
      </div>
    </div>
  </div>
</footer>`;
}

function pagina({ percorso, titolo, descrizione, corpo, extra, conChiusura = true }) {
  const profondita = percorso === '' || percorso.endsWith('.html') ? 0 : percorso.split('/').filter(Boolean).length;
  // La 404 può comparire a qualsiasi indirizzo: i suoi collegamenti partono dalla radice
  const pre = percorso === '404.html' ? '/' : '../'.repeat(profondita);
  const canonical = `${dati.dominio}/${percorso === '404.html' ? '' : percorso}`;
  const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(descrizione)}">
<!-- Versione parallela: non indicizzata. Al passaggio definitivo: "index, follow" -->
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="${pre}favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#fbf8f3">
<meta property="og:type" content="website">
<meta property="og:locale" content="it_IT">
<meta property="og:site_name" content="${dati.nomeCompleto}, Psicologa">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(descrizione)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${dati.dominio}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Dott.ssa Maria Grazia De Zan, psicologa ad Acilia (Roma) e online">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="${pre}assets/font/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${pre}assets/font/source-sans-3.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${pre}assets/css/stile.css">
<script type="application/ld+json">${JSON.stringify(datiStrutturati(extra)).replace(/</g, '\\u003c')}</script>
<script src="${pre}assets/js/sito.js" defer></script>
</head>
<body>
<a class="salta" href="#contenuto">Vai al contenuto</a>
${testata(pre, percorso)}
<main id="contenuto">
${corpo(pre)}
${conChiusura ? blocchiChiusura(pre) : ''}
</main>
${piede(pre)}
${barra(pre)}
</body>
</html>
`;
  const file = percorso === '' ? 'index.html' : percorso.endsWith('.html') ? percorso : `${percorso}index.html`;
  const dest = join(radice, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  return percorso;
}

/* ---------- Blocchi riusati ---------- */
function foglietto() {
  const gruppi = passi
    .map(
      (g) => `<div class="foglietto__gruppo">
      <h3 class="foglietto__quando">${esc(g.quando)}</h3>
      <ul class="foglietto__righe">${g.righe
        .map(
          (r) =>
            `<li class="foglietto__riga"><span class="foglietto__cosa">${esc(r.cosa)}</span>${
              r.valore ? `<span class="foglietto__valore">${esc(r.valore)}</span>` : ''
            }</li>`
        )
        .join('')}</ul>
    </div>`
    )
    .join('\n');
  return `<div class="foglietto" data-entra>
    ${gruppi}
    <p class="foglietto__chiusura">${esc(passiChiusura)}</p>
  </div>`;
}

function apertura({ titolo, lead, fotoNome, fuoco, prioritaria = true, pre }) {
  const conFoto = Boolean(fotoNome);
  return `<section class="apertura${conFoto ? ' apertura--con-foto' : ''}">
  <div class="contenitore apertura__griglia" data-gruppo>
    <div class="apertura__testo">
      <h1 data-entra>${esc(titolo)}</h1>
      ${tratto}
      <p class="lead apertura__lead" data-entra>${seg(lead)}</p>
    </div>
    ${
      conFoto
        ? `<figure class="arco" style="--fuoco: ${fuoco}" data-entra>${foto(pre, fotoNome, {
            prioritaria,
            sizes: '(min-width: 64rem) 24rem, 7.5rem',
          })}</figure>`
        : ''
    }
  </div>
</section>`;
}

const fraseTariffe = `Le tariffe per incontro sono: ${dati.tariffe
  .map((t) => `${t.voce.toLowerCase()} ${t.prezzo}\u00a0€`)
  .join(', ')}.`;

const tabellaTariffe = `<dl class="tariffe">${dati.tariffe
  .map((t) => `<div class="tariffe__riga"><dt>${esc(t.voce)}</dt><dd>${t.prezzo}&nbsp;€</dd></div>`)
  .join('')}</dl>`;

/* ==========================================================================
   Pagine
   ========================================================================== */
const pagine = [];

/* ---------- Home ---------- */
pagine.push(
  pagina({
    percorso: '',
    titolo: 'Psicologa ad Acilia (Roma) e online | Dott.ssa Maria Grazia De Zan',
    descrizione:
      'Psicologa clinica sistemico-relazionale ad Acilia (Roma) e online. Colloqui per adolescenti, adulti, coppie e famiglie; sostegno alla genitorialità.',
    corpo: (pre) => `<div class="split">
  <div class="split__testo">
    <section class="eroe" data-foto="0">
      <div class="eroe__griglia">
        <h1>${esc(home.titolo)}</h1>
        <figure class="arco solo-telefono" style="--fuoco: 50% 30%">${foto(pre, 'ritratto', {
          prioritaria: true,
          sizes: '11rem',
        })}</figure>
        <div class="eroe__resto">
          ${tratto}
          <p class="lead eroe__intro">${esc(home.intro)}</p>
          <div class="azioni">
            <a class="btn" href="${pre}contatti/#messaggio">Prenota un primo colloquio</a>
            <a class="btn btn--contorno" href="${dati.telefonoLink}">${icona.telefono}Chiama ${dati.telefono}</a>
          </div>
          <p class="eroe__albo">Iscritta all’${dati.albo.ordine} dal ${dati.albo.dal}, n.&nbsp;${dati.albo.numero}</p>
        </div>
      </div>
    </section>

    <section class="blocco" aria-labelledby="chi-titolo" data-foto="0" data-gruppo>
      <h2 id="chi-titolo" data-entra>${esc(home.destinatariTitolo)}</h2>
      <ul class="destinatari">
        ${home.destinatari
          .map((d) => `<li data-entra><h3>${esc(d.nome)}</h3><p>${esc(d.testo)}</p></li>`)
          .join('')}
      </ul>
      <p class="destinatari__nota" data-entra>${esc(home.genitori)}</p>
    </section>

    <section class="blocco home-campo" aria-labelledby="aree-titolo" data-foto="1" data-gruppo>
      <div class="foglio">
        <h2 id="aree-titolo" data-entra>${esc(home.areeTitolo)}</h2>
        <p class="tenue" style="margin-top:1rem" data-entra>${esc(home.areeIntro)}</p>
        <ul class="aree-breve">
          ${aree
            .map(
              (a) =>
                `<li data-entra><a class="voce-area" href="${pre}aree-di-intervento/#${a.id}"><h3>${esc(a.titolo)}</h3><p>${esc(
                  a.breve
                )}</p></a></li>`
            )
            .join('')}
        </ul>
        <a class="vai" href="${pre}aree-di-intervento/" data-entra>Leggi tutte le aree di intervento</a>
      </div>
    </section>

    <section class="blocco" aria-labelledby="lavoro-titolo" data-foto="1" data-gruppo>
      <div class="lettera">
        <h2 id="lavoro-titolo" data-entra>${esc(home.lavoroTitolo)}</h2>
        <div class="lettera__testo" data-entra>${paragrafi(home.lavoro)}</div>
        <ul class="lettera__fatti" data-entra>${home.lavoroFatti.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <div class="firma" data-entra>
          ${foto(pre, 'viso', { alt: '', sizes: '3.5rem' })}
          <div><p class="firma__nome">Maria Grazia De Zan</p><p class="firma__ruolo">Psicologa clinica</p></div>
        </div>
        <a class="vai" href="${pre}chi-sono/" data-entra>Il mio percorso e la mia formazione</a>
      </div>
      <figure class="foto solo-telefono" style="margin-top:3rem" data-entra>${foto(pre, 'studio-diplomi', {
        sizes: '100vw',
      })}<figcaption>Lo studio ad Acilia, presso Poliofficina.</figcaption></figure>
    </section>

    <section class="blocco blocco--ultimo" aria-labelledby="passi-titolo" data-foto="2" data-gruppo>
      <div class="passi-sezione">
        <div class="passi-sezione__intro">
          <h2 id="passi-titolo" data-entra>${esc(home.passiTitolo)}</h2>
          <p data-entra>${esc(home.passiIntro)}</p>
        </div>
        ${foglietto()}
        <a class="vai" href="${pre}primo-colloquio/" data-entra>Cosa aspettarsi dal primo colloquio</a>
      </div>
      <figure class="foto solo-telefono" style="margin-top:3rem" data-entra>${foto(pre, 'studio-sedie', {
        sizes: '100vw',
      })}<figcaption>La stanza dei colloqui.</figcaption></figure>
    </section>
  </div>

  <aside class="palco" aria-label="Foto di Maria Grazia De Zan e del suo studio">
    <div class="palco__cornice">
      <figure class="palco__foto attiva" style="--fuoco: 50% 28%">${foto(pre, 'ritratto', { sizes: '45vw', prioritaria: true })}<figcaption class="palco__didascalia">Maria Grazia De Zan</figcaption></figure>
      <figure class="palco__foto" aria-hidden="true" style="--fuoco: 50% 45%">${foto(pre, 'studio-diplomi', { sizes: '45vw' })}<figcaption class="palco__didascalia">Lo studio ad Acilia, presso Poliofficina</figcaption></figure>
      <figure class="palco__foto" aria-hidden="true" style="--fuoco: 50% 60%">${foto(pre, 'studio-sedie', { sizes: '45vw' })}<figcaption class="palco__didascalia">La stanza dei colloqui</figcaption></figure>
    </div>
  </aside>
</div>`,
  })
);

/* ---------- Chi sono ---------- */
pagine.push(
  pagina({
    percorso: 'chi-sono/',
    titolo: 'Chi sono | Dott.ssa Maria Grazia De Zan, psicologa ad Acilia e online',
    descrizione:
      'Psicologa clinica con formazione sistemico-relazionale e oltre quindici anni di esperienza tra studio, scuola e famiglie. Il mio percorso e il mio approccio.',
    corpo: (pre) => `${apertura({ pre, titolo: chiSono.titolo, lead: chiSono.lead, fotoNome: 'ritratto', fuoco: '50% 30%' })}

<section class="sezione" style="padding-top:0" aria-labelledby="percorso-titolo">
  <div class="contenitore due-colonne" data-gruppo>
    <div class="due-colonne__lato">
      <h2 id="percorso-titolo" data-entra>${esc(chiSono.percorsoTitolo)}</h2>
      <figure class="foto solo-desktop foto--lato" data-entra>${foto(pre, 'studio-diplomi', {
        sizes: '22rem',
      })}<figcaption>I titoli di studio alla parete dello studio.</figcaption></figure>
    </div>
    <div class="testo-lungo misura" data-entra>${paragrafi(chiSono.percorso)}</div>
  </div>
</section>

<section class="sezione campo" aria-labelledby="approccio-titolo">
  <div class="contenitore affiancato" data-gruppo>
    <div>
      <h2 id="approccio-titolo" data-entra>${esc(chiSono.approccioTitolo)}</h2>
      <div class="testo-lungo misura" style="margin-top:1.5rem" data-entra>${paragrafi(chiSono.approccio)}</div>
    </div>
    <figure class="foto" data-entra>${foto(pre, 'alla-scrivania', {
      sizes: '(min-width: 64rem) 26rem, 100vw',
    })}<figcaption>Nel mio studio ad Acilia.</figcaption></figure>
  </div>
</section>`,
  })
);

/* ---------- Aree di intervento ---------- */
pagine.push(
  pagina({
    percorso: 'aree-di-intervento/',
    titolo: 'Aree di intervento | Psicologa ad Acilia e online | Dott.ssa Maria Grazia De Zan',
    descrizione:
      'Sostegno alla genitorialità, DSA e ADHD, adolescenza, coppia e famiglia, disturbi dell’umore. Colloqui psicologici ad Acilia (Roma) e online.',
    corpo: (pre) => `${apertura({ pre, titolo: areePagina.titolo, lead: areePagina.intro, fotoNome: 'studio-diplomi', fuoco: '50% 40%' })}

<div class="contenitore aree-pagina" style="padding-bottom:var(--sezione)">
  <div class="indice-blocco">
    <nav aria-labelledby="indice-titolo">
      <p class="indice__titolo" id="indice-titolo">In questa pagina</p>
      <ul class="indice">${aree.map((a) => `<li><a href="#${a.id}">${esc(a.titolo)}</a></li>`).join('')}</ul>
    </nav>
  </div>
  <div class="aree-elenco">
    ${aree
      .map(
        (a) => `<section id="${a.id}" class="area" aria-labelledby="${a.id}-titolo" data-gruppo>
      <h2 id="${a.id}-titolo" data-entra>${esc(a.titolo)}</h2>
      <div class="testo-lungo" data-entra>${paragrafi(a.testo)}</div>
      ${a.nota ? `<p class="nota" data-entra>${esc(a.nota)}</p>` : ''}
    </section>`
      )
      .join('\n    ')}
  </div>
</div>`,
  })
);

/* ---------- Il primo colloquio ---------- */
pagine.push(
  pagina({
    percorso: 'primo-colloquio/',
    titolo: 'Il primo colloquio | Psicologa ad Acilia e online | Dott.ssa Maria Grazia De Zan',
    descrizione:
      'Cosa aspettarsi dal primo colloquio psicologico: come funziona, in studio ad Acilia o online, durata degli incontri e costi.',
    corpo: (pre) => `${apertura({ pre, titolo: primoColloquio.titolo, lead: primoColloquio.lead, fotoNome: 'studio-sedie', fuoco: '50% 62%' })}

<section class="sezione" style="padding-top:0" aria-labelledby="aspettarsi-titolo">
  <div class="contenitore due-colonne" data-gruppo>
    <h2 id="aspettarsi-titolo" data-entra>${esc(primoColloquio.aspettarsiTitolo)}</h2>
    <div class="testo-lungo misura" data-entra>${paragrafi(primoColloquio.aspettarsi)}</div>
  </div>
</section>

<section class="sezione campo" aria-labelledby="passi-titolo">
  <div class="contenitore passi-sezione passi-sezione--larga" data-gruppo>
    <div class="passi-sezione__intro">
      <h2 id="passi-titolo" data-entra>${esc(home.passiTitolo)}</h2>
      <p data-entra>${esc(home.passiIntro)}</p>
    </div>
    ${foglietto()}
  </div>
</section>

<section class="sezione" aria-labelledby="luogo-titolo">
  <div class="contenitore affiancato" data-gruppo>
    <div>
      <h2 id="luogo-titolo" data-entra>${esc(primoColloquio.luogoTitolo)}</h2>
      <div class="luoghi luoghi--colonna">
        <div data-entra>
          <h3>${esc(primoColloquio.studioTitolo)}</h3>
          <p>${esc(primoColloquio.studioTesto)}</p>
          <a class="vai" href="${mappaLink}" rel="noopener">Apri in Google Maps</a>
        </div>
        <div data-entra>
          <h3>${esc(primoColloquio.onlineTitolo)}</h3>
          <p>${esc(primoColloquio.onlineTesto)}</p>
        </div>
      </div>
    </div>
    <figure class="foto" data-entra>${foto(pre, 'alla-scrivania', {
      sizes: '(min-width: 64rem) 30rem, 100vw',
    })}<figcaption>Alla scrivania dello studio ad Acilia.</figcaption></figure>
  </div>
</section>

<section class="sezione" style="padding-top:0" aria-labelledby="costi-titolo">
  <div class="contenitore due-colonne" data-gruppo>
    <h2 id="costi-titolo" data-entra>${esc(primoColloquio.costiTitolo)}</h2>
    <div class="misura" data-entra>
      <p>${esc(primoColloquio.costiTesto)}</p>
      ${tabellaTariffe}
      <p class="piccolo tenue" style="margin-top:0.75rem">${esc(primoColloquio.costiNota)}</p>
      <p style="margin-top:1.25rem">Primo colloquio: ${seg(dati.primoColloquioCosto)}</p>
      <p class="nota">${esc(notaMinori)}</p>
    </div>
  </div>
</section>`,
  })
);

/* ---------- Domande frequenti ---------- */
const domandeComplete = faq.domande.filter((d) => !d.risposta.join(' ').includes('[DA '));
pagine.push(
  pagina({
    percorso: 'faq/',
    titolo: 'Domande frequenti | Psicologa ad Acilia e online | Dott.ssa Maria Grazia De Zan',
    descrizione:
      'Durata degli incontri, studio o online, riservatezza, minorenni, costi e prenotazione: le risposte alle domande più frequenti.',
    extra: {
      '@type': 'FAQPage',
      mainEntity: domandeComplete.map((d) => ({
        '@type': 'Question',
        name: d.domanda,
        acceptedAnswer: {
          '@type': 'Answer',
          text: [d.mostra === 'tariffe' ? fraseTariffe : '', ...d.risposta].filter(Boolean).join(' '),
        },
      })),
    },
    corpo: (pre) => `${apertura({ pre, titolo: faq.titolo, lead: faq.lead, fotoNome: 'alla-scrivania', fuoco: '55% 30%' })}

<section class="sezione" style="padding-top:0" aria-labelledby="elenco-titolo">
  <div class="contenitore">
    <h2 id="elenco-titolo" class="sr-only">Elenco delle domande</h2>
    <div class="faq" data-gruppo>
      ${faq.domande
        .map(
          (d) => `<details class="faq__voce" data-entra>
        <summary>${esc(d.domanda)}</summary>
        <div class="faq__risposta">
          ${d.mostra === 'tariffe' ? `<p>${esc(fraseTariffe)}</p>` : ''}
          ${paragrafi(d.risposta)}
          ${
            d.mostra === 'contatti'
              ? `<ul class="faq__contatti">
            <li><a href="${dati.telefonoLink}">Telefono ${dati.telefono}</a></li>
            <li><a href="${dati.whatsappLink}" rel="noopener">WhatsApp</a></li>
            <li><a href="mailto:${dati.email}">${dati.email}</a></li>
            <li><a href="${pre}contatti/#messaggio">Prepara il messaggio</a></li>
          </ul>`
              : ''
          }
        </div>
      </details>`
        )
        .join('\n      ')}
    </div>
    <p class="faq-altro" data-entra>${esc(faq.altro)} <a href="${pre}contatti/">Vai ai contatti</a></p>
  </div>
</section>`,
  })
);

/* ---------- Contatti ---------- */
const testoBase = 'Buongiorno dottoressa, vorrei fissare un primo colloquio. Quando avrebbe disponibilità? Grazie.';
const numeroWa = dati.whatsappLink.replace('https://wa.me/', '');
const scelte = (nome, legenda, opzioni) => `<fieldset class="scelta">
        <legend>${legenda}</legend>
        <div class="scelta__opzioni">
          ${opzioni
            .map(
              (o) =>
                `<label class="pillola"><input type="radio" name="${nome}" value="${o.valore}" data-frase="${esc(o.frase)}"><span>${esc(
                  o.etichetta
                )}</span></label>`
            )
            .join('\n          ')}
        </div>
      </fieldset>`;

pagine.push(
  pagina({
    percorso: 'contatti/',
    conChiusura: false,
    titolo: 'Contatti | Psicologa ad Acilia e online | Dott.ssa Maria Grazia De Zan',
    descrizione:
      'Per fissare un primo colloquio: telefono, WhatsApp o email. Studio ad Acilia (Roma) presso Poliofficina, colloqui anche online.',
    corpo: (pre) => `${apertura({ pre, titolo: contatti.titolo, lead: contatti.lead, fotoNome: 'viso', fuoco: '50% 35%' })}

<div class="contenitore contatti-griglia" style="padding-bottom:var(--sezione)">
  <section class="contatti-recapiti" aria-labelledby="recapiti-titolo" data-gruppo>
    <h2 id="recapiti-titolo" class="sr-only">Recapiti</h2>
    <ul class="recapiti">
      <li data-entra><a href="${dati.telefonoLink}"><span class="recapiti__etichetta">Telefono</span><span class="recapiti__valore">${dati.telefono}</span></a></li>
      <li data-entra><a href="${dati.whatsappLink}" rel="noopener"><span class="recapiti__etichetta">WhatsApp</span><span class="recapiti__valore">${dati.telefono}</span></a></li>
      <li data-entra><a href="mailto:${dati.email}"><span class="recapiti__etichetta">Email</span><span class="recapiti__valore">${dati.email}</span></a></li>
    </ul>
  </section>

  <section id="messaggio" class="messaggio" aria-labelledby="messaggio-titolo" data-whatsapp="${numeroWa}" data-email="${dati.email}" data-gruppo>
    <h2 id="messaggio-titolo" data-entra>${esc(contatti.messaggioTitolo)}</h2>
    <p data-entra>${esc(contatti.messaggioIntro)}</p>
    <div data-entra>
      ${scelte('per-chi', 'Per chi è il colloquio?', contatti.perChi)}
      ${scelte('dove', 'Dove preferisci?', contatti.dove)}
      <div class="campo-testo">
        <label for="nome">Il tuo nome <span class="tenue">(facoltativo)</span></label>
        <input id="nome" name="nome" type="text" autocomplete="given-name" maxlength="60">
      </div>
      <div class="campo-testo">
        <label for="testo-messaggio">Il messaggio</label>
        <textarea id="testo-messaggio" name="testo" rows="5" maxlength="800" aria-describedby="avviso-messaggio">${esc(testoBase)}</textarea>
        <p class="campo-testo__aiuto">Puoi modificarlo come vuoi prima di inviarlo. <button type="button" class="riscrivi" hidden>Riscrivi dalle scelte</button></p>
      </div>
      <p class="messaggio__avviso" id="avviso-messaggio">${esc(contatti.avviso)}</p>
      <div class="azioni">
        <a class="btn" data-invia="whatsapp" href="${dati.whatsappLink}?text=${encodeURIComponent(testoBase)}" rel="noopener">${icona.whatsapp}Invia su WhatsApp</a>
        <a class="btn btn--contorno" data-invia="email" href="mailto:${dati.email}?subject=${encodeURIComponent(
          'Richiesta di un primo colloquio'
        )}&amp;body=${encodeURIComponent(testoBase)}">${icona.email}Invia per email</a>
      </div>
    </div>
  </section>

  <section class="studio-blocco" aria-labelledby="studio-titolo" data-gruppo>
    <h2 id="studio-titolo" data-entra>${esc(contatti.studioTitolo)}</h2>
    <address data-entra>presso ${s.presso}<br>${s.via}<br>${s.cap} ${s.citta} (${s.quartiere})</address>
    <p data-entra>${esc(dati.orari)}. ${esc(contatti.online)}</p>
    <div class="azioni" style="margin-top:1.25rem" data-entra><a class="btn btn--contorno" href="${mappaLink}" rel="noopener">Apri in Google Maps</a></div>
    <figure class="foto foto--alta" data-entra>${foto(pre, 'studio-diplomi', {
      sizes: '(min-width: 64rem) 30rem, 100vw',
    })}<figcaption>Lo studio, presso Poliofficina.</figcaption></figure>
    <p class="nota" data-entra>${esc(notaMinori)}</p>
  </section>
</div>`,
  })
);

/* ---------- Privacy Policy ---------- */
pagine.push(
  pagina({
    percorso: 'privacy-policy/',
    conChiusura: false,
    titolo: 'Privacy Policy | Dott.ssa Maria Grazia De Zan, Psicologa',
    descrizione:
      'Informativa sul trattamento dei dati personali di chi visita il sito della Dott.ssa Maria Grazia De Zan, psicologa ad Acilia (Roma) e online.',
    corpo: (pre) => `<article class="contenitore legale">
  <h1 data-entra>Privacy Policy</h1>
  <p class="legale__data">Ultimo aggiornamento: ${AGGIORNATO}</p>
  <p style="margin-top:2rem">Questa informativa descrive come vengono trattati i dati personali di chi visita il sito o lo usa per mettersi in contatto, ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR).</p>

  <h2>Titolare del trattamento</h2>
  <p>Il titolare del trattamento è:</p>
  <address>${dati.nomeCompleto}, ${dati.titolo}<br>${s.via}, ${s.cap} ${s.citta} (presso ${s.presso})<br>Email: <a href="mailto:${dati.email}">${dati.email}</a><br>Telefono: <a href="${dati.telefonoLink}">${dati.telefono}</a><br>P.IVA ${seg(dati.partitaIva)}</address>

  <h2>Quali dati vengono trattati</h2>
  <p><strong>Dati di navigazione.</strong> Come per qualsiasi sito, il servizio che lo ospita (${seg(dati.hosting)}) registra automaticamente alcuni dati tecnici, come l’indirizzo IP, il tipo di browser e l’orario della visita, per garantire il funzionamento e la sicurezza del sito. Questi dati non vengono usati per identificare i visitatori.</p>
  <p><strong>Dati inviati volontariamente.</strong> Se scrivi via email o WhatsApp, oppure telefoni, vengono trattati i dati che scegli di comunicare: nome, recapito e contenuto del messaggio.</p>
  <p><strong>Il messaggio preparato sul sito.</strong> Nella pagina Contatti puoi comporre un messaggio. Il testo resta nel tuo dispositivo: il sito non lo salva e non lo invia. Parte solo se scegli tu di aprirlo con WhatsApp o con la tua app di posta.</p>
  <p><strong>Dati sanitari.</strong> Ti chiedo di non inserire nei messaggi informazioni sulla salute o altri dati personali sensibili. Se vengono comunque comunicati, saranno trattati solo per rispondere alla richiesta.</p>

  <h2>Perché vengono trattati e su quale base</h2>
  <ul>
    <li>Rispondere alle richieste di informazioni e fissare un primo colloquio, su tua richiesta (art. 6, par. 1, lett. b, GDPR).</li>
    <li>Garantire la sicurezza del sito, per legittimo interesse del titolare (art. 6, par. 1, lett. f, GDPR).</li>
  </ul>

  <h2>Come vengono trattati</h2>
  <p>I dati non vengono diffusi, ceduti a terzi né usati per finalità commerciali o di profilazione. Per il funzionamento del sito e dei contatti ci si avvale di fornitori che agiscono come responsabili del trattamento o titolari autonomi:</p>
  <ul>
    <li>${seg(dati.hosting)}, per ospitare il sito;</li>
    <li>Google LLC, che fornisce la casella email della titolare;</li>
    <li>WhatsApp (Meta Platforms), solo se scegli di scrivere tramite WhatsApp.</li>
  </ul>
  <p>Alcuni di questi fornitori hanno sede negli Stati Uniti. Il trasferimento dei dati avviene sulla base delle garanzie previste dal GDPR, come il Data Privacy Framework UE-USA o le clausole contrattuali standard. <mark class="segnaposto">[DA VERIFICARE: garanzie di trasferimento indicate dai singoli fornitori]</mark></p>

  <h2>Per quanto tempo vengono conservati</h2>
  <p>I dati inviati per contattarmi sono conservati per il tempo necessario a gestire la richiesta. <mark class="segnaposto">[DA COMPLETARE: tempo massimo di conservazione dei messaggi]</mark></p>
  <p>Se dal contatto nasce un percorso professionale, il trattamento dei dati è regolato da un’informativa specifica, consegnata al primo colloquio insieme al consenso informato. <mark class="segnaposto">[DA VERIFICARE: informativa e consenso per i pazienti]</mark></p>

  <h2>I tuoi diritti</h2>
  <p>In qualsiasi momento puoi chiedere di:</p>
  <ul>
    <li>accedere ai tuoi dati e riceverne copia;</li>
    <li>correggerli o aggiornarli;</li>
    <li>cancellarli o limitarne il trattamento;</li>
    <li>opporti al trattamento basato sul legittimo interesse;</li>
    <li>ricevere i dati in un formato leggibile (portabilità).</li>
  </ul>
  <p>Per esercitare questi diritti scrivi a <a href="mailto:${dati.email}">${dati.email}</a>. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" rel="noopener">www.garanteprivacy.it</a>).</p>

  <h2>Cookie</h2>
  <p>Il sito non usa cookie di profilazione né strumenti di statistica. I dettagli sono nella <a href="${pre}cookie-policy/">Cookie Policy</a>.</p>
</article>`,
  })
);

/* ---------- Cookie Policy ---------- */
pagine.push(
  pagina({
    percorso: 'cookie-policy/',
    conChiusura: false,
    titolo: 'Cookie Policy | Dott.ssa Maria Grazia De Zan, Psicologa',
    descrizione:
      'Informazioni sull’uso dei cookie nel sito della Dott.ssa Maria Grazia De Zan: nessun cookie di profilazione o di statistica.',
    corpo: (pre) => `<article class="contenitore legale">
  <h1 data-entra>Cookie Policy</h1>
  <p class="legale__data">Ultimo aggiornamento: ${AGGIORNATO}</p>
  <p style="margin-top:2rem">I cookie sono piccoli file che un sito può salvare nel browser di chi lo visita. Questa pagina spiega quali cookie usa questo sito, nel rispetto delle Linee guida del Garante per la protezione dei dati personali del 10 giugno 2021.</p>

  <h2>In breve</h2>
  <p>Questo sito <strong>non usa cookie di profilazione, pubblicitari o di statistica</strong> e non contiene strumenti di tracciamento come Google Analytics o pixel dei social network. Per questo non viene mostrato alcun banner per il consenso.</p>

  <h2>Cookie tecnici</h2>
  <p>Il sito non imposta cookie propri. Il servizio che lo ospita (${seg(dati.hosting)}) può usare strumenti strettamente tecnici, necessari alla sicurezza e al corretto funzionamento. Questi strumenti non richiedono consenso e non servono a tracciare la navigazione.</p>

  <h2>Caratteri e immagini</h2>
  <p>I caratteri tipografici e le immagini sono ospitati direttamente sul sito: la loro visualizzazione non comporta collegamenti a servizi esterni come Google Fonts.</p>

  <h2>Collegamenti a servizi esterni</h2>
  <p>Alcuni pulsanti portano a servizi esterni: Google Maps per le indicazioni stradali, WhatsApp per scrivere un messaggio e la pagina Facebook. Questi servizi si aprono solo se scegli di usarli, e da quel momento valgono le loro informative sulla privacy e sui cookie.</p>

  <h2>Come gestire i cookie</h2>
  <p>Puoi in ogni momento consultare, bloccare o cancellare i cookie dalle impostazioni del tuo browser, alla voce dedicata alla privacy o ai dati dei siti.</p>

  <h2>Contatti</h2>
  <p>Per qualsiasi domanda sul trattamento dei dati puoi scrivere a <a href="mailto:${dati.email}">${dati.email}</a>. Le informazioni complete sono nella <a href="${pre}privacy-policy/">Privacy Policy</a>.</p>
</article>`,
  })
);

/* ---------- 404 ---------- */
pagina({
  percorso: '404.html',
  conChiusura: false,
  titolo: 'Pagina non trovata | Dott.ssa Maria Grazia De Zan, Psicologa',
  descrizione: 'La pagina richiesta non esiste o è stata spostata.',
  corpo: (pre) => `<section class="contenitore non-trovata">
  <h1>Questa pagina non esiste</h1>
  ${tratto}
  <p class="lead">Il collegamento potrebbe essere sbagliato, o la pagina è stata spostata. Puoi tornare alla pagina iniziale o andare ai contatti.</p>
  <div class="azioni">
    <a class="btn" href="${pre}">Torna alla pagina iniziale</a>
    <a class="btn btn--contorno" href="${pre}contatti/">Vai ai contatti</a>
  </div>
</section>`,
});

/* ---------- robots.txt e sitemap ---------- */
writeFileSync(
  join(radice, 'robots.txt'),
  `# Versione parallela del sito: non indicizzata.\n# Al passaggio definitivo sostituire con "Allow: /" e togliere il noindex dalle pagine.\nUser-agent: *\nDisallow: /\n\nSitemap: ${dati.dominio}/sitemap.xml\n`
);
writeFileSync(
  join(radice, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pagine
    .map((p) => `  <url><loc>${dati.dominio}/${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);

console.log(`Generate ${pagine.length + 1} pagine in ${radice}`);
