// Tutti i testi del sito v2, in un unico punto.
// Fonti: src/content/testi.json e contenuti.md del sito attuale. Nessun fatto aggiunto.
// I dati mancanti restano tra parentesi quadre: [DA COMPLETARE: …] e compaiono in giallo.
// Dopo una modifica: node _strumenti/genera.mjs

export const dati = {
  nome: 'Maria Grazia De Zan',
  nomeCompleto: 'Dott.ssa Maria Grazia De Zan',
  titolo: 'Psicologa',
  albo: { ordine: 'Ordine degli Psicologi del Lazio', numero: '14656', sezione: 'A', dal: '2007' },
  partitaIva: '[DA COMPLETARE: P.IVA]',
  telefono: '347 772 1576',
  telefonoLink: 'tel:+393477721576',
  whatsappLink: 'https://wa.me/393477721576',
  email: 'dottoressa.dezan@gmail.com',
  facebook: 'https://m.facebook.com/mariagraziadezanpsicologa/',
  studio: {
    presso: 'Poliofficina',
    via: 'Via G. Bruno Ferrari 43',
    cap: '00125',
    citta: 'Roma',
    quartiere: 'Acilia',
  },
  orari: 'Riceve su appuntamento',
  tariffe: [
    { voce: 'Colloquio individuale', prezzo: '60' },
    { voce: 'Sostegno alla genitorialità', prezzo: '75' },
    { voce: 'Sostegno di coppia', prezzo: '80' },
  ],
  primoColloquioCosto: '[DA COMPLETARE: costo del primo colloquio]',
  // Indirizzo definitivo del sito (canonical, Open Graph, sitemap)
  dominio: 'https://www.mariagraziadezan.it',
  hosting: '[DA COMPLETARE: servizio che ospiterà il sito, per esempio GitHub Pages o Cloudflare Pages]',
};

const s = dati.studio;
export const mappaLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.via}, ${s.cap} ${s.citta}`)}`;

export const navigazione = [
  { href: 'chi-sono/', etichetta: 'Chi sono' },
  { href: 'aree-di-intervento/', etichetta: 'Aree di intervento' },
  { href: 'primo-colloquio/', etichetta: 'Il primo colloquio' },
  { href: 'faq/', etichetta: 'Domande frequenti' },
  { href: 'contatti/', etichetta: 'Contatti' },
];

export const notaMinori =
  'Per i minorenni il percorso richiede il consenso dei genitori o di chi esercita la responsabilità genitoriale.';

export const home = {
  // Barra in alto, su tutte le pagine
  avviso: 'Ricevo su appuntamento ad Acilia (Roma) e online',
  etichetta: 'Psicologa clinica ad Acilia (Roma) e online',
  titolo: 'Ogni difficoltà ha una storia. Capiamola insieme.',
  intro:
    'Sono Maria Grazia De Zan, psicologa clinica con formazione sistemico-relazionale. Ricevo adolescenti, adulti, coppie e famiglie nel mio studio ad Acilia e online.',
  garanzie: [
    'Iscritta all’Ordine degli Psicologi del Lazio, n. 14656',
    'Oltre quindici anni di esperienza clinica ed educativa',
    'In studio ad Acilia oppure online',
  ],
  biglietto: 'Colloqui di 60 minuti, su appuntamento',

  empatiaTitolo: 'Non serve sapere già cosa dire.',
  empatia:
    'Capita di attraversare periodi in cui le cose pesano più del solito: un figlio che si chiude, una coppia che non riesce più a parlarsi, una stanchezza che non passa. Il primo colloquio serve a mettere ordine, con i tuoi tempi e senza giudizio.',

  destinatariTitolo: 'A chi mi rivolgo',
  destinatari: [
    {
      nome: 'Adolescenti',
      testo: 'Quando crescere diventa faticoso: emozioni difficili da dire, la scuola, gli amici, il rapporto con i genitori.',
    },
    {
      nome: 'Adulti',
      testo: 'Periodi di umore basso, stanchezza, un cambiamento o una scelta che pesa più del previsto.',
    },
    {
      nome: 'Coppie',
      testo: 'Quando si litiga sempre sulle stesse cose, quando non ci si capisce più o la relazione sta cambiando.',
    },
    {
      nome: 'Famiglie',
      testo: 'Una nascita, una separazione, un figlio che cresce: passaggi che chiedono a tutti un nuovo equilibrio.',
    },
  ],
  genitori: 'Ricevo anche i genitori che vogliono capire cosa sta vivendo un figlio e come stargli accanto.',

  areeTitolo: 'Di cosa mi occupo',
  areeIntro: 'Sono gli ambiti in cui lavoro più spesso, dopo oltre quindici anni tra studio, scuola e famiglie.',
  areeAiuto: {
    titolo: 'Non sai da dove cominciare?',
    testo: 'Chiamami o scrivimi: ne parliamo al primo contatto e capiamo insieme da dove partire.',
  },

  chiTitolo: 'Piacere, sono Maria Grazia',
  chi: [
    'Da oltre quindici anni lavoro con le persone e con le loro famiglie, tra lo studio, la scuola e i servizi per i ragazzi.',
    'Mi sono formata nell’approccio sistemico-relazionale: quando mi porti una difficoltà, la guardiamo anche dentro le relazioni in cui è nata, e partiamo da quello che già funziona, in te e intorno a te.',
  ],
  credenziali: [
    'Laurea in Psicologia alla Sapienza di Roma, 2004',
    'Iscritta all’Ordine degli Psicologi del Lazio dal 2007, n. 14656',
    'Specializzanda in Psicoterapia Relazionale presso l’I.P.R. di Roma',
    'Coordinatrice delle attività educative di una scuola primaria di Roma dal 2016',
  ],

  passiTitolo: 'Come iniziare',
  passiIntro: 'Dal primo messaggio alla scelta di proseguire, senza fretta.',
  passiNumerati: [
    {
      titolo: 'Il primo contatto',
      testo: 'Mi chiami, mi scrivi su WhatsApp o per email e fissiamo un appuntamento.',
    },
    {
      titolo: 'Il primo colloquio',
      testo: 'Un’ora, in studio ad Acilia oppure online, per ascoltare la tua richiesta e conoscerci.',
    },
    {
      titolo: 'Il percorso',
      testo: 'Valutiamo insieme se e come proseguire, concordando obiettivi, frequenza e modalità degli incontri.',
    },
  ],

  studioTitolo: 'Lo studio ad Acilia',
  studioTesto:
    'Ricevo presso Poliofficina, in Via G. Bruno Ferrari 43, su appuntamento. Se ti è più comodo, il colloquio si può fare anche online, in videochiamata, con la stessa cura e la stessa riservatezza.',

  faqTitolo: 'Domande frequenti',
  faqScelte: [0, 3, 4, 2],
};

