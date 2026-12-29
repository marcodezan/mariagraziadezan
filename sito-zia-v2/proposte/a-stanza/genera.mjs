// Genera la home della proposta A, "La stanza".
// I testi arrivano da ../../_strumenti/contenuti.mjs, senza modifiche.
// Uso: node proposte/a-stanza/genera.mjs (dalla cartella sito-zia-v2)
import { writeFileSync } from 'node:fs';
import { dati, home, faq, aree, chiusura, navigazione, notaMinori, mappaLink } from '../../_strumenti/contenuti.mjs';

const R = '../../'; // le pagine interne restano quelle attuali
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/\[DA COMPLETARE:[^\]]*\]/g, (m) => `<mark class="segnaposto">${m}</mark>`);
const prenota = `${R}contatti/#messaggio`;
const st = dati.studio;
const email = dati.email.replace('@', '@<wbr>');

const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
const ic = {
  tel: svg('<path d="M6.6 3.5h2.6l1.4 4-2 1.4a12 12 0 0 0 6.5 6.5l1.4-2 4 1.4v2.6a1.6 1.6 0 0 1-1.7 1.6A16.5 16.5 0 0 1 5 5.2a1.6 1.6 0 0 1 1.6-1.7Z"/>'),
  wa: svg('<path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6Z"/>'),
  mail: svg('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/>'),
};

// La sedia dello studio. I gruppi dicono chi si siede: uno, due, una famiglia.
const sedia = (x, scala, verso = 1) => `<g transform="translate(${x} ${130 - 130 * scala}) scale(${scala * verso} ${scala})${verso < 0 ? ' translate(-100 0)' : ''}">
<path class="gamba gamba--dietro" d="M45 70h6l-5 60h-3zM68 70h6l1 60h-3z"/><path class="gamba" d="M33 68h8l-12 62h-4zM74 66h8l8 64h-4z"/>
<path class="scocca" d="M8 13C6 3 20 0 24 9l13 36c2 6 6 8 12 8l32-1c13 0 15 12 5 16-12 6-36 8-49 4-11-3-15-10-17-19z"/><path class="cuscino" d="M37 45c2 6 6 8 12 8l32-1c5 0 8 2 9 5-14 5-34 7-44 4-6-2-8-8-9-16z"/></g>`;
const gruppi = [
  { l: 90, g: sedia(4, 0.82) },
  { l: 106, g: sedia(3, 1) },
  { l: 226, g: sedia(3, 1) + sedia(123, 1, -1) },
  { l: 300, g: sedia(3, 1) + sedia(114, 0.62) + sedia(197, 1, -1) },
];
const disegno = ({ l, g }) => `<svg class="sedie" style="--l:${l}" viewBox="0 0 ${l} 130" aria-hidden="true" focusable="false">${g}</svg>`;

const foto = (base, nome, ws, w, h, sizes, alt, extra = 'loading="lazy"') => {
  const set = (e) => ws.map((x) => `${base}${nome}-${x}.${e} ${x}w`).join(', ');
  return `<picture><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="${base}${nome}-${ws.at(-1)}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" decoding="async" ${extra}></picture>`;
};
const V2 = `${R}assets/img/`;

const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Psicologa ad Acilia (Roma) e online | Dott.ssa Maria Grazia De Zan</title>
<meta name="description" content="Psicologa clinica sistemico-relazionale ad Acilia (Roma) e online. Colloqui per adolescenti, adulti, coppie e famiglie; sostegno alla genitorialità.">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#4a4b53">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="preload" href="font/young-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="font/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
<script src="sito.js" defer></script>
</head>
<body>
<a class="salta" href="#contenuto">Vai al contenuto</a>
<div class="avviso"><p class="largo"><span>${esc(home.avviso)}</span><a href="${dati.telefonoLink}">${dati.telefono}</a></p></div>
<header class="testata">
  <div class="largo testata__riga">
    <a class="marchio" href="./" aria-label="${dati.nomeCompleto}, psicologa: pagina iniziale"><span translate="no">${dati.nome}</span><small>Psicologa ad Acilia e online</small></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav id="menu" class="menu" aria-label="Principale">
      <ul>${navigazione.map((n) => `<li><a href="${R}${n.href}">${n.etichetta}</a></li>`).join('')}</ul>
      <a class="btn" href="${prenota}">Prenota un colloquio</a>
    </nav>
  </div>
</header>
<main id="contenuto">

