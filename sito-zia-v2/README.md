# Sito v2 — Dott.ssa Maria Grazia De Zan, Psicologa

Versione parallela e più curata del sito. Il sito attuale (Astro, cartella `src/`) non è stato toccato.
Questa versione è statica: HTML, CSS e JavaScript semplice, senza framework e senza build per vederla.

## Avviarla in locale

Dalla radice del progetto (la cartella che contiene `sito-zia-v2/`):

```bash
npx serve sito-zia-v2
```

Poi apri l'indirizzo che compare (di solito http://localhost:3000).

In alternativa, senza Node, dentro la cartella:

```bash
cd sito-zia-v2
python -m http.server 4400
```

e apri http://localhost:4400. Con `python -m http.server` la pagina 404 personalizzata non compare
(il server mostra la sua); con `npx serve` sì.

## Come è fatta

| Cosa | Dove |
|---|---|
| Testi di tutte le pagine | `_strumenti/contenuti.mjs` |
| Generatore delle pagine HTML | `_strumenti/genera.mjs` |
| Pagine pronte (non modificarle a mano) | `index.html`, `chi-sono/`, `aree-di-intervento/`, `primo-colloquio/`, `faq/`, `contatti/`, `privacy-policy/`, `cookie-policy/`, `404.html` |
| Stile (colori, caratteri, spazi in `:root`) | `assets/css/stile.css` |
| Comportamenti (menu, entrate morbide, messaggio guidato) | `assets/js/sito.js` |
| Foto (AVIF, WebP, JPG in più misure) | `assets/img/` |
| Caratteri Fraunces e Source Sans 3, ospitati nel sito | `assets/font/` |
| Sistema di design | `DESIGN.md` |
| Critica di design salvata (impeccable) | `.impeccable/critique/` |

Per cambiare un testo: modifica `_strumenti/contenuti.mjs`, poi dalla cartella `sito-zia-v2` esegui

```bash
node _strumenti/genera.mjs
```

che riscrive tutte le pagine, insieme a `sitemap.xml` e `robots.txt`.

## Cosa è cambiato rispetto al sito attuale

1. **Home costruita come quella di uno studio professionale.** Barra in alto con "Ricevo su
   appuntamento" e il telefono; apertura con titolo, una sola azione principale, tre credenziali
   (Albo, esperienza, studio o online) e il ritratto con un biglietto da visita. Seguono: una frase per
   chi esita, quattro schede "A chi mi rivolgo", le aree di intervento in schede cliccabili, la
   presentazione con le credenziali, i tre passi numerati, lo studio con indirizzo, orari e tariffa
   minima, quattro domande frequenti e la chiusura con i contatti.
2. **Tipografia più editoriale.** Stessi font (Fraunces e Source Sans 3) e stessa palette, ma solo cinque
   misure, titoli più grandi e leggeri, interlinea più ariosa. Le sezioni si separano con passi di tono
   (carta, sabbia, blu jeans) invece che con filetti.
