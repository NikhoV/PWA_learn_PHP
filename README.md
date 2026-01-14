# 📱 CodeLearn - La tua App Educativa PWA

Una Progressive Web App personale per imparare linguaggi di programmazione ovunque ti trovi!

## ✨ Caratteristiche

- 🐘 **Modulo PHP Completo** - Teoria ed esercizi pratici
- 🌙 **Design Minimalista Dark Mode** - Ottimizzato per sessioni di studio notturne
- 📊 **Sistema di Tracciamento Progressi** - Monitora il tuo apprendimento
- 💯 **Correzione Automatica** - Feedback immediato sugli esercizi
- 📴 **Funzionamento Offline** - Studia anche senza connessione
- 📱 **Installabile** - Aggiungi alla schermata home come app nativa
- 🎯 **Quiz Interattivi** - Domande a scelta multipla
- 💻 **Esercizi di Completamento Codice** - Pratica hands-on
- 🔥 **Streak Counter** - Mantieni la motivazione giornaliera

## 📋 Contenuti PHP Disponibili

### 1️⃣ Fondamenti di PHP
- Introduzione a PHP
- Variabili e tipi di dato
- Concetti base

### 2️⃣ Sintassi e Operatori
- Echo e Print
- Commenti
- Operatori aritmetici, logici e di confronto

### 3️⃣ Esercizi Pratici
- 8 esercizi completi
- Mix di quiz e completamento codice
- Feedback dettagliato per ogni risposta

## 🚀 Come Usarla

### Metodo 1: GitHub Pages (Consigliato)