// I passi compaiono in home e nella pagina del primo colloquio
export const passi = [
  {
    quando: 'Prima',
    righe: [
      { cosa: 'Mi chiami, mi scrivi su WhatsApp o per email', valore: 'Quando vuoi' },
      { cosa: 'Fissiamo il giorno e scegli se in studio o online', valore: 'Su appuntamento' },
    ],
  },
  {
    quando: 'Il primo colloquio',
    righe: [
      { cosa: 'Mi racconti cosa ti porta qui, con i tuoi tempi', valore: '60 minuti' },
      { cosa: 'Ti restituisco una prima lettura della situazione', valore: '' },
    ],
  },
  {
    quando: 'Dopo',
    righe: [{ cosa: 'Decidiamo insieme se e come proseguire: obiettivi, frequenza, modalità', valore: '' }],
  },
];
export const passiChiusura = 'Per cominciare basta un messaggio.';

export const chiusura = {
  titolo: 'Quando te la senti, scrivimi.',
  testo: 'Per un primo contatto bastano due righe: il resto lo vediamo a voce.',
};

export const chiSono = {
  titolo: 'Chi sono',
  lead:
    'Da oltre quindici anni lavoro con le persone e con le loro famiglie, tra lo studio, la scuola e i servizi per i ragazzi. Ho imparato che una difficoltà raramente riguarda una persona sola: vive nelle relazioni, ed è lì che spesso si trovano anche le risorse per affrontarla.',
  percorsoTitolo: 'Il mio percorso',
  percorso: [
    'Mi sono laureata in Psicologia, indirizzo clinico e di comunità, alla Sapienza di Roma nel 2004, e sono iscritta all’Ordine degli Psicologi del Lazio dal 2007.',
    'Ho cominciato lavorando con i ragazzi e le loro famiglie: prima con il tirocinio nella comunità terapeutica Villa Maraini, poi per diversi anni con il CEIS di Roma, nella prevenzione del disagio giovanile e delle dipendenze e nel Progetto Famiglia. Da lì viene la mia formazione sistemico-relazionale: sono specializzanda in Psicoterapia Relazionale presso l’I.P.R. di Roma.',
    'Conosco da vicino anche la scuola. Sono stata insegnante di sostegno e dal 2016 coordino le attività educative e didattiche di una scuola primaria di Roma. Ho lavorato nell’assistenza domiciliare e con bambini e ragazzi con DSA e ADHD, cioè con difficoltà specifiche di apprendimento e di attenzione.',
    'Oggi ricevo come libera professionista nel mio studio ad Acilia, presso Poliofficina, e online.',
  ],
  approccioTitolo: 'Il mio approccio',
  approccio: [
    'Nell’approccio sistemico-relazionale una difficoltà si legge nel contesto in cui si manifesta. Mi interessa capire come le persone comunicano tra loro, come si sostengono e come, a volte senza volerlo, si ostacolano.',
    'Parto dall’ascolto. Nei primi incontri cerco di capire cosa ti ha portato da me e quali relazioni sono coinvolte; quando è utile, coinvolgo anche il partner o i genitori.',
    'Do molto peso alle risorse che ci sono già, tue e della tua famiglia: sono il punto da cui costruiamo un percorso adatto alla tua situazione.',
  ],
};

