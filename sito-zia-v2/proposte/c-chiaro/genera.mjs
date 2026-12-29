// Proposta C, "Chiaro". Scrive index.html con gli stessi testi del sito v2.
// Dopo una modifica ai testi: node proposte/c-chiaro/genera.mjs (dalla cartella sito-zia-v2)
import { writeFileSync } from 'node:fs';
import { dati as d, home as h, aree, faq, contatti as c, chiusura, navigazione, notaMinori, mappaLink } from '../../_strumenti/contenuti.mjs';

const su = '../../';
const img = `${su}assets/img/`;
const s = d.studio;
const messaggioBase = 'Buongiorno dottoressa, vorrei fissare un primo colloquio. Quando avrebbe disponibilità? Grazie.';
const wa = `${d.whatsappLink}?text=${encodeURIComponent(messaggioBase)}`;
const mail = `mailto:${d.email}?subject=${encodeURIComponent('Richiesta di un primo colloquio')}&amp;body=${encodeURIComponent(messaggioBase)}`;
const mappa = mappaLink.replace(/&/g, '&amp;');
const segna = (t) => t.replace(/\[DA [^\]]+\]/g, (m) => `<mark>${m}</mark>`);

const foto = (nome, misure, w, alto, sizes, alt, extra = 'loading="lazy"') => {
  const set = (e) => misure.map((m) => `${img}${nome}-${m}.${e} ${m}w`).join(', ');
  return `<picture>
      <source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">
      <source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">
      <img src="${img}${nome}-${misure.at(-1)}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${w}" height="${alto}" alt="${alt}" ${extra} decoding="async">
    </picture>`;
};

