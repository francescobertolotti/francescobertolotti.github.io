# Thai Games — direzione visiva

## Intento

La schermata deve sembrare l'avvio di una cartuccia Super Nintendo dei primi anni Novanta: un titolo immediato, colori netti, profondità ottenuta per strati e una piccola dose di teatralità. Non è una landing page e non deve sembrare un'interfaccia SaaS.

## Regole di composizione

- L'intero viewport è il gioco: niente pannelli, card o contenitori centrati con angoli arrotondati.
- Il titolo è il soggetto principale e occupa il centro; i personaggi/cut-out sono ai lati e leggermente sovrapposti al paesaggio.
- Si usano livelli: cielo con dither/pixel, montagne lontane, montagne vicine, personaggi, UI. Questa stratificazione può diventare parallasse nei giochi, ma non deve affollare la schermata del titolo.
- Lasciare aria intorno al titolo anche su schermi piccoli; i lati possono tagliare le figure come accadeva nelle title screen 4:3.

## Palette e segni

- Base: indaco scuro `#17143B`, viola `#3F2B8A`, lilla `#8051B8`.
- Tramonto: rosa `#F7A4C8`, corallo `#E86476`, oro `#FFC05A`, crema `#FFF4D1`.
- Ombre nette, senza sfocature morbide; ombre del titolo e pulsante in viola/indaco con offset visibile.
- Retini e dither a griglia da 8 px sono preferibili a gradienti perfettamente lisci. Evitare texture fotografiche sullo sfondo.

## Tipografia e UI

- Usare un font pixel monospace (ora `Press Start 2P`) per titoli, pulsanti, punteggi e messaggi di stato.
- Testo in maiuscolo, breve e funzionale. Il pulsante è un rettangolo pixel con bordo, highlight interno e ombra dura, non una pillola.
- Niente eyebrow, sottotitoli descrittivi, card, icone decorative, separatori o micro-copy da prodotto digitale.
- Gli stati attivi devono cambiare colore e sembrare premuti/spostati, non animarsi con effetti moderni elastici.

## Mobile

- La scena deve occupare `100svh`; il pulsante resta grande e facilmente toccabile.
- I personaggi possono essere tagliati dai bordi, ma non devono mai coprire titolo o controllo principale.
- Rispettare `prefers-reduced-motion`; eventuali animazioni future devono essere brevi e opzionali.

## Gioco platform

- Il gioco usa un canvas a tutto schermo: HUD e messaggi sono sovrapposti alla scena, senza cornici esterne.
- La giungla è fatta di blocchi e silhouette sovrapposte, con scorrimento orizzontale a parallasse; deve rimanere leggibile rispetto ai personaggi.
- Le piattaforme sono tronchi/terra con bordo chiaro e ombra scura. Nemici e foglie usano colori contrastanti.
- Su touch, un tocco o una pressione sulle metà sinistra/destra controlla il movimento; uno swipe verso l'alto fa saltare. Il gioco resta libero da pulsanti sovrapposti.

## Asset esistenti

- `pics/background_1.png`: figura sinistra.
- `pics/background_2.png`: figura destra.
- Mantenere trasparenza, `object-fit: contain` e rendering nitido: sono elementi scenici, non immagini dentro una card.