<section class="parete eroe" aria-labelledby="titolo">
  <div class="largo eroe__griglia">
    <div class="eroe__titolo">
      <p>${esc(home.etichetta)}</p>
      <h1 id="titolo">${esc(home.titolo)}</h1>
    </div>
    <div class="quadri">
      <div class="quadro quadro--grande">${foto('img/', 'ritratto', [480, 900], 900, 1070, '(min-width: 64rem) 23rem, 60vw', 'Maria Grazia De Zan, psicologa, sorridente su uno sfondo chiaro', 'fetchpriority="high"')}</div>
      <div class="quadro quadro--medio">${foto('img/', 'parete', [285, 570], 570, 712, '(min-width: 64rem) 13rem, 28vw', 'La parete grigia dello studio con i quadri e una sedia rosa', '')}</div>
      <div class="quadro quadro--piccolo">${foto('img/', 'titoli', [340], 340, 400, '(min-width: 64rem) 10rem, 24vw', 'I titoli di studio appesi nello studio', '')}</div>
    </div>
    <div class="eroe__testo">
      <p class="intro">${esc(home.intro)}</p>
      <div class="azioni"><a class="btn" href="${prenota}">Prenota un primo colloquio</a><a class="tel" href="${dati.telefonoLink}">${ic.tel}<span>oppure chiama il <b>${dati.telefono}</b></span></a></div>
      <p>${esc(home.biglietto)}.</p>
    </div>
  </div>
</section>
<div class="pavimento"><ul class="largo garanzie">${home.garanzie.map((g) => `<li>${esc(g).replace('n. ', 'n.&nbsp;')}</li>`).join('')}</ul></div>

<section class="sezione" aria-labelledby="empatia">
  <div class="largo empatia">
    <div>
      <h2 id="empatia" class="grande">${esc(home.empatiaTitolo)}</h2>
      <p class="intro">${esc(home.empatia)}</p>
      <a class="vai" href="${R}primo-colloquio/">Cosa succede al primo colloquio</a>
    </div>
    ${foto('img/', 'sedute', [480, 900], 900, 810, '(min-width: 64rem) 36rem, 100vw', 'Le sedie rosa dello studio attorno a un tavolino di legno con i fazzoletti')}
  </div>
</section>

<section class="sezione rosa" aria-labelledby="destinatari">
  <div class="largo">
    <h2 id="destinatari">${esc(home.destinatariTitolo)}</h2>
    <ul class="persone">${home.destinatari.map((d, i) => `
      <li>${disegno(gruppi[i])}<div><h3>${d.nome}</h3><p>${esc(d.testo)}</p></div></li>`).join('')}
    </ul>
    <p class="genitori">${esc(home.genitori)}</p>
  </div>
</section>

<section class="sezione" aria-labelledby="aree">
  <div class="largo aree">
    <div class="aree__lato">
      <h2 id="aree">${esc(home.areeTitolo)}</h2>
      <p>${esc(home.areeIntro)}</p>
      <a class="vai" href="${R}aree-di-intervento/">Tutte le aree di intervento</a>
    </div>
    <ul class="aree__elenco">${aree.map((a) => `
        <li><a href="${R}aree-di-intervento/#${a.id}"><h3>${esc(a.titolo)}</h3><p>${esc(a.breve)}</p></a></li>`).join('')}
    </ul>
    <div class="aiuto"><div><h3>${esc(home.areeAiuto.titolo)}</h3><p>${esc(home.areeAiuto.testo)}</p></div>
        <div class="azioni"><a class="btn btn--scuro" href="${dati.telefonoLink}">Chiama</a><a class="btn btn--linea" href="${prenota}">Scrivimi</a></div></div>
  </div>
</section>