3. **Contatto a un tocco ovunque.** Su telefono e tablet c'è una barra fissa con Chiama, WhatsApp, Email
   e Prenota (prima mancava l'email). Su desktop c'è "Prenota un colloquio" nell'intestazione. Ogni pagina
   chiude con un campo blu che mostra l'email in grande e il telefono.
4. **"Prepara il messaggio" al posto del modulo.** Un sito statico non può spedire email, quindi niente
   modulo che finge di inviare: scegli per chi è il colloquio e dove, e il messaggio si scrive da solo.
   Poi lo mandi tu su WhatsApp o per email. Nessun dato passa dal sito.
5. **Testi riscritti.** Prima persona, "tu", frasi più corte. I fatti restano quelli del sito attuale e di
   `contenuti.md`. Ho aggiunto solo due fatti già verificati: laurea alla Sapienza (2004) e Albo dal 2007.
   "Come lavoro" in home è una breve lettera firmata.
6. **Foto vere in ogni pagina interna** (arco con contorno salvia nelle aperture). Accessibilità AA
   verificata: contrasti, focus visibile, testi alternativi, `prefers-reduced-motion`. SEO base: title,
   description, Open Graph e dati strutturati schema.org su ogni pagina.

## Da completare

Compaiono in giallo sul sito, tra parentesi quadre.

- `[DA COMPLETARE: P.IVA]`: piè di pagina di tutte le pagine e Privacy Policy.
- `[DA COMPLETARE: costo del primo colloquio]`: pagina Il primo colloquio e FAQ.
- `[DA COMPLETARE: rilascio della fattura e detraibilità come spesa sanitaria]`: FAQ.
- `[DA COMPLETARE: come disdire o spostare un appuntamento e con quanto preavviso]`: FAQ.
- `[DA COMPLETARE: servizio che ospiterà il sito]`: Privacy e Cookie Policy.
- `[DA COMPLETARE: tempo massimo di conservazione dei messaggi]`: Privacy Policy.
- `[DA VERIFICARE: garanzie di trasferimento indicate dai singoli fornitori]`: Privacy Policy.
- `[DA VERIFICARE: informativa e consenso per i pazienti]`: Privacy Policy.

Non visibili sul sito, ma da sistemare prima della pubblicazione:

- **Dominio definitivo**: `dominio` in `_strumenti/contenuti.mjs` (ora `https://www.mariagraziadezan.it`,
  come nel sito attuale, dove era già segnato da completare). Serve a canonical, Open Graph e sitemap.
- **Indicizzazione**: tutte le pagine hanno `noindex, nofollow` e `robots.txt` blocca tutto, perché questa è
  una versione parallela. Al passaggio definitivo: togliere il `noindex` in `genera.mjs` e mettere
  `Allow: /` in `robots.txt`.
- **Coordinate dello studio** per i dati strutturati (erano già da completare nel sito attuale).

## Decisioni prese

Prese in autonomia durante il lavoro, scegliendo l'opzione più ragionevole.

- **Generatore invece di HTML scritto a mano.** Intestazione, piè di pagina e barra contatti sono identici
  su 9 pagine: un piccolo script Node (`_strumenti/genera.mjs`, senza dipendenze) li scrive una volta sola.
  Le pagine generate sono HTML normale; per vedere il sito non serve eseguirlo.
- **Riferimenti di stile**: Oura (serif leggero e grandi silenzi), Claude (ritmo editoriale, superfici per
  tono), Airbnb (pulsanti a pillola, contatti chiari). Usati solo per scala, spazi e ritmo; nessun font,
  colore o nome loro nel sito.
- **Home rifatta sui siti di altri professionisti (seconda versione).** La prima home ("split stage"
  della taste-skill, con metà schermo fissa su una foto) non funzionava: ritratto ingrandito e tagliato,
  titolo ridotto al solo nome, niente da scorrere con lo sguardo. La nuova segue gli schemi ricorrenti di
  siti di terapeuti ben curati: [Abby Wilson Therapy](https://www.abbywilsontherapy.com/),
  [Courtney Witt Counseling](https://www.cwittcounseling.com/) e
  [Therapy with Gayane](https://www.therapywithgayane.com/), scelti dalle raccolte di
  [Azuro Digital](https://azurodigital.com/therapist-website-examples/) e
  [SimplePractice](https://www.simplepractice.com/blog/top-therapist-websites/). Gli schemi ripresi
  sono la barra d'avviso, la foto professionale con blocco di colore, le credenziali sotto il pulsante,
  la sezione empatica, i servizi in schede su fascia colorata, il "chi sono" con credenziali, i passi
  numerati e le informazioni pratiche. Non ho ripreso "Featured in", recensioni o testimonianze:
  per una psicologa non sono appropriate.
- **Regole della taste-skill non seguite, di proposito** (nella home seguo gli schemi dei siti medici,
  che la skill vieta: riga con luogo e servizio sopra il titolo, titolo su tre righe, schede con icona,
  biglietto con ombra, filetto sopra le credenziali). Inoltre:
  - la palette crema e terracotta (vietata dalla skill) resta, perché è l'identità del sito attuale;
  - il tratto a matita resta, sotto l'`h1`, perché è il segno riconoscibile di lei;
  - il minimo di 4 foto per pagina non è rispettato su FAQ e pagine legali, per non riempirle di foto
    ripetute e tenere la densità bassa;
  - nessun video, perché non esiste una ripresa vera dello studio;
  - la barra contatti fissa su telefono passa per un attimo sopra i titoli durante lo scorrimento: è il
    prezzo del contatto a un tocco.
- **Menu in linea solo da 1280px**: a 1024px le cinque voci più il pulsante sbordavano. Sotto i 1280px c'è
  il pulsante Menu e la barra contatti in basso.
- **Il ritratto principale** è la foto su sfondo chiaro (la più nitida, la stessa dell'anteprima social),
  ora in un riquadro 4:5 alla sua risoluzione, non più ingrandita. La foto alla scrivania è in home
  ("Piacere, sono Maria Grazia"), Chi sono, Il primo colloquio e FAQ.
  **Da controllare**: le foto vengono tutte dal sito attuale, ma la foto alla scrivania (occhiali rossi)
  è molto diversa dalle altre due: conferma che sia lei e che le vada bene vederla usata così.
- **Area riservata per modificare i testi**: non c'è nella v2, perché dipende da Astro e da GitHub.
  Per ora i testi si cambiano in `contenuti.mjs`.
- **Privacy e Cookie Policy** riprese dal sito attuale e aggiornate: tolti il modulo, Cloudflare e
  Turnstile, che la v2 non usa; aggiunto il paragrafo sul messaggio preparato nella pagina Contatti.
- **Piè di pagina legale** con i separatori "·" al posto delle lineette: il testo è quello richiesto da
  `CLAUDE.md`.
- **Firma della lettera "Come lavoro"**: "Psicologa clinica", come nel sito attuale.
- **Critica impeccable in modalità ridotta**: la skill chiede due assistenti paralleli, che non erano stati
  richiesti; le due valutazioni sono state fatte una dopo l'altra (punteggio 31/36). Il rilevatore
  automatico segnala Fraunces e la palette crema come "molto usati": restano, per il motivo sopra.
- **Test**: Playwright per Python non è installato, come previsto. Screenshot a 390, 768 e 1440px di ogni
  pagina fatti con l'ispettore della taste-skill (Chrome vero), salvati in `.taste-skill/inspect-*/`
  (esclusi da git). Console e scroll orizzontale controllati nel browser integrato: nessun errore, nessuno
  scroll orizzontale, nessuna immagine o carattere mancante.
