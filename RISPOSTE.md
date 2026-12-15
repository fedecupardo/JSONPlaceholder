# Risposte - Chiamate HTTP: da JSONPlaceholder ai fatti sui gatti

## Passo 6 - Tabella delle richieste HTTP

La tabella seguente riporta i metodi, gli URL e i codici di stato attesi nella traccia del laboratorio. I valori vanno verificati nella scheda **Network → Fetch/XHR** del browser dopo aver eseguito le prove.

| Pulsante / prova | Metodo | URL | Stato atteso |
|---|---|---|---:|
| Carica un post (con 1) | GET | `https://jsonplaceholder.typicode.com/posts/1` | 200 |
| Carica un post (con 999) | GET | `https://jsonplaceholder.typicode.com/posts/999` | 404 |
| Carica tutti | GET | `https://jsonplaceholder.typicode.com/posts` | 200 |
| Invia un post | POST | `https://jsonplaceholder.typicode.com/posts` | 201 |
| Carica tutti senza connessione | GET | `https://jsonplaceholder.typicode.com/posts` | 0 |

Con la POST, nella sezione **Payload** si trova l'oggetto inviato e in **Response** la risposta con `id: 101`. Può comparire anche una richiesta `OPTIONS` di controllo CORS prima della POST.

> Nota: i codici sopra sono quelli riportati come risultato atteso nella dispensa. Per completare la prova pratica, aprire gli strumenti per sviluppatori (F12), selezionare Network e Fetch/XHR e controllare i risultati realmente ricevuti.

## Domande

### 1. A che cosa serve provideHttpClient() e in quale file va scritto?

`provideHttpClient()` configura il client HTTP di Angular e rende disponibile `HttpClient` tramite dependency injection. In questo progetto viene inserito nell'array `providers` del file `src/app/app.config.ts`.

### 2. Nel codice meno recente il servizio si otteneva con constructor(public http: HttpClient); oggi scriviamo private readonly http = inject(HttpClient). Che differenza c'è tra le due notazioni? Quale delle due non funziona dentro una classe @Service()?

Con la prima notazione Angular riceve la dipendenza tramite il costruttore e la assegna a una proprietà pubblica. Con `inject(HttpClient)` la dipendenza viene richiesta direttamente durante l'inizializzazione della proprietà della classe. Dentro una classe decorata con `@Service()` non funziona l'iniezione tramite costruttore: bisogna usare `inject()`.

### 3. Che cos'è un Observable? Quando parte la richiesta scritta in getPosts()?

Un Observable è un oggetto che rappresenta una sequenza di dati che possono arrivare in modo asincrono. La chiamata a `getPosts()` restituisce l'Observable, ma non avvia da sola la richiesta HTTP: la richiesta parte quando il componente esegue `subscribe()`.

### 4. Che cosa fanno next ed error in subscribe({ next, error })? Quale dei due viene chiamato con il post 999, e con quale codice di stato?

`next` viene eseguito quando la richiesta termina correttamente e riceve una risposta. `error` viene eseguito quando si verifica un errore. Con il post 999 JSONPlaceholder risponde con errore **404**, quindi viene chiamato `error`.

### 5. Perché post, posts, loading ed errore sono signal? Che cosa succederebbe con delle proprietà semplici?

Sono signal perché il loro valore cambia quando arrivano le risposte HTTP o quando inizia/finisce una richiesta. Angular tiene traccia dei signal letti dal template e aggiorna la pagina quando cambiano. Con semplici proprietà il cambiamento asincrono non sarebbe tracciato automaticamente e la pagina potrebbe non aggiornarsi.

### 6. Perché conviene tipizzare le risposte con un'interfaccia (Post, CatFact) invece di usare any? Fai un esempio di errore che l'interfaccia ti fa scoprire subito.

Le interfacce descrivono i campi e i tipi dei dati che ci aspettiamo dal server. In questo modo TypeScript può controllare il codice e l'editor può suggerire le proprietà corrette. Per esempio, `Post` contiene `title`: se scrivessimo `p.titolo`, TypeScript segnalerebbe che la proprietà `titolo` non esiste.

### 7. Che cosa fa il pipe json e perché è utile durante lo sviluppo?

Il pipe `json` trasforma un oggetto in testo JSON indentato e leggibile. È utile durante lo sviluppo per vedere esattamente i campi e i valori restituiti dal server, senza doverli stampare uno per uno.

### 8. Perché la POST restituisce sempre l'id 101? Perché nella POST non si usa JSON.stringify?

JSONPlaceholder contiene 100 post e simula la creazione di un nuovo elemento assegnandogli l'id successivo, cioè 101. È un'API di prova e non salva realmente il nuovo post; per questo, anche ripetendo la POST, restituisce ancora 101. Non serve `JSON.stringify()` perché `HttpClient` converte automaticamente l'oggetto JavaScript in JSON e imposta l'header `Content-Type: application/json`.

### 9. Descrivi i passi con cui hai tenuto la chiave della NASA fuori dal repository. A che cosa serve environment.example.ts?

I file reali `environment.ts` e `environment.development.ts` vengono esclusi dal repository tramite il file `.gitignore` dentro `angular-http`. Nel repository si salva soltanto `environment.example.ts`, che contiene il nome della proprietà e un segnaposto al posto della chiave. Chi clona il progetto copia il file di esempio con entrambi i nomi richiesti e inserisce la propria chiave nei due file locali.

### 10. Perché la chiave in un'app Angular non è comunque segreta? Dove andrebbe tenuta una chiave davvero importante?

Un'applicazione Angular viene eseguita nel browser dell'utente: il codice e le richieste HTTP sono quindi visibili e una chiave inserita nel bundle può essere letta dagli strumenti per sviluppatori. Perciò `.gitignore` evita di pubblicare accidentalmente la chiave nel repository, ma non la rende segreta nell'applicazione avviata. Una chiave davvero importante deve essere conservata su un server/backend e usata dal server per effettuare le richieste protette.
