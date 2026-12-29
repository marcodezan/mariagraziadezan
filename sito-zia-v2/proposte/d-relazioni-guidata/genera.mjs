// Proposta D: "Relazioni" con il messaggio guidato di "Chiaro". Scrive index.html con i testi di _strumenti/contenuti.mjs.
// Uso, da questa cartella: node genera.mjs
import { writeFileSync } from 'node:fs';
import { dati, mappaLink, navigazione, notaMinori, home, aree, faq, chiusura, contatti } from '../../_strumenti/contenuti.mjs';

const V2 = '../../'; // le pagine interne restano quelle della v2 finché lo stile non è scelto
const IMG = `${V2}assets/img/`;
const PRENOTA = '#messaggio'; // il messaggio guidato è nella prima schermata
const s = dati.studio;
const mail = `mailto:${dati.email}`;
const segna = (t) => t.replace(/\[DA (?:COMPLETARE|VERIFICARE)[^\]]*\]/g, (m) => `<mark>${m}</mark>`);

/* ---------- Le figure: due o più forme; dove si incontrano nasce il verde ---------- */
let n = 0;
const forma = (f, classe, extra = '') =>
  f.r
    ? `<circle class="${classe}" cx="${f.x}" cy="${f.y}" r="${f.r}"${extra}/>`
    : `<rect class="${classe}" x="${f.x}" y="${f.y}" width="${f.l}" height="${f.h ?? f.l}" rx="${f.rx ?? 10}"${extra}/>`;
// coppie: quali forme si incontrano, per indice
const figura = (vista, forme, coppie = [[0, 1]], classe = '') => {
  const id = `f${++n}`;
  const ritagli = [...new Set(coppie.map(([a]) => a))];
  return `<svg class="figura ${classe}" viewBox="${vista}" aria-hidden="true" focusable="false"><defs>${ritagli
    .map((i) => `<clipPath id="${id}-${i}">${forma(forme[i], '')}</clipPath>`)
    .join('')}</defs>${forme.map((f) => forma(f, f.c)).join('')}${coppie
    .map(([a, b]) => forma(forme[b], 'f-incontro', ` clip-path="url(#${id}-${a})"`))
    .join('')}</svg>`;
};
const L = 'f-lilla', B = 'f-burro', W = 'f-bianco';

const segno = figura('0 0 44 44', [{ x: 14, y: 2, l: 28, rx: 4, c: L }, { x: 16, y: 28, r: 14, c: B }], [[0, 1]], 'segno');

const figDestinatari = {
  // un figlio che esce dal riquadro di casa, ma resta in contatto
  Adolescenti: figura('0 0 200 170', [{ x: 0, y: 6, l: 122, c: L }, { x: 126, y: 122, r: 40, c: B }]),
  // una persona e il peso che porta
  Adulti: figura('0 0 200 170', [{ x: 72, y: 92, r: 72, c: B }, { x: 54, y: 6, l: 112, h: 70, c: L }], [[0, 1]]),
  // due pari che si incontrano
  Coppie: figura('0 0 200 170', [{ x: 58, y: 88, r: 58, c: L }, { x: 128, y: 88, r: 58, c: B }]),
  // più forme, più incontri
  Famiglie: figura(
    '0 0 200 170',
    [{ x: 0, y: 30, l: 92, c: L }, { x: 116, y: 58, r: 52, c: B }, { x: 98, y: 134, r: 30, c: L }, { x: 140, y: 92, l: 48, rx: 8, c: L }],
    [[0, 1], [0, 2], [1, 2], [1, 3]]
  ),
};

const figPassi = [
  figura('0 0 300 170', [{ x: 0, y: 20, l: 130, c: L }, { x: 222, y: 85, r: 70, c: W }], [[0, 1]]),
  figura('0 0 300 170', [{ x: 0, y: 20, l: 130, c: L }, { x: 158, y: 85, r: 70, c: W }], [[0, 1]]),
  figura('0 0 300 170', [{ x: 0, y: 20, l: 130, c: L }, { x: 92, y: 85, r: 70, c: W }], [[0, 1]]),
];

const figChiusura = figura(
  '0 0 640 520',
  [{ x: 20, y: 120, l: 440, h: 460, rx: 26, c: W }, { x: 395, y: 345, r: 235, c: B }],
  [[0, 1]],
  'chiusura__figura'
);

