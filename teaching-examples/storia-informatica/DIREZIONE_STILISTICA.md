# Direzione stilistica — Storia dell'informatica

## Idea guida

La pagina iniziale è una carta da esplorare, non una normale cronologia. Il visitatore attraversa una terra notturna: ogni epoca è una regione che emerge dall'ombra quando viene raggiunta. La linea temporale è un sentiero continuo, irregolare e leggibile, che si snoda nella mappa e conduce ai contenuti in ordine cronologico.

L'esperienza deve suggerire scoperta e continuità storica: la tecnologia non appare come una sequenza di gadget, ma come una lunga trasformazione delle idee sul calcolo, sul linguaggio e sulla conoscenza.

## Atmosfera visiva

- Tema scuro, elegante, con una lieve sensibilità dark fantasy: pergamena notturna, pietra, inchiostro, bagliori di conoscenza; mai estetica horror o videogioco aggressivo.
- Sfondo quasi nero, profondo e materico, con rilievi, corsi d'acqua o costellazioni appena percepibili.
- La mappa riempie la scena. Nessun riquadro decorativo deve competere con il percorso.
- Ogni era modifica con discrezione l'ambiente: brume e segni astratti per le origini; ingranaggi e carta per l'età meccanica; geometrie elettriche per il Novecento; reti luminose per il digitale.
- Il movimento deve essere lento e intenzionale: comparsa progressiva dei luoghi, lieve parallasse della mappa, bagliori soffusi al passaggio. Rispettare `prefers-reduced-motion`.

## Mappa e linea temporale

- Il percorso cronologico è una linea organica color ottone spento o avorio caldo, non una retta da dashboard.
- I nodi sono veri luoghi della carta: osservatorio, bottega, archivio, sala macchine, laboratorio, rete. Il nome del luogo coincide con un evento o un'epoca e si apre al clic o alla tastiera.
- I nodi futuri restano volutamente incompleti: una sagoma, una nebbia, un riverbero. I nodi già esplorati acquistano dettaglio e lasciano una traccia luminosa discreta sul sentiero.
- La cronologia deve rimanere sempre interpretabile: ogni nodo mostra almeno anno/intervallo e titolo; l'ordine non può dipendere soltanto dalla posizione o dal colore.
- L'apertura di un elemento avviene come un reperto narrativo sovrapposto alla mappa o ancorato al luogo, senza trasformare la pagina in una griglia di card.

## Regole di composizione

- Nessun contenitore con angoli arrotondati, bordo pieno e riempimento dello stesso colore trasparente.
- Privilegiare superfici senza bordo, ritagli netti, linee sottili, ombre profonde, texture e campiture differenziate.
- Evitare card ripetute, dashboard, pillole, chip e pannelli fluttuanti generici.
- Nessun sopratitolo o sottotitolo. La pagina può avere un solo titolo principale, essenziale, accompagnato eventualmente da una frase introduttiva non etichettata.
- Lasciare ampio respiro: titoli, date e mappe devono poter esistere nel buio senza stipare informazioni.
- Su mobile la mappa diventa un percorso verticale/scorrevole, conservando la sensazione di avanzamento e le tappe in ordine.

## Regola di documentazione del codice

- Ogni riga di HTML, CSS e JavaScript aggiunta al progetto deve avere un commento che ne spieghi lo scopo. Il commento va sulla stessa riga quando possibile, così chi insegna e chi studia può leggere il progetto come un testo annotato.
- I commenti devono descrivere l'intenzione della riga, non limitarsi a ripeterne meccanicamente il contenuto.
- Questa regola privilegia la leggibilità didattica rispetto alla concisione: evitare quindi minificazione e scorciatoie opache.

## Tipografia e colori

- Usare al massimo due colori per i font: avorio freddo per il testo principale e ottone desaturato per date, dettagli e stati attivi.
- Non usare il colore come unico indicatore di stato; usare anche forma, testo e posizione.
- Titoli: un serif espressivo ma molto leggibile, con memoria di incisione o manoscritto (ad esempio Cormorant Garamond o EB Garamond).
- Testo: un sans serif neutro e leggibile (ad esempio Inter o Source Sans 3).
- Corpo testo minimo 16 px; metadati mai sotto 14 px quando sono essenziali alla navigazione.
- Palette ambientale proposta: nero-blu `#0B1018`, ardesia `#182330`, avorio `#E5E0D3`, ottone `#B99A61`. Le prime due sono colori di superficie, gli ultimi due gli unici colori dei font.

## Immagini e asset

- Niente icone decorative. Ogni elemento visivo deve essere un'immagine, una texture o un'illustrazione con una funzione narrativa.
- Salvare tutti gli asset locali in `pics/`, organizzati per epoca, ad esempio `pics/origini/`, `pics/meccanica/`, `pics/elettronica/`, `pics/reti/`.
- Preferire illustrazioni o fotografie d'archivio coerenti tra loro: incisioni, diagrammi, dettagli di macchine, documenti, mappe e texture.
- Per ogni immagine prevedere nome descrittivo, fonte/licenza e testo alternativo. Evitare immagini stock generiche di laptop o codice su schermo.

## Accessibilità e interazione

- Tutte le tappe devono essere raggiungibili da tastiera e avere un'etichetta testuale chiara.
- Contrasto elevato tra testo e sfondo; gli effetti luminosi non devono compromettere la leggibilità.
- La mappa non deve essere l'unico modo di consultare i contenuti: serve una lista cronologica alternativa, discreta ma completa.
- Le aperture devono avere chiusura evidente, focus gestito correttamente e nessun contenuto indispensabile solo al passaggio del mouse.

## Tono dei contenuti

- Rivolgersi a studenti di filosofia: mettere in relazione macchine, logica, linguaggio, memoria, lavoro e potere.
- Ogni tappa risponde a tre domande: che cosa cambia nel modo di calcolare? quale idea di mente/conoscenza mette in gioco? quale conseguenza culturale o politica produce?
- Scrittura nitida e narrativa, senza tecnicismo fine a sé stesso e senza mitizzare singoli "geni" isolati.

