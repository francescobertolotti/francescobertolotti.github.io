# Contrattatore

Mini app statica per GitHub Pages: l'utente inserisce la propria OpenAI API key, indica un oggetto e un prezzo di riferimento, poi tratta faccia a faccia con un venditore LLM. Il link Amazon è facoltativo e serve solo a precompilare i due campi.

## Come usarla

1. Pubblica questi file su GitHub Pages.
2. Apri il sito.
3. Inserisci una `OpenAI API key`.
4. Inserisci nome dell'oggetto e prezzo di riferimento. Se vuoi, usa `Analizza link` per precompilarli da Amazon.
6. Premi `Avvia partita`.
7. Tratta il prezzo nella chat.

## Note pratiche

- Il parsing del link Amazon prova a leggere la pagina, ma spesso Amazon blocca il fetch lato browser.
- Quando succede, l'app usa un fallback basato su URL e segnali parziali, poi puoi correggere i campi manualmente.
- Il venditore usa il nome dell'oggetto solo per identificarlo; la trattativa riguarda esclusivamente offerte e prezzo, indipendentemente dal prodotto e da consegna o altri dettagli.
- La risposta del venditore è guidata a restare breve. Se l'API esaurisce il limite di output, l'app riprova una volta senza quel limite.
- Gli stati interni e la cronologia restano in `localStorage`.
- La chiave API resta nel browser dell'utente e non passa da un backend tuo.
- Il modello riceve i turni precedenti con i ruoli reali: l'utente è l'acquirente e l'assistente è il venditore.
- Una domanda senza offerta non abbassa automaticamente il prezzo. Le controfferte seguono il prezzo deciso dal gioco e non aumentano casualmente.
- Se la risposta API fallisce, il messaggio dell'acquirente resta nel campo di testo per poter riprovare.