/* ---------- Icone ---------- */
const ico = (d) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
const icone = {
  tel: ico('<path d="M6.6 3.5h2.6l1.4 4-2 1.4a12 12 0 0 0 6.5 6.5l1.4-2 4 1.4v2.6a1.6 1.6 0 0 1-1.7 1.6A16.5 16.5 0 0 1 5 5.2a1.6 1.6 0 0 1 1.6-1.7Z"/>'),
  wa: ico('<path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6Z"/>'),
  mail: ico('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/>'),
};

const foto = (nome, misure, sizes, w, h, alt, attr = 'loading="lazy"', cartella = IMG) => {
  const set = (e) => misure.map((m) => `${cartella}${nome}-${m}.${e} ${m}w`).join(', ');
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="${cartella}${nome}-${misure.at(-1)}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" decoding="async" ${attr}></picture>`;
};

const descrizione =
  'Psicologa clinica sistemico-relazionale ad Acilia (Roma) e online. Colloqui per adolescenti, adulti, coppie e famiglie; sostegno alla genitorialità.';
const base = 'Buongiorno dottoressa, vorrei fissare un primo colloquio. Quando avrebbe disponibilità? Grazie.';
const oggetto = 'Richiesta di un primo colloquio';
const scelte = (nome, elenco) =>
  elenco
    .map((o) => `<label><input type="radio" name="${nome}" value="${o.valore}" data-frase="${o.frase}"><span>${o.etichetta}</span></label>`)
    .join('');
const voci = navigazione.map((v) => `<li><a href="${V2}${v.href}">${v.etichetta}</a></li>`).join('');
const minimo = Math.min(...dati.tariffe.map((t) => Number(t.prezzo)));

const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Psicologa ad Acilia (Roma) e online | ${dati.nomeCompleto}</title>
<meta name="description" content="${descrizione}">
<!-- Proposta di stile: non va indicizzata -->
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#103b35">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="font/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="font/literata.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
<script src="sito.js" defer></script>
</head>
<body>
<a class="salta" href="#contenuto">Vai al contenuto</a>

<header class="testata">
  <div class="largo testata__riga">
    <a class="marchio" href="./" aria-label="${dati.nomeCompleto}, psicologa clinica: pagina iniziale">
      ${segno}
      <span><span class="marchio__nome" translate="no">${dati.nome}</span><span class="marchio__ruolo">${home.etichetta}</span></span>
    </a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav id="menu" class="menu" aria-label="Principale">
      <ul>${voci}</ul>
      <a class="btn btn--burro" href="${PRENOTA}">Prenota un colloquio</a>
    </nav>
  </div>
</header>

<main id="contenuto">
<section class="eroe" aria-labelledby="eroe-titolo">
  <div class="largo eroe__griglia">
    <h1 id="eroe-titolo">${home.titolo}</h1>
    <section class="guida" id="messaggio" aria-labelledby="guida-titolo" data-whatsapp="${dati.whatsappLink}" data-email="${dati.email}" data-oggetto="${oggetto}">
      <span class="guida__cerchio"></span>
      <div class="guida__quadro"><div class="guida__foto">${foto('ritratto', [480, 800, 1200], '(min-width: 46rem) 28rem, 14rem', 1200, 1200, 'Maria Grazia De Zan, psicologa, sorridente su uno sfondo chiaro', 'fetchpriority="high"')}</div></div>
      <div class="guida__testa">
        <h2 id="guida-titolo">${contatti.messaggioTitolo}</h2>
        <p>${contatti.messaggioIntro}</p>
      </div>
      <div class="guida__campi">
        <fieldset>
          <legend>Per chi è il colloquio?</legend>
          <div class="scelte">${scelte('per-chi', contatti.perChi)}</div>
          <div aria-live="polite"><p class="guida__minori" hidden>${notaMinori}</p></div>
        </fieldset>
        <fieldset>
          <legend>Dove preferisci?</legend>
          <div class="scelte scelte--dove">${scelte('dove', contatti.dove)}</div>
        </fieldset>
        <div class="foglio">
          <label for="testo">Il messaggio <span>puoi modificarlo</span></label>
          <textarea id="testo" rows="4" maxlength="800" aria-describedby="avviso">${base}</textarea>
          <button type="button" class="riscrivi" hidden>Riscrivi dalle scelte</button>
        </div>
        <p class="guida__avviso" id="avviso">${contatti.avviso}</p>
        <div class="azioni">
          <a class="btn btn--verde" data-invia="whatsapp" href="${dati.whatsappLink}?text=${encodeURIComponent(base)}" rel="noopener">${icone.wa}Invia su WhatsApp</a>
          <a class="btn btn--linea" data-invia="email" href="${mail}?subject=${encodeURIComponent(oggetto)}&amp;body=${encodeURIComponent(base)}">${icone.mail}Invia per email</a>
        </div>
      </div>
    </section>
    <div class="eroe__testo">
      <p class="eroe__intro">${home.intro}</p>
      <p class="eroe__nota">${home.biglietto}.</p>
      <a class="btn btn--linea" href="${dati.telefonoLink}">${icone.tel}${dati.telefono}</a>
    </div>
  </div>
  <ul class="largo garanzie">${home.garanzie.map((g) => `<li>${g.replace('n. ', 'n.&nbsp;')}</li>`).join('')}</ul>
</section>

<section class="empatia" aria-labelledby="empatia-titolo">
  <div class="largo empatia__griglia">
    <h2 id="empatia-titolo">${home.empatiaTitolo}</h2>
    <div>
      <p>${home.empatia}</p>
      <a class="vai" href="${V2}primo-colloquio/">Cosa succede al primo colloquio</a>
    </div>
  </div>
</section>

<section class="persone" aria-labelledby="persone-titolo">
  <div class="largo">
    <h2 id="persone-titolo">${home.destinatariTitolo}</h2>
    <ul class="persone__lista">${home.destinatari
      .map((d) => `
      <li>${figDestinatari[d.nome]}<div><h3>${d.nome}</h3><p>${d.testo}</p></div></li>`)
      .join('')}
    </ul>
    <div class="persone__genitori">
      <p>${home.genitori}</p>
      <p class="persone__nota">${notaMinori}</p>
    </div>
  </div>
</section>

<section class="aree" aria-labelledby="aree-titolo">
  <div class="largo aree__griglia">
    <div class="aree__lato">
      <h2 id="aree-titolo">${home.areeTitolo}</h2>
      <p>${home.areeIntro}</p>
      <a class="vai" href="${V2}aree-di-intervento/">Tutte le aree di intervento</a>
    </div>
    <ul class="aree__lista">${aree
      .map((a) => `
      <li><a href="${V2}aree-di-intervento/#${a.id}"><h3>${a.titolo}</h3><p>${a.breve}</p><span class="coppia" aria-hidden="true"></span></a></li>`)
      .join('')}
    </ul>
    <div class="aree__aiuto">
      <h3>${home.areeAiuto.titolo}</h3>
      <p>${home.areeAiuto.testo}</p>
      <div class="azioni">
        <a class="btn btn--verde" href="${dati.telefonoLink}">${icone.tel}Chiama</a>
        <a class="btn btn--linea" href="${dati.whatsappLink}" rel="noopener">${icone.wa}WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="chi" aria-labelledby="chi-titolo">
  <div class="largo chi__griglia">
    <div class="chi__foto">${foto('alla-scrivania-senza-termosifone', [400, 622], '(min-width: 64rem) 26rem, 80vw', 622, 640, 'Maria Grazia De Zan seduta alla scrivania, con gli occhiali rossi e una camicia di jeans', undefined, 'img/')}</div>
    <div class="chi__testo">
      <h2 id="chi-titolo">${home.chiTitolo}</h2>
      ${home.chi.map((p) => `<p>${p}</p>`).join('\n      ')}
      <ul class="credenziali">${home.credenziali.map((c) => `<li>${c.replace('n. ', 'n.&nbsp;').replace(/ (\d{4})$/, '&nbsp;$1')}</li>`).join('')}</ul>
      <a class="vai" href="${V2}chi-sono/">Il mio percorso</a>
    </div>
  </div>
</section>

<section class="passi" aria-labelledby="passi-titolo">
  <div class="largo">
    <div class="passi__testa">
      <h2 id="passi-titolo">${home.passiTitolo}</h2>
      <p>${home.passiIntro}</p>
    </div>
    <ol class="passi__lista">${home.passiNumerati
      .map((p, i) => `
      <li>${figPassi[i]}<h3><span>${i + 1}.</span> ${p.titolo}</h3><p>${p.testo}</p></li>`)
      .join('')}
    </ol>
    <div class="azioni">
      <a class="btn btn--verde" href="${PRENOTA}">Prenota un primo colloquio</a>
      <a class="vai" href="${V2}primo-colloquio/">Cosa aspettarsi dal primo colloquio</a>
    </div>
  </div>
</section>

<section class="studio" aria-labelledby="studio-titolo">
  <div class="largo studio__griglia">
    <div class="studio__foto">
      ${foto('studio-stanza', [600, 1030], '(min-width: 64rem) 34rem, 90vw', 1030, 900, 'La stanza dei colloqui vista dall’ingresso: il tavolo scuro, le sedie rosa e i quadri alla parete')}
      ${foto('studio-diplomi', [480, 900], '(min-width: 64rem) 16rem, 45vw', 900, 1600, 'La libreria e i titoli di studio alla parete dello studio')}
    </div>
    <div class="studio__testo">
      <h2 id="studio-titolo">${home.studioTitolo}</h2>
      <p>${home.studioTesto}</p>
      <dl>
        <div><dt>${s.via.replace(/ (\d+)$/, '&nbsp;$1')}</dt><dd>presso ${s.presso}, ${s.cap} ${s.citta} (${s.quartiere})</dd></div>
        <div><dt>Su appuntamento</dt><dd>il giorno e l’ora li fissiamo insieme</dd></div>
        <div><dt>Anche online</dt><dd>in videochiamata, con la stessa riservatezza</dd></div>
        <div><dt>Da ${minimo}&nbsp;€ a incontro</dt><dd>incontri di 60 minuti, <a href="${V2}primo-colloquio/#costi-titolo">vedi le tariffe</a></dd></div>
      </dl>
      <a class="btn btn--linea" href="${mappaLink.replace('&', '&amp;')}" rel="noopener">Apri in Google Maps</a>
    </div>
  </div>
</section>

<section class="faq" aria-labelledby="faq-titolo">
  <div class="largo faq__griglia">
    <div>
      <h2 id="faq-titolo">${home.faqTitolo}</h2>
      <p>${faq.lead}</p>
      <a class="vai" href="${V2}faq/">Tutte le domande</a>
    </div>
    <div>${home.faqScelte
      .map((i) => faq.domande[i])
      .map((d) => `
      <details><summary>${d.domanda}</summary><div>${d.risposta.map((r) => `<p>${segna(r)}</p>`).join('')}</div></details>`)
      .join('')}
    </div>
  </div>
</section>

<section class="chiusura" aria-labelledby="chiusura-titolo">
  <div class="largo chiusura__griglia">
    <div class="chiusura__testo">
      <h2 id="chiusura-titolo">${chiusura.titolo}</h2>
      <p>${chiusura.testo}</p>
      <div class="azioni">
        <a class="btn btn--verde" href="${PRENOTA}">Prenota un primo colloquio</a>
        <a class="btn btn--linea" href="${dati.telefonoLink}">${icone.tel}${dati.telefono}</a>
        <a class="btn btn--linea" href="${dati.whatsappLink}" rel="noopener">${icone.wa}WhatsApp</a>
      </div>
      <a class="chiusura__email" href="${mail}" translate="no">${dati.email.replace('@', '@<wbr>')}</a>
    </div>
    ${figChiusura}
  </div>
</section>
</main>

<footer class="piede">
  <div class="largo">
    <div class="piede__griglia">
      <div>
        <p class="piede__nome">${dati.nomeCompleto}</p>
        <p>${home.avviso}.</p>
      </div>
      <nav aria-label="Pagine del sito"><ul>${voci}</ul></nav>
      <address>presso ${s.presso}<br>${s.via.replace(/ (\d+)$/, '&nbsp;$1')}<br>${s.cap} ${s.citta} (${s.quartiere})</address>
      <ul>
        <li><a href="${dati.telefonoLink}">${dati.telefono}</a></li>
        <li><a href="${dati.whatsappLink}" rel="noopener">WhatsApp</a></li>
        <li><a href="${mail}">${dati.email}</a></li>
        <li><a href="${dati.facebook}" rel="noopener">Facebook</a></li>
      </ul>
    </div>
    <div class="piede__legale">
      <p>${dati.nomeCompleto}, ${dati.titolo}. Iscritta all’${dati.albo.ordine} n.&nbsp;${dati.albo.numero}. P.IVA ${segna(dati.partitaIva)}</p>
      <p><a href="${V2}privacy-policy/">Privacy Policy</a> <a href="${V2}cookie-policy/">Cookie Policy</a></p>
    </div>
  </div>
</footer>

<nav class="barra" aria-label="Contatti rapidi">
  <a href="${dati.telefonoLink}">${icone.tel}Chiama</a>
  <a href="${dati.whatsappLink}" rel="noopener">${icone.wa}WhatsApp</a>
  <a href="${mail}">${icone.mail}Email</a>
  <a class="btn btn--burro" href="${PRENOTA}">Prenota</a>
</nav>
</body>
</html>
`;
writeFileSync(new URL('index.html', import.meta.url), html);
console.log('index.html scritto');