<section class="sezione grigia" aria-labelledby="chi">
  <div class="largo chi">
    ${foto(V2, 'alla-scrivania', [400, 622], 622, 640, '(min-width: 64rem) 29rem, 100vw', 'Maria Grazia De Zan seduta alla scrivania del suo studio')}
    <div>
      <h2 id="chi">${esc(home.chiTitolo)}</h2>
      ${home.chi.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}
      <ul class="credenziali">${home.credenziali.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <a class="vai" href="${R}chi-sono/">Il mio percorso e la mia formazione</a>
    </div>
  </div>
</section>

<section class="sezione" aria-labelledby="passi">
  <div class="largo">
    <div class="passi__testa"><h2 id="passi">${esc(home.passiTitolo)}</h2><p>${esc(home.passiIntro)}</p></div>
    <ol class="passi">${home.passiNumerati.map((p, i) => `
      <li><span aria-hidden="true">${i + 1}</span><div><h3>${esc(p.titolo)}</h3><p>${esc(p.testo)}</p></div></li>`).join('')}
    </ol>
    <div class="azioni"><a class="btn" href="${prenota}">Prenota un primo colloquio</a><a class="vai" href="${R}primo-colloquio/">Cosa aspettarsi dal primo colloquio</a></div>
  </div>
</section>

<section class="sezione parete" aria-labelledby="studio">
  <div class="largo studio">
    <div class="studio__foto">
      <div class="quadro">${foto(V2, 'studio-stanza', [600, 1030], 1030, 900, '(min-width: 64rem) 32rem, 90vw', 'La stanza dei colloqui vista dall’ingresso: il tavolo scuro, le sedie rosa e i quadri alla parete')}</div>
      <div class="quadro">${foto(V2, 'studio-sedie', [480, 900], 900, 1600, '(min-width: 64rem) 14rem, 45vw', 'La stanza dei colloqui ad Acilia, con le sedie rosa attorno a un tavolino')}</div>
    </div>
    <div>
      <h2 id="studio">${esc(home.studioTitolo)}</h2>
      <p>${esc(home.studioTesto)}</p>
      <dl>
        <div><dt>${esc(st.via)}</dt><dd>presso ${st.presso}, ${st.cap} ${st.citta} (${st.quartiere})</dd></div>
        <div><dt>Su appuntamento</dt><dd>il giorno e l’ora li fissiamo insieme</dd></div>
        <div><dt>Anche online</dt><dd>in videochiamata, con la stessa riservatezza</dd></div>
        <div><dt>Da ${dati.tariffe[0].prezzo}&nbsp;€ a incontro</dt><dd>incontri di 60 minuti, <a href="${R}primo-colloquio/#costi-titolo">vedi le tariffe</a></dd></div>
      </dl>
      <a class="btn btn--linea" href="${mappaLink.replace(/&/g, '&amp;')}" rel="noopener">Apri in Google Maps</a>
    </div>
  </div>
</section>
<div class="pavimento pavimento--sottile" aria-hidden="true"></div>

<section class="sezione" aria-labelledby="faq">
  <div class="largo faq">
    <div>
      <h2 id="faq">${esc(home.faqTitolo)}</h2>
      <p>${esc(faq.lead)}</p>
      <a class="vai" href="${R}faq/">Tutte le domande</a>
    </div>
    <div>${home.faqScelte.map((i) => faq.domande[i]).map((d) => `
      <details><summary>${esc(d.domanda)}</summary>${d.risposta.map((r) => `<p>${esc(r)}</p>`).join('')}</details>`).join('')}
    </div>
  </div>
</section>

<section class="sezione chiusura" aria-labelledby="chiusura">
  <div class="largo chiusura__griglia">
    <div>
    <h2 id="chiusura" class="grande">${esc(chiusura.titolo)}</h2>
    <p class="intro">${esc(chiusura.testo)}</p>
    <div class="azioni"><a class="btn btn--scuro" href="${prenota}">Prenota un primo colloquio</a><a class="btn btn--linea" href="${dati.whatsappLink}" rel="noopener">${ic.wa}WhatsApp</a><a class="btn btn--linea" href="${dati.telefonoLink}">${ic.tel}${dati.telefono}</a></div>
    <a class="chiusura__email" href="mailto:${dati.email}" translate="no">${email}</a>
    <p class="chiusura__nota">${esc(notaMinori)}</p>
    </div>
    <div class="quadro">${foto(V2, 'viso', [200, 400], 400, 400, '18rem', 'Maria Grazia De Zan sorride in primo piano')}</div>
  </div>
</section>
</main>

<footer class="piede">
  <div class="largo piede__griglia">
    <div><p class="piede__nome">${dati.nomeCompleto}</p><p>Psicologa. Riceve su appuntamento, in studio ad Acilia e online.</p></div>
    <nav aria-label="Pagine del sito"><ul>${navigazione.map((n) => `<li><a href="${R}${n.href}">${n.etichetta}</a></li>`).join('')}</ul></nav>
    <address>presso ${st.presso}<br>${st.via}<br>${st.cap} ${st.citta} (${st.quartiere})<br><a href="${mappaLink.replace(/&/g, '&amp;')}" rel="noopener">Apri in Google Maps</a></address>
    <ul><li><a href="${dati.telefonoLink}">${dati.telefono}</a></li><li><a href="${dati.whatsappLink}" rel="noopener">WhatsApp</a></li><li><a href="mailto:${dati.email}">${email}</a></li><li><a href="${dati.facebook}" rel="noopener">Facebook</a></li></ul>
  </div>
  <div class="largo piede__legale"><p>${dati.nomeCompleto}, ${dati.titolo}. Iscritta all’${dati.albo.ordine} n. ${dati.albo.numero}. P.IVA ${esc(dati.partitaIva)}</p><p><a href="${R}privacy-policy/">Privacy Policy</a> <a href="${R}cookie-policy/">Cookie Policy</a></p></div>
</footer>
<nav class="barra" aria-label="Contatti rapidi"><a href="${dati.telefonoLink}">${ic.tel}Chiama</a><a href="${dati.whatsappLink}" rel="noopener">${ic.wa}WhatsApp</a><a href="mailto:${dati.email}">${ic.mail}Email</a><a class="btn" href="${prenota}">Prenota</a></nav>
</body>
</html>
`;
writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('Scritta proposte/a-stanza/index.html');