const ico = (p) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${p}</svg>`;
const tel = ico('<path d="M6.6 3.5h2.6l1.4 4-2 1.4a12 12 0 0 0 6.5 6.5l1.4-2 4 1.4v2.6a1.6 1.6 0 0 1-1.7 1.6A16.5 16.5 0 0 1 5 5.2a1.6 1.6 0 0 1 1.6-1.7Z"/>');
const chat = ico('<path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6Z"/>');
const busta = ico('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/>');
const penna = ico('<path d="M4 20l1-4L16 5l3 3L8 19Z"/><path d="M13.5 7.5l3 3"/>');

const scelte = (nome, lista) =>
  lista.map((o) => `<label class="scelta"><input type="radio" name="${nome}" value="${o.valore}" data-frase="${o.frase}"><span>${o.etichetta}</span></label>`).join('\n          ');

// Ogni destinatario apre il messaggio già compilato con la scelta giusta
const perChi = { Adolescenti: 'figlio', Adulti: 'me', Coppie: 'coppia', Famiglie: 'famiglia' };
const etichettaDi = (v) => c.perChi.find((o) => o.valore === v).etichetta;

const voci = navigazione.map((n) => `<li><a href="${su}${n.href}">${n.etichetta}</a></li>`).join('');

const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Psicologa ad Acilia (Roma) e online | Dott.ssa Maria Grazia De Zan</title>
<meta name="description" content="Psicologa clinica sistemico-relazionale ad Acilia (Roma) e online. Colloqui per adolescenti, adulti, coppie e famiglie; sostegno alla genitorialità.">
<!-- Proposta di stile: non indicizzata -->
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="font/atkinson-next.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
<script>document.documentElement.classList.add('js')</script>
<script src="chiaro.js" defer></script>
</head>
<body>
<a class="salta" href="#contenuto">Vai al contenuto</a>

<header class="testata">
  <a class="marchio" href="./" aria-label="${d.nomeCompleto}, psicologa: pagina iniziale"><strong translate="no">${d.nome}</strong><span>Psicologa clinica</span></a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" class="menu" aria-label="Principale"><ul>${voci}</ul></nav>
  <a class="testata__tel" href="${d.telefonoLink}">${tel}<span>${d.telefono}</span></a>
  <a class="btn btn--notte testata__cta" href="#messaggio">Prenota un colloquio</a>
</header>

<main id="contenuto">
<section class="eroe" aria-labelledby="eroe-titolo">
  <h1 id="eroe-titolo">${h.titolo}</h1>

  <div class="chi-e">
    <p class="chi-e__nome"><strong translate="no">${d.nomeCompleto}</strong> ${h.etichetta}</p>
    <div class="chi-e__foto">${foto('ritratto', [480, 800, 1200], 1200, 1200, '(min-width: 75rem) 30rem, (min-width: 40rem) 20rem, 12rem', 'Maria Grazia De Zan, psicologa, sorridente su uno sfondo chiaro', 'fetchpriority="high"')}</div>
  </div>

  <section class="messaggio" id="messaggio" aria-labelledby="messaggio-titolo" data-whatsapp="${d.whatsappLink}" data-email="${d.email}">
    <div class="messaggio__dentro">
      <h2 id="messaggio-titolo">${c.messaggioTitolo}</h2>
      <p class="messaggio__intro">${c.messaggioIntro}</p>
      <fieldset>
        <legend>Per chi è il colloquio?</legend>
        <div class="scelte scelte--chi">
          ${scelte('per-chi', c.perChi)}
        </div>
      </fieldset>
      <div aria-live="polite"><p class="messaggio__minori" hidden>${notaMinori}</p></div>
      <fieldset>
        <legend>Dove preferisci?</legend>
        <div class="scelte scelte--dove">
          ${scelte('dove', c.dove)}
        </div>
      </fieldset>
      <div class="foglio">
        <label for="testo">Il messaggio <span>puoi modificarlo</span></label>
        <textarea id="testo" rows="4" maxlength="800" aria-describedby="avviso">${messaggioBase}</textarea>
        <button type="button" class="riscrivi" hidden>Riscrivi dalle scelte</button>
      </div>
      <p class="messaggio__avviso" id="avviso">${c.avviso}</p>
      <div class="azioni">
        <a class="btn" data-invia="whatsapp" href="${wa}" rel="noopener">${chat}Invia su WhatsApp</a>
        <a class="btn btn--linea" data-invia="email" href="${mail}">${busta}Invia per email</a>
      </div>
    </div>
  </section>

  <div class="presenta">
    <p class="presenta__intro">${h.intro}</p>
    <ul class="presenta__fatti">${h.garanzie.map((g) => `<li>${g.replace('n. ', 'n.&nbsp;')}</li>`).join('')}</ul>
  </div>
</section>

<section class="empatia" aria-labelledby="empatia-titolo">
  <div class="largo empatia__riga">
    <h2 id="empatia-titolo">${h.empatiaTitolo}</h2>
    <div>
      <p>${h.empatia}</p>
      <a class="link" href="${su}primo-colloquio/">Cosa succede al primo colloquio</a>
    </div>
  </div>
</section>

<section class="largo sezione" aria-labelledby="persone-titolo">
  <h2 id="persone-titolo">${h.destinatariTitolo}</h2>
  <ul class="persone">
    ${h.destinatari
      .map((p) => `<li>
      <h3>${p.nome}</h3>
      <p>${p.testo}</p>
      <a class="persone__scrivi" href="#messaggio" data-per-chi="${perChi[p.nome]}">${penna}<span>Prenota ${etichettaDi(perChi[p.nome]).toLowerCase()}</span></a>
    </li>`)
      .join('\n    ')}
  </ul>
  <p class="persone__nota">${h.genitori}</p>
</section>

<section class="aree" aria-labelledby="aree-titolo">
  <div class="largo aree__griglia">
    <div class="aree__testa">
      <h2 id="aree-titolo">${h.areeTitolo}</h2>
      <p>${h.areeIntro}</p>
      <a class="link" href="${su}aree-di-intervento/">Tutte le aree di intervento</a>
    </div>
    <ul class="aree__lista">
      ${aree.map((a) => `<li><a href="${su}aree-di-intervento/#${a.id}"><h3>${a.titolo}</h3><p>${a.breve}</p></a></li>`).join('\n      ')}
    </ul>
    <div class="aree__aiuto">
      <h3>${h.areeAiuto.titolo}</h3>
      <p>${h.areeAiuto.testo}</p>
      <div class="azioni"><a class="btn" href="${d.telefonoLink}">${tel}Chiama</a><a class="btn btn--linea" href="#messaggio">Scrivimi</a></div>
    </div>
  </div>
</section>

<section class="largo sezione io" aria-labelledby="io-titolo">
  <div class="io__foto">${foto('alla-scrivania', [400, 622], 622, 640, '(min-width: 64rem) 31rem, 92vw', 'Maria Grazia De Zan seduta alla scrivania del suo studio')}</div>
  <div class="io__testo">
    <h2 id="io-titolo">${h.chiTitolo}</h2>
    ${h.chi.map((p) => `<p>${p}</p>`).join('\n    ')}
    <ul class="io__titoli">${h.credenziali.map((x) => `<li>${x}</li>`).join('')}</ul>
    <a class="link" href="${su}chi-sono/">Il mio percorso e la mia formazione</a>
  </div>
</section>

<section class="passi" aria-labelledby="passi-titolo">
  <div class="largo">
    <div class="passi__testa"><h2 id="passi-titolo">${h.passiTitolo}</h2><p>${h.passiIntro}</p></div>
    <ol class="passi__lista">
      ${h.passiNumerati.map((p, i) => `<li><span class="passi__n" aria-hidden="true">${i + 1}</span><h3>${p.titolo}</h3><p>${p.testo}</p></li>`).join('\n      ')}
    </ol>
    <div class="azioni"><a class="btn" href="#messaggio">Prenota un primo colloquio</a><a class="link" href="${su}primo-colloquio/">Cosa aspettarsi dal primo colloquio</a></div>
  </div>
</section>

<section class="largo sezione studio" aria-labelledby="studio-titolo">
  <div class="studio__testo">
    <h2 id="studio-titolo">${h.studioTitolo}</h2>
    <p>${h.studioTesto}</p>
    <dl>
      <div><dt>Indirizzo</dt><dd>${s.via}, ${s.cap} ${s.citta} (${s.quartiere})<br><a href="${mappa}" rel="noopener">Apri in Google Maps</a></dd></div>
      <div><dt>Orari</dt><dd>Su appuntamento: il giorno e l’ora li fissiamo insieme</dd></div>
      <div><dt>Costo</dt><dd>Da ${d.tariffe[0].prezzo}&nbsp;€ a incontro, 60 minuti<br><a href="${su}primo-colloquio/#costi-titolo">Vedi le tariffe</a></dd></div>
    </dl>
  </div>
  <div class="studio__foto">
    ${foto('studio-stanza', [600, 1030], 1030, 900, '(min-width: 64rem) 30rem, 92vw', 'La stanza dei colloqui vista dall’ingresso: il tavolo scuro, le sedie rosa e i quadri alla parete')}
    ${foto('studio-diplomi', [480, 900], 900, 1600, '(min-width: 64rem) 16rem, 45vw', 'La libreria e i titoli di studio alla parete dello studio')}
  </div>
</section>

<section class="largo faq" aria-labelledby="faq-titolo">
  <div>
    <h2 id="faq-titolo">${h.faqTitolo}</h2>
    <p>${faq.lead}</p>
    <a class="link" href="${su}faq/">Tutte le domande</a>
  </div>
  <div class="faq__lista">
    ${h.faqScelte.map((i) => faq.domande[i]).map((q) => `<details><summary>${q.domanda}</summary>${q.risposta.map((r) => `<p>${segna(r)}</p>`).join('')}</details>`).join('\n    ')}
  </div>
</section>

<section class="fine" aria-labelledby="fine-titolo">
  <div class="largo">
    <h2 id="fine-titolo">${chiusura.titolo}</h2>
    <p>${chiusura.testo}</p>
    <ul class="fine__contatti">
      <li><a href="${d.telefonoLink}">${tel}<span>${d.telefono}</span></a></li>
      <li><a href="${d.whatsappLink}" rel="noopener">${chat}<span>WhatsApp</span></a></li>
      <li><a href="mailto:${d.email}" translate="no">${busta}<span>dottoressa.dezan<wbr>@gmail.com</span></a></li>
    </ul>
    <a class="btn btn--notte" href="#messaggio">Prenota un primo colloquio</a>
    <p class="fine__nota">${notaMinori}</p>
  </div>
</section>
</main>

<footer class="piede">
  <div class="largo piede__griglia">
    <div><p class="piede__nome" translate="no">${d.nomeCompleto}</p><p>${d.titolo}<br>${d.orari}, in studio ad Acilia e online</p></div>
    <nav aria-label="Pagine del sito"><ul>${voci}</ul></nav>
    <address>presso ${s.presso}<br>${s.via}<br>${s.cap} ${s.citta} (${s.quartiere})<br><a href="${mappa}" rel="noopener">Apri in Google Maps</a></address>
    <ul>
      <li><a href="${d.telefonoLink}">${d.telefono}</a></li>
      <li><a href="${d.whatsappLink}" rel="noopener">WhatsApp</a></li>
      <li><a href="mailto:${d.email}">${d.email}</a></li>
      <li><a href="${d.facebook}" rel="noopener">Facebook</a></li>
    </ul>
    <div class="piede__legale">
      <p>${d.nomeCompleto}, ${d.titolo}. Iscritta all’${d.albo.ordine} n. ${d.albo.numero}. P.IVA ${segna(d.partitaIva)}</p>
      <p><a href="${su}privacy-policy/">Privacy Policy</a> <a href="${su}cookie-policy/">Cookie Policy</a></p>
    </div>
  </div>
</footer>

<nav class="barra" aria-label="Contatti rapidi">
  <a href="${d.telefonoLink}">${tel}Chiama</a>
  <a href="${d.whatsappLink}" rel="noopener">${chat}WhatsApp</a>
  <a href="mailto:${d.email}">${busta}Email</a>
  <a class="barra__prenota" href="#messaggio">${penna}Prenota</a>
</nav>
</body>
</html>
`;

writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('Scritto proposte/c-chiaro/index.html');
