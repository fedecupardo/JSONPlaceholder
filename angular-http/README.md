# Angular HTTP

Progetto realizzato con Angular e Bootstrap 5.3.8 per il laboratorio sulle chiamate HTTP.

## Requisiti

- Node.js 22.22.3+ nella linea 22, oppure 24.15+ nella linea 24, oppure 26+.
- npm.

## Configurazione della chiave NASA

Il progetto usa l'API APOD della NASA, che richiede una chiave. Nel repository è presente soltanto `src/environments/environment.example.ts`, con un segnaposto.

Prima di avviare o compilare il progetto, crea due copie del file di esempio nella stessa cartella:

### Linux / macOS

Dalla cartella `angular-http`:

```bash
cp src/environments/environment.example.ts src/environments/environment.ts
cp src/environments/environment.example.ts src/environments/environment.development.ts
```

### Windows PowerShell

```powershell
Copy-Item src/environments/environment.example.ts src/environments/environment.ts
Copy-Item src/environments/environment.example.ts src/environments/environment.development.ts
```

Apri entrambi i file appena creati e sostituisci `INSERISCI_QUI_LA_TUA_CHIAVE` con la tua chiave NASA. I due file sono esclusi da Git tramite `.gitignore`: non rimuovere queste regole e non caricarli su GitHub.

**Nota importante:** l'esclusione da Git evita di pubblicare la chiave nel repository, ma non la rende segreta nell'applicazione Angular avviata. Il browser scarica il codice client e la chiave può essere vista dagli strumenti per sviluppatori. Per credenziali importanti serve un backend.

Senza una chiave valida la pagina NASA mostrerà il messaggio previsto per l'errore 403; le pagine Post e Gatti restano utilizzabili.

## Installazione e avvio

Dalla cartella `angular-http`:

```bash
npm install
npm start
```

Apri `http://localhost:4200/`.

Per verificare la compilazione di produzione:

```bash
npm run build
```

## Pagine

- **Post**: GET di un post, GET di tutti i post e POST di un nuovo post con JSONPlaceholder; è disponibile anche la paginazione a 10 elementi.
- **Gatti**: curiosità casuali da catfact.ninja.
- **NASA**: Astronomy Picture of the Day con immagine o link al video, data, titolo e spiegazione.

## API usate

- `https://jsonplaceholder.typicode.com/posts`
- `https://catfact.ninja/fact`
- `https://api.nasa.gov/planetary/apod`
