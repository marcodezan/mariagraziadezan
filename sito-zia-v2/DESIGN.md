# Design System — Dott.ssa Maria Grazia De Zan, Psicologa (v2)

> Fonte dell'identità: il sito attuale (`src/styles/global.css`, componenti Astro, versione online
> https://marcodezan.github.io/mariagraziadezan/ vista a 390px e 1440px).
> Fonte del livello di cura: tre riferimenti della libreria design-md, usati solo per tipografia,
> spaziature e ritmo. Niente nomi, loghi o font proprietari dei riferimenti.
>
> | Riferimento | Cosa se ne prende |
> |---|---|
> | Oura (benessere, carta calda) | serif leggero a grandi dimensioni, "serif per il sentimento, sans per i fatti", lunghi silenzi tra le sezioni, foto che portano l'emozione |
> | Claude (tela crema editoriale) | ritmo da rivista, tracking negativo sui titoli, separazione delle superfici per passo di tono e non per bordi |
> | Airbnb (calore umano) | pulsanti a pillola grandi e amichevoli, contatti chiari e raggiungibili col pollice |
>
> Composizione della home: schemi ricorrenti nei siti di terapeuti privati ben curati (Abby Wilson
> Therapy, Courtney Witt Counseling, Therapy with Gayane): foto professionale con blocco di colore,
> credenziali vicino al pulsante, servizi in schede, passi numerati, informazioni pratiche. La prima
> versione ("split stage" della taste-skill) è stata scartata.

## 1. Visual Theme & Atmosphere

- Carta calda, luce naturale, inchiostro blu jeans. Calmo, editoriale, mai clinico né aziendale.
- Densità bassa: una cosa dominante per schermata, molto spazio tra le sezioni, testo in colonna di lettura.
- Il segno riconoscibile è il **tratto a matita** in terracotta (sottolineatura disegnata a mano), eredità del
  sito attuale e della sua formazione artistica. Compare una sola volta per pagina, sotto l'`h1`.
- Il ritratto è ritagliato **ad arco**, con un secondo contorno salvia "fuori registro" come un disegno ripassato.
- Le foto sono solo quelle vere: lei e il suo studio ad Acilia. Nessuna foto stock, nessuna icona clinica.
- Tema solo chiaro.

## 2. Color Palette & Roles

Palette identica al sito attuale; aggiunte solo due tinte di servizio (marcate *nuovo*).