1. **Crea un repository GitHub:**
   - Vai su [GitHub](https://github.com) e fai login
   - Clicca su "New repository"
   - Nomina il repository (es: `codelearn-app`)
   - Seleziona "Public"
   - Clicca "Create repository"

2. **Carica i file:**
   - Scarica tutti i file di questa cartella
   - Clicca su "Add file" → "Upload files"
   - Trascina tutti i file nel repository
   - Clicca "Commit changes"

3. **Abilita GitHub Pages:**
   - Vai su Settings → Pages
   - Sotto "Source" seleziona "main" branch
   - Clicca "Save"
   - Dopo 1-2 minuti, la tua app sarà online!

4. **Accedi all'app:**
   - L'URL sarà: `https://tuousername.github.io/codelearn-app/`
   - Aprilo sul tuo telefono
   - Salva il link nei preferiti o installa l'app

### Metodo 2: Netlify Drop

1. Vai su [Netlify Drop](https://app.netlify.com/drop)
2. Trascina la cartella `pwa-learn` nella pagina
3. Attendi il caricamento
4. Ricevi un URL pubblico (es: `https://random-name.netlify.app`)
5. Apri l'URL sul telefono e installa l'app

### Metodo 3: Vercel

1. Vai su [Vercel](https://vercel.com)
2. Fai login con GitHub
3. Clicca "New Project"
4. Importa il repository GitHub
5. Clicca "Deploy"
6. Ricevi l'URL della tua app

## 📲 Installazione sul Telefono

### iPhone/iPad (Safari)
1. Apri l'app nel browser Safari
2. Tocca l'icona di condivisione (quadrato con freccia)
3. Scorri e tocca "Aggiungi a Home"
4. Conferma il nome e tocca "Aggiungi"
5. L'app apparirà sulla tua schermata home!

### Android (Chrome)
1. Apri l'app nel browser Chrome
2. Tocca i tre puntini in alto a destra
3. Seleziona "Aggiungi a schermata Home" o "Installa app"
4. Conferma il nome
5. L'app sarà installata come un'app nativa!

### Desktop
1. Apri l'app in Chrome o Edge
2. Vedrai un'icona di installazione nella barra degli indirizzi
3. Clicca e conferma l'installazione
4. L'app si aprirà in una finestra dedicata

## 🎓 Come Usare l'App

### Navigazione Principale
- **Home** 🏠 - Scegli il linguaggio da studiare
- **Lezioni** 📚 - Accedi agli argomenti
- **Stats** 📊 - Visualizza i tuoi progressi

### Studiare una Lezione
1. Dalla Home, clicca sulla card PHP
2. Scegli un argomento (Teoria o Pratica)
3. Leggi il contenuto della lezione
4. Naviga tra le lezioni con i pulsanti

### Fare gli Esercizi
1. Seleziona "Esercizi Pratici"
2. Leggi attentamente la domanda
3. Per i quiz: seleziona una risposta e clicca "Verifica"
4. Per il completamento codice: inserisci il codice mancante
5. Leggi il feedback per capire la soluzione
6. Prosegui al prossimo esercizio

### Monitorare i Progressi
- La barra di progresso sulla card PHP si riempie automaticamente
- Vai nella sezione Stats per vedere statistiche dettagliate
- Mantieni la tua serie di giorni consecutivi studiando regolarmente!

## 🛠️ Struttura File

```
pwa-learn/
├── index.html          # Struttura HTML dell'app
├── styles.css          # Stili dark mode e responsive
├── app.js              # Logica dell'applicazione
├── data.js             # Contenuti delle lezioni ed esercizi
├── manifest.json       # Configurazione PWA
├── sw.js               # Service Worker (funzionamento offline)
├── icon-192.png        # Icona app piccola
├── icon-512.png        # Icona app grande
└── README.md           # Questo file
```

## ✏️ Personalizzazione

### Aggiungere Nuove Lezioni
Apri `data.js` e aggiungi nuovi oggetti nell'array `lessons`:

```javascript
{
    id: 'nuova-lezione',
    title: 'Titolo della Lezione',
    type: 'Teoria',
    content: `
        <h3>Sottotitolo</h3>
        <p>Contenuto della lezione...</p>
    `
}
```

### Aggiungere Nuovi Esercizi
Aggiungi nell'array `exercises`:

```javascript
{
    id: 'ex-nuovo',
    type: 'multiple-choice', // o 'code-completion'
    question: 'Testo della domanda?',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 0,
    explanation: 'Spiegazione della risposta corretta'
}
```

### Aggiungere Altri Linguaggi
1. Apri `data.js`
2. Aggiungi una nuova struttura simile a `php:` nell'oggetto `coursesData`
3. Modifica `index.html` per rimuovere la classe `disabled` dalla card del linguaggio
4. Popola con contenuti

### Modificare i Colori
Apri `styles.css` e modifica le variabili CSS in `:root`:

```css
:root {
    --bg-primary: #0f0f1e;        /* Sfondo principale */
    --accent-primary: #00d4ff;     /* Colore accento */
    --accent-secondary: #7c3aed;   /* Colore secondario */
}
```

## 🔄 Aggiornare l'App

Quando modifichi i contenuti:

1. **Cambia la versione** in `sw.js`:
   ```javascript
   const CACHE_NAME = 'codelearn-v2'; // Incrementa il numero
   ```

2. **Carica i file aggiornati** su GitHub/Netlify/Vercel

3. **Sul telefono:**
   - Gli aggiornamenti si scaricheranno automaticamente
   - Oppure chiudi e riapri l'app
   - In caso, disinstalla e reinstalla l'app

## 💾 Dati Utente

- Tutti i progressi sono salvati **localmente** sul tuo dispositivo
- Nessun dato viene inviato online
- I dati rimangono anche offline
- Per resettare: vai in Stats → "Reset Statistiche"

## 🐛 Troubleshooting

**L'app non si installa:**
- Assicurati di usare Safari (iOS) o Chrome (Android)
- Verifica che tutti i file siano stati caricati correttamente
- Controlla che il `manifest.json` sia valido

**Gli esercizi non funzionano:**
- Apri la console del browser (F12) per vedere errori
- Verifica che `data.js` sia caricato correttamente
- Controlla la sintassi JSON nel file

**I progressi non si salvano:**
- Verifica che il browser abbia il permesso per LocalStorage
- Non usare modalità navigazione in incognito
- Controlla che il dispositivo abbia spazio disponibile

**L'app non funziona offline:**
- Apri l'app online almeno una volta
- Verifica che il Service Worker sia registrato (Console → Application → Service Workers)
- Attendi che tutti i file siano nella cache

## 🎨 Screenshot

L'app include:
- 🏠 **Home con card dei linguaggi** e barra progresso
- 📖 **Vista lezioni teoriche** con codice formattato
- ✍️ **Quiz interattivi** con feedback colorato
- 💻 **Editor di completamento codice** con numerazione righe
- 📊 **Dashboard statistiche** completo

## 🚀 Prossimi Passi

Idee per espandere l'app:
- [ ] Aggiungere moduli MySQL, TypeScript, Rust, React
- [ ] Implementare un sistema di badge/achievement
- [ ] Aggiungere spaced repetition per il ripasso
- [ ] Creare un editor di codice interattivo
- [ ] Aggiungere esercizi di debugging
- [ ] Implementare sfide a tempo
- [ ] Aggiungere note personali per ogni lezione

## 📄 Licenza

Questo progetto è per **uso personale**. Sei libero di:
- ✅ Usarlo per studiare
- ✅ Modificarlo come preferisci
- ✅ Aggiungere nuovi contenuti
- ✅ Condividerlo con amici

## 🤝 Supporto

Questa è un'app personale senza costi. Per problemi o domande:
- Controlla la sezione Troubleshooting
- Verifica che tutti i file siano presenti
- Assicurati di usare un browser moderno

## 🎉 Buono Studio!

Hai ora un'app completa per imparare programmazione sempre con te! 

**Suggerimenti per massimizzare l'apprendimento:**
- 📅 Studia un po' ogni giorno per mantenere lo streak
- 🔄 Ripeti gli esercizi sbagliati
- 📝 Annota concetti difficili in un quaderno
- 💡 Prova a scrivere codice vero basato sulle lezioni
- 🎯 Completa un argomento prima di passare al successivo

---

**Versione:** 1.0.0  
**Ultimo aggiornamento:** Gennaio 2026  
**Linguaggi disponibili:** PHP (altri in arrivo!)

Buon apprendimento! 🚀✨