export const areePagina = {
  titolo: 'Aree di intervento',
  intro:
    'Lavoro con adolescenti, adulti, coppie e famiglie. Queste sono le aree in cui intervengo più spesso, sempre con attenzione alle relazioni.',
};

export const aree = [
  {
    id: 'genitorialita',
    titolo: 'Sostegno alla genitorialità',
    breve: 'Per i genitori, nei momenti in cui educare diventa difficile.',
    testo: [
      'Essere genitori comporta passaggi complessi: l’ingresso a scuola, l’adolescenza, una separazione, un cambiamento in famiglia. Gli incontri di sostegno alla genitorialità sono uno spazio per capire cosa sta succedendo nella relazione con i figli.',
      'Insieme cerchiamo il modo di educare più adatto alla fase che la famiglia sta attraversando, tenendo conto anche della scuola in cui i figli crescono.',
    ],
  },
  {
    id: 'scuola-dsa-adhd',
    titolo: 'Scuola, DSA e ADHD',
    breve: 'Difficoltà di apprendimento e di attenzione, insieme alla famiglia e agli insegnanti.',
    testo: [
      'I DSA, disturbi specifici dell’apprendimento, riguardano la lettura, la scrittura e il calcolo: ne fanno parte la dislessia, la disortografia, la disgrafia e la discalculia. L’ADHD è un disturbo del neurosviluppo che riguarda l’attenzione, l’impulsività e il livello di attività.',
      'Offro orientamento e supporto ai ragazzi e ai genitori, e aiuto famiglia e insegnanti a parlarsi per costruire strategie comuni. La valutazione diagnostica spetta a équipe specializzate: io posso accompagnare la famiglia prima e dopo.',
    ],
  },
  {
    id: 'adolescenza',
    titolo: 'Adolescenza',
    breve: 'Uno spazio riservato per i ragazzi e la prevenzione dei comportamenti a rischio.',
    testo: [
      'L’adolescenza è un periodo di grandi cambiamenti. Possono comparire difficoltà emotive, chiusura, conflitti in casa o un calo a scuola.',
      'Ai ragazzi offro uno spazio di ascolto riservato e, quando serve, coinvolgo anche i genitori. Mi occupo anche di prevenzione dei comportamenti a rischio, un campo in cui ho lavorato per molti anni.',
    ],
    nota: notaMinori,
  },
  {
    id: 'coppia-famiglia',
    titolo: 'Coppia e famiglia',
    breve: 'Quando la comunicazione si inceppa o arriva una crisi.',
    testo: [
      'Quando una coppia o una famiglia è in difficoltà, raramente dipende da una persona sola. La comunicazione che si inceppa, i litigi che si ripetono, una crisi o un cambiamento si possono affrontare guardando alle relazioni nel loro insieme.',
      'Negli incontri cerchiamo di capire le dinamiche in atto e di trovare insieme modi di parlarsi che funzionino meglio.',
    ],
  },
  {
    id: 'umore',
    titolo: 'Disturbi dell’umore',
    breve: 'Tristezza che non passa, poca energia, sbalzi d’umore che pesano sulla giornata.',
    testo: [
      'Tristezza che non passa, perdita di interesse, poca energia, irritabilità o sbalzi d’umore possono pesare molto sulla vita di tutti i giorni, sul lavoro e sulle relazioni.',
      'Il colloquio psicologico serve a dare un nome a quello che stai vivendo, a capirne il senso e a trovare le risorse su cui contare. Se serve, ti indico un confronto con altri professionisti, come il medico di base o lo psichiatra.',
    ],
  },
];

