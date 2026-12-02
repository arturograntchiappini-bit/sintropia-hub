# Versione inglese (sito, app desktop, paper) e CTA GitHub — design

Data: 2026-12-01 · Stato: approvato (decisioni delegate dall'autore)

## Perché

Sintropia deve poter essere usata da **ricercatori stranieri**: leggere i fondamenti scientifici, somministrare i
test a partecipanti anglofoni e analizzare i dati. Serve quindi una versione inglese completa e verificata, non una
traduzione di cortesia dell'interfaccia. Il link al codice sorgente deve essere evidente, perché per un ricercatore
la verificabilità del software è parte della validità del metodo.

## Obiettivi

- Scelta della lingua (italiano / inglese) nel sito e nell'app desktop, persistita; prima visita: italiano se il
  browser/sistema è in italiano, altrimenti inglese (chi non legge l'italiano capisce l'inglese più spesso).
- Traduzione integrale: interfaccia, istruzioni dei test, nomi delle metriche nei risultati, report HTML, i 14 paper
  di `docs/scientific/` (in `docs/scientific/en/`), README (`README.en.md`).
- Stroop valido in inglese: parole RED/GREEN/BLUE/YELLOW, tasti R/G/B/Y.
- CTA GitHub: pulsante "Vedi su GitHub" con logo e lucina verde nell'header della hero; link al repository accanto
  alle CTA della hero.

## Non obiettivi

- Altre lingue oltre a IT/EN (l'infrastruttura non le esclude, ma non si costruisce nulla per loro).
- Conteggio delle stelle dal vivo: la CSP (`connect-src 'self'`) e la scelta "nessuna richiesta a terzi" lo escludono.
- Traduzione dei documenti interni per sviluppatori (`docs/architettura.md`, `docs/superpowers/`, `desktop/fixtures/`).

## Anti-obiettivi

- **Il dato non deve dipendere dalla lingua.** Una sessione inglese e una italiana devono produrre file confrontabili e
  unibili: stessi nomi di colonna, stessi codici di stimolo e di risposta, stesse etichette di metrica.
- Nessuna modifica ai motori (TS e Rust) né alle fixture golden: la parità 1e-9 resta intatta.

## Decisioni

1. **Dizionari tipizzati, nessuna dipendenza.** Web: `src/i18n/` con un dizionario italiano e uno inglese dello stesso
   tipo (chiave mancante = errore di `tsc`); contesto React con `useI18n()`. Desktop: modulo `i18n` con lo stesso
   principio (struct di stringhe per lingua, campo mancante = errore di compilazione). Scartati i18next/fluent: aggiungono
   dipendenze senza dare nulla che un tipo non dia già.
2. **Etichette delle metriche: tradotte in presentazione.** I motori continuano a emettere le etichette italiane, che
   diventano identificatori stabili. Una tabella condivisa `src/i18n/metric-labels.en.json` (letta dal web e incorporata
   dal Rust con `include_str!`) le traduce a video e nel report HTML; i modelli con un segnaposto (`RT medio {}`)
   coprono le etichette dinamiche. Un test esegue tutti i motori e verifica che ogni etichetta prodotta abbia la
   traduzione.
3. **Export (CSV, TSV, JSON) invariati e indipendenti dalla lingua**: sono un contratto con gli script di analisi. Il
   README inglese documenta le colonne e la tabella delle metriche. Il report HTML stampabile, che è per persone,
   segue la lingua.
4. **Lingua registrata nei parametri del risultato** (`params.language`), come qualsiasi altro parametro di
   somministrazione: rende la sessione riproducibile e permette di distinguere i partecipanti per lingua.
5. **Stroop**: in inglese i tasti fisici R/G/B/Y sono rimappati sui codici canonici r/v/b/g prima di arrivare al
   sequencer; la parola mostrata è tradotta, lo stimolo registrato resta canonico (`ROSSO/BLU`). Il paper inglese lo
   documenta.
6. **Paper**: copia inglese per file in `docs/scientific/en/`; l'originale italiano resta la versione di riferimento. Il
   sito e l'app scelgono il file per lingua.
7. **Verifica delle traduzioni**: traduzione, poi revisione indipendente contro l'originale (fedeltà, terminologia
   standard della letteratura inglese, numeri, formule, citazioni); in più un test automatico confronta struttura,
   DOI, URL, numeri e blocchi di codice tra ogni paper italiano e il suo gemello inglese.

## Lasciato a chi implementa

Disposizione visiva di selettore lingua e CTA GitHub nel rispetto dei token esistenti; nomi interni dei moduli.