- **Carta** (`#FBF8F3`): fondo di tutte le pagine.
- **Carta 2** (`#F3ECE1`): primo passo di tono (footer, barra contatti mobile, riquadri di nota).
- **Sabbia** (`#EADFCF`): secondo passo di tono, per sezioni-campo intere (aree in home, "Il mio approccio", "Come iniziare" nel primo colloquio, il messaggio guidato).
- **Inchiostro** (`#2C4A6E`, blu jeans): titoli e testo corrente. 8.57:1 su Carta, 6.9:1 su Sabbia.
- **Inchiostro tenue** (`#4A5F7E`): solo note secondarie e didascalie. 6.14:1 su Carta, 4.94:1 su Sabbia.
- **Terracotta** (`#B8704F`): solo decorativo (il tratto). Mai per testo (3.62:1).
- **Terracotta scuro** (`#9A5638`): pulsante principale (testo bianco 5.6:1), link su Carta e Carta 2 (5.27 / 4.76:1).
- **Terracotta profondo** (`#7E4429`): hover del pulsante; link su Sabbia (5.81:1).
- **Terracotta chiara** (`#E9B99F`, *nuovo*): link e accenti sul campo Inchiostro (5.15:1).
- **Salvia** (`#7F927A`): solo decorativo (contorno dell'arco).
- **Salvia scuro** (`#55684F`): non usato per testo nella v2; resta disponibile (5.7:1 su Carta).
- **Segnaposto** (`#FFF0A8` fondo, `#4A3B00` testo): dati mancanti `[DA COMPLETARE: …]`, sempre ben visibili.
- **Focus**: anello 3px Terracotta scuro (su Inchiostro: Terracotta chiara), offset 3px.

Proporzioni: Carta ~75%, Sabbia/Carta 2 ~15%, campo Inchiostro (contatti) ~10%, Terracotta solo su
azioni e tratto.

## 3. Typography Rules

### Font Family
- Titoli: **Fraunces** (variabile 300–700, corsivo incluso), ospitato nel sito (`assets/font/`), `font-variation-settings: 'SOFT' 100, 'WONK' 0`.
- Testo: **Source Sans 3** (variabile 400–600, corsivo incluso), ospitato nel sito.
- Monospace: nessuno.
- Fallback: `Georgia, serif` / `system-ui, sans-serif`. `font-display: swap`.

### Hierarchy (cinque misure, non di più)

| Ruolo | Font | Size | Weight | Line Height | Letter Spacing | Note |
|---|---|---|---|---|---|---|
| Display (`h1`) | Fraunces | `clamp(2.25rem, 1.5rem + 3.4vw, 4.25rem)` (36→68px) | 320 | 1.02 | -0.025em | max 2 righe a ogni larghezza, `text-wrap: balance` |
| Sezione (`h2`) | Fraunces | `clamp(1.875rem, 1.35rem + 2vw, 3rem)` (30→48px) | 360 | 1.08 | -0.015em | max 2 righe |
| Voce / lead | Fraunces | `clamp(1.25rem, 1.12rem + 0.55vw, 1.5rem)` (20→24px) | 380 | 1.3 | -0.005em | `h3`, frase sotto l'`h1`, voci di elenco grandi |
| Testo | Source Sans 3 | `1.125rem` (18px) | 400 | 1.6 | 0 | misura 34–38em, inchiostro pieno |
| Piccolo | Source Sans 3 | `0.9375rem` (15px) | 400 / 600 | 1.5 | 0 | note, footer, etichette; mai sotto 15px |

- Pulsanti: Source Sans 3, 18px (misura Testo), 600, line-height 1.2; nella testata e nella barra mobile 15px (misura Piccolo).
- L'email della chiusura usa la misura Display.
- Firma della lettera: Fraunces corsivo, misura "Voce".
- Corsivo solo per la firma. Niente parola-accento colorata o in corsivo nei titoli.
- Allineamento a sinistra ovunque, firma compresa.

## 4. Component Stylings

### Buttons
- **Primario**: fondo Terracotta scuro, testo `#FFFFFF`, pillola (`border-radius: 999px`), `min-height: 3.25rem`,
  padding `0.85rem 1.6rem`. Hover/active: Terracotta profondo + `translateY(-1px)`; active `translateY(0)`.
- **Secondario**: trasparente, testo Inchiostro, bordo `1.5px solid` Inchiostro, stessa forma. Hover: fondo Inchiostro, testo Carta.
- Su campo Inchiostro: primario con fondo Carta e testo Inchiostro; secondario con bordo e testo Carta.
- Una sola forma di pulsante (pillola) su tutto il sito.

### Cards & Containers
- In home le schede (raggio 1.25rem, padding 1.75rem) sono bianche su Carta o Carta su Sabbia; nelle
  pagine interne le superfici si distinguono per **passo di tono** (Carta → Carta 2 → Sabbia).
- **Foglio**: un riquadro Carta su campo Sabbia, angoli `1rem`, padding `clamp(1.5rem, 4vw, 4rem)`. Usato per l'elenco delle aree e per i passi.
- **Nota**: fondo Carta 2, padding `1rem 1.25rem`, angoli `1rem`, testo Piccolo (es. consenso per i minorenni).

### Inputs & Forms
- Il "messaggio guidato" (contatti): scelte a pillola (`input type=radio` nascosti con etichetta-pillola),
  `min-height: 2.75rem`, bordo `1.5px solid #D9CDBB`, selezionata = fondo Inchiostro, testo Carta.
- Campo di testo: fondo `#FFFFFF`, bordo `1.5px solid #D9CDBB`, angoli `0.75rem`, `min-height: 3rem`, testo 17px.
  Focus: bordo Inchiostro + anello di focus. (I campi di modulo possono avere bordi.)

### Navigation
- Barra semplice, senza bordo inferiore: a sinistra il marchio (nome in Fraunces, misura Voce + "Psicologa ad Acilia e online" in Piccolo),
  a destra 4–5 link in Source Sans 17px, il telefono e il pulsante "Prenota un colloquio".
- Voce attiva: colore Terracotta scuro + `aria-current="page"`.
- Sotto 80rem: pulsante "Menu" a pillola (bordo Inchiostro) che apre un pannello a tutta larghezza con le voci in Fraunces 24px.
- **Barra contatti mobile** (fissa in basso, sotto 80rem): Chiama · WhatsApp · Email · Prenota, fondo Carta 2, ombra morbida verso l'alto
  (`0 -6px 24px rgb(44 74 110 / 0.08)`), perché galleggia davvero. Pulsanti `min-height: 3rem`.

### Badges / Tags
- Nessun badge, nessuna etichetta sopra i titoli.

### Links / Interactive States
- Link nel testo: Terracotta scuro, sottolineatura 1px, offset 0.18em; hover Terracotta profondo, sottolineatura 2px.
- Su Sabbia: Terracotta profondo. Su Inchiostro: Terracotta chiara.
- Link-voce (elenco aree, menu del footer): senza sottolineatura, hover sposta l'etichetta di 6px a destra (solo `transform`).
- Focus sempre visibile (`:focus-visible`), mai rimosso.

## 5. Layout Principles

### Page Composition
- Pagine: Home, Chi sono, Aree di intervento, Il primo colloquio, Domande frequenti, Contatti, Privacy, Cookie, 404.
- **Home (seconda versione, sugli schemi dei siti di terapeuti)**: barra d'avviso inchiostro →
  apertura a due colonne (riga luogo/servizio con pallino salvia, `h1` di 3 righe al massimo a
  `clamp(2.25rem, 1.45rem + 2.9vw, 3.6rem)`, intro 18–21px, pulsante "Prenota" + link telefono,
  tre credenziali con spunta; a destra ritratto 4:5 con raggio 1.5rem, blocco sabbia dietro, contorno
  salvia sfalsato e biglietto bianco sovrapposto) → frase empatica centrata su Carta 2 → quattro
  schede bianche "A chi mi rivolgo" con figure stilizzate → aree in schede Carta su campo Sabbia, più
  una scheda Inchiostro "Non sai da dove cominciare?" → presentazione con foto e credenziali → tre
  passi numerati (cerchio Terracotta scuro) su Carta 2 → lo studio con icone informative e collage di
  tre foto → quattro domande frequenti su Carta 2 → chiusura Inchiostro.
- Pagine interne: apertura (h1 + tratto + lead, eventualmente ritratto ad arco a destra) → sezioni alternate in composizione
  (colonna + titolo appiccicoso, foglio su campo, foto + testo) → chiusura "Prenota" condivisa.

### Spacing System
- Base 8px: `4 8 12 16 24 32 48 64 96 128 160`.
- Margine esterno della pagina: `clamp(1.25rem, 4vw, 2.5rem)`, uguale a destra e sinistra.
- Spazio tra le sezioni: `clamp(5rem, 2.5rem + 8vw, 10rem)` (80px telefono → 160px desktop).
- Dentro una sezione: titolo → testo `1.5rem`; tra paragrafi `1em`; tra blocchi `3rem`.

### Grid & Container
- Contenitore max `76rem` (1216px). Colonna di lettura max `36em`.
- Due colonne su ≥64rem: titolo appiccicoso a sinistra (`0.75fr`), contenuto a destra (`1.25fr`), gap `clamp(3rem, 6vw, 6rem)`.

### Section Rhythm
- Carta → Carta → Sabbia → Carta → campo Inchiostro → footer Carta 2. Mai due campi colorati di fila.
- Sezioni vicine con composizioni diverse.

### Border Radius Scale
- Pillola `999px`: pulsanti e scelte.
- `1rem`: foto rettangolari, fogli, note.
- `0.75rem`: campi di testo.
- Arco: `50% 50% 1rem 1rem / 40% 40% 1rem 1rem` per il ritratto.

## 6. Depth & Elevation

| Livello | Trattamento | Uso |
|---|---|---|
| 0 | Piatto, nessun bordo | tutte le sezioni |
| Tono | Passo Carta → Carta 2 → Sabbia | fogli, note, footer |
| Campo | Inchiostro pieno | sezione Contatti finale |
| Galleggia | `0 -6px 24px rgb(44 74 110 / 0.08)` | barra contatti mobile; pannello menu aperto `0 18px 32px rgb(44 74 110 / 0.10)` |

Niente vetro, niente sfocature, niente gradienti.

## 7. Do's and Don'ts

### Do
- Tenere la palette e i due font del sito attuale: deve restare riconoscibile come lei.
- Titoli in Fraunces leggero, grandi, con tracking negativo, max due righe.
- Testo corrente in inchiostro pieno a 18px; il grigio-blu solo per note.
- Separare le superfici con passi di tono e spazio.
- Mettere il contatto a un tocco su ogni pagina (barra mobile + pulsante in testata + chiusura).
- Segnaposto gialli `[DA COMPLETARE: …]` per ogni dato mancante.
- Animazioni solo di `opacity` e `transform`, 500–700ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`, una volta sola all'ingresso.

### Don't
- Mai "psicoterapeuta" o "psicoterapia" come servizio offerto.
- Mai recensioni, testimonianze, numeri inventati o promesse di risultati.
- Niente eyebrow, numerazioni 01/02/03, monospace, etichette maiuscole spaziate.
- Niente filetti sottili come separatori di sezione (eccezione: campi del modulo).
- Niente icone del cervello o cliniche, niente foto stock di persone. Le icone sono a tratto, disegnate
  nel sito (spunta, luogo, orologio, calendario, video, euro, figure stilizzate).
- Niente gradienti, ombre su elementi fermi, glassmorphism, parallax vistosi.

## 8. Responsive Behavior

- Mobile first. Punti di rottura: `40rem` (640px), `48rem` (768px), `64rem` (1024px), `80rem` (1280px).
- < 80rem: menu a pulsante, barra contatti fissa in basso (il `body` ha `padding-bottom` pari alla barra + safe area; `scroll-padding-bottom` evita che copra il focus).
- ≥ 64rem: apertura della home a due colonne, titoli appiccicosi nelle due colonne delle pagine interne.
- ≥ 80rem: menu in linea con il pulsante "Prenota un colloquio", niente barra in basso. Il telefono in testata compare da 100rem.
- Bersagli tattili ≥ 44×44px. Nessuno scroll orizzontale a 320px.
- `prefers-reduced-motion: reduce`: nessuna traslazione, nessuna dissolvenza della foto, contenuti subito visibili.

## 9. Agent Prompt Guide

- Colori: fondo `#FBF8F3`, testo `#2C4A6E`, azione `#9A5638` (hover `#7E4429`), campi `#EADFCF` / `#F3ECE1`, campo scuro `#2C4A6E` con link `#E9B99F`.
- Tipo: Fraunces 320–380 per titoli (tracking -0.015/-0.025em), Source Sans 3 400 a 18px per il testo, cinque misure.
- Componenti: pulsanti a pillola, fogli su campo sabbia, ritratto ad arco con contorno salvia, tratto terracotta sotto l'h1.
- Struttura: home da studio professionale (apertura con credenziali, schede, passi numerati, info pratiche); pagine interne in colonna di lettura; contatti sempre a un tocco.
- Prompt breve: "Sito calmo ed editoriale per una psicologa: carta calda, inchiostro blu jeans, serif leggero grande, molto spazio,
  foto vere dello studio, un solo accento terracotta per le azioni, nessun ornamento oltre al tratto a matita."