export const primoColloquio = {
  titolo: 'Il primo colloquio',
  lead: 'Il primo colloquio serve a conoscerci: mi racconti cosa ti porta qui e valutiamo insieme se e come andare avanti.',
  aspettarsiTitolo: 'Cosa aspettarsi',
  aspettarsi: [
    'Puoi raccontare quello che ti ha spinto a chiedere un colloquio, con i tuoi tempi. Non serve prepararsi né sapere già cosa dire: ti guido io, con attenzione e senza giudizio.',
    'Alla fine ti do una prima lettura della situazione e, se lo ritieni utile, definiamo insieme obiettivi, frequenza e modalità del percorso. Tutto quello che dici è protetto dal segreto professionale.',
  ],
  luogoTitolo: 'In studio o online',
  studioTitolo: 'Nello studio ad Acilia',
  studioTesto: `Lo studio è ad Acilia, presso Poliofficina, in ${s.via}, ${s.cap} ${s.citta}. Ricevo su appuntamento.`,
  onlineTitolo: 'Online',
  onlineTesto:
    'Il colloquio si può fare anche in videochiamata, con la stessa cura e la stessa riservatezza. Ti servono una connessione stabile e un posto tranquillo dove parlare liberamente.',
  costiTitolo: 'Durata e costi',
  costiTesto: 'Ogni incontro dura 60 minuti. La frequenza la decidiamo insieme, in base a quello di cui hai bisogno.',
  costiNota: 'Costo per incontro di 60 minuti.',
};

export const faq = {
  titolo: 'Domande frequenti',
  lead: 'Le risposte alle domande che mi fanno più spesso prima di cominciare.',
  domande: [
    { domanda: 'Quanto dura un incontro?', risposta: ['60 minuti, sia in studio sia online.'] },
    {
      domanda: 'Ogni quanto ci si incontra?',
      risposta: [
        'Lo decidiamo insieme dopo i primi colloqui, in base a quello di cui hai bisogno e agli obiettivi. La frequenza può cambiare nel tempo.',
      ],
    },
    {
      domanda: 'Meglio in studio o online?',
      risposta: [
        'La cura e la riservatezza sono le stesse. Lo studio è ad Acilia, presso Poliofficina; l’online è comodo se abiti lontano o hai poco tempo per spostarti. Puoi scegliere quando mi contatti.',
      ],
    },
    {
      domanda: 'Quello che racconto resta riservato?',
      risposta: [
        'Sì. Sono tenuta al segreto professionale previsto dal Codice Deontologico degli Psicologi, salvo i casi stabiliti dalla legge. I dati personali sono trattati secondo la normativa sulla privacy.',
      ],
    },
    {
      domanda: 'Posso chiedere un percorso per mio figlio minorenne?',
      risposta: [
        'Sì. Serve il consenso dei genitori o di chi esercita la responsabilità genitoriale. Quando è utile, coinvolgo la famiglia negli incontri.',
      ],
    },
    { domanda: 'Quanto costa un incontro?', mostra: 'tariffe', risposta: [`Primo colloquio: ${dati.primoColloquioCosto}`] },
    {
      domanda: 'Rilasci la fattura?',
      risposta: ['[DA COMPLETARE: rilascio della fattura e detraibilità come spesa sanitaria]'],
    },
    {
      domanda: 'Come posso disdire o spostare un appuntamento?',
      risposta: ['[DA COMPLETARE: come disdire o spostare un appuntamento e con quanto preavviso]'],
    },
    {
      domanda: 'Come si prenota il primo colloquio?',
      mostra: 'contatti',
      risposta: [
        'Puoi telefonarmi, scrivermi su WhatsApp o per email. Nella pagina Contatti puoi anche preparare il messaggio in pochi tocchi.',
      ],
    },
  ],
  altro: 'Non trovi la tua domanda? Chiamami o scrivimi: puoi chiedermi informazioni anche prima di fissare un colloquio.',
};

export const contatti = {
  titolo: 'Contatti',
  lead: 'Per fissare un primo colloquio o chiedere un’informazione puoi chiamarmi, scrivermi su WhatsApp o mandarmi un’email. Ricevo su appuntamento.',
  messaggioTitolo: 'Prepara il messaggio',
  messaggioIntro: 'Scegli due cose e il messaggio si scrive da solo. Poi lo mandi tu, su WhatsApp o per email.',
  avviso: 'Non scrivere informazioni sulla salute: basta una breve richiesta, il resto lo vediamo a voce.',
  perChi: [
    { valore: 'me', etichetta: 'Per me', frase: 'per me' },
    { valore: 'figlio', etichetta: 'Per mio figlio o mia figlia', frase: 'per mio figlio / mia figlia' },
    { valore: 'coppia', etichetta: 'Per la coppia', frase: 'di coppia' },
    { valore: 'famiglia', etichetta: 'Per la famiglia', frase: 'per la mia famiglia' },
  ],
  dove: [
    { valore: 'studio', etichetta: 'In studio ad Acilia', frase: 'in studio ad Acilia' },
    { valore: 'online', etichetta: 'Online', frase: 'online' },
    { valore: 'indeciso', etichetta: 'Non so ancora', frase: 'in studio o online (devo ancora decidere)' },
  ],
  studioTitolo: 'Lo studio',
  online: 'I colloqui si svolgono anche online, in videochiamata.',
};
