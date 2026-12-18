# Spotify in Redux

Progetto finale della Settimana 11 del modulo front end: un'applicazione React ispirata a Spotify, con lo stato gestito da **Redux Toolkit** e **RTK Query**. È lo Spotify della Build Week 2 rifatto in React.

I brani arrivano dall'API di Deezer (tramite il proxy di Strive School) e si possono ascoltare in anteprima da 30 secondi, che è il limite dell'API.

## Funzionalità

- **Home**: tre sezioni di brani per categoria (rock classico, pop, hip hop) e la riga "Ascoltati di recente".
- **Ricerca**: la barra mostra suggerimenti mentre si scrive (titolo, artista, album); con Invio si apre la pagina `/search?q=...` con tutti i risultati. La ricerca precedente viene annullata quando cambia il testo.
- **Ordinamento dei risultati**: per rilevanza, titolo, artista o durata.
- **Preferiti**: cuore su ogni brano, pagina `/preferiti` con conteggio, durata totale, "Riproduci tutti" e "Svuota", badge con il numero nella sidebar.
- **Ascoltati di recente**: gli ultimi 6 brani avviati nel player.
- **Player**: coda del brano in riproduzione, Precedente/Successivo, passaggio automatico al brano dopo, riproduzione casuale, ripeti, barra di avanzamento cliccabile, volume e mute.
- **Pagina Artista** (`/artista/:nome`): i brani dell'artista, caricati con RTK Query.
- **Pagina Album** (`/album/:id`): copertina, anno, durata totale e lista dei brani.
- **Tema chiaro/scuro**: gestito con un Context e salvato nel `localStorage`, applicato già all'apertura della pagina.
- **Persistenza**: preferiti, recenti e tema sopravvivono al refresh.
- **Responsive**: sotto i 936 px la sidebar lascia il posto a una barra in alto con navigazione e ricerca.
- **Pagina 404** e messaggi chiari quando non ci sono risultati.

## Tecnologie

- [React](https://react.dev/) con [Vite](https://vite.dev/) (JavaScript)
- [Redux Toolkit](https://redux-toolkit.js.org/) e RTK Query
- [React Redux](https://react-redux.js.org/)
- [React Router](https://reactrouter.com/)
- [React Bootstrap](https://react-bootstrap.netlify.app/), Bootstrap e Bootstrap Icons
- [React Icons](https://react-icons.github.io/react-icons/)

## API

Proxy di Deezer: `https://striveschool-api.herokuapp.com/api/deezer/`

- `search?q=<testo>`: ricerca dei brani
- `album/<id>`: dettagli e brani di un album

Ogni brano ha il campo `preview`, un'anteprima audio di 30 secondi usata dal player. I brani senza anteprima vengono scartati.

## Come avviare il progetto

```bash
git clone https://github.com/davide98xx-source/Progetto--Settimana-11--.git
cd Progetto--Settimana-11--
npm install
npm run dev
```

L'app sarà disponibile su `http://localhost:5173/`.

Altri comandi:

```bash
npm run build     # build di produzione
npm run preview   # anteprima della build
```

## Struttura del progetto

```
src/
  api/
    deezer.js            # chiamata di ricerca all'API
  components/
    Layout.jsx           # sidebar, contenuto con <Outlet /> e player
    Sidebar.jsx          # navigazione e ricerca (schermi larghi)
    MobileBar.jsx        # barra in alto (sotto i 936 px)
    SearchForm.jsx       # barra di ricerca con suggerimenti
    SongCard.jsx         # card del brano con cuore e link ad artista e album
    Player.jsx           # player audio
    ThemeToggle.jsx      # pulsante tema chiaro/scuro
  context/
    ThemeContext.jsx     # Context del tema
  pages/
    Home.jsx
    SearchResults.jsx
    Liked.jsx
    Artist.jsx
    Album.jsx
    NotFound.jsx
  redux/
    store.js             # configurazione dello store
    localStorage.js      # loadState e saveState
    artistApi.js         # RTK Query: artista e album
    slices/
      songsSlice.js      # sezioni della Home e ricerca (createAsyncThunk)
      recentSlice.js     # ascoltati di recente
      playerSlice.js     # coda, riproduzione, ripeti, casuale, volume
      likedSlice.js      # preferiti
```

## Come funziona la parte Redux

- **`songsSlice`**: ogni sezione (le categorie della Home e la ricerca) ha il proprio stato di caricamento, tramite `createAsyncThunk`. La ricerca usa il `signal` del thunk per annullare la richiesta precedente.
- **`playerSlice`**: la coda è la lista da cui parte il brano. Ogni cambio di brano passa dalla stessa action, `playQueue`.
- **`recentSlice`**: ascolta `playQueue` con `extraReducers`, quindi ogni brano avviato entra negli ascoltati di recente (massimo 6, senza duplicati).
- **`likedSlice`**: salva il brano intero, così la pagina Preferiti funziona senza altre richieste.
- **RTK Query** (`artistApi`): carica artista e album con cache automatica, stati di caricamento ed errore.
- **Persistenza**: `loadState` legge il `localStorage` e lo passa allo store come `preloadedState`; `saveState`, chiamata in `store.subscribe`, riscrive `liked` e `recent`.

## Note

- Le anteprime sono di 30 secondi: l'API non permette la riproduzione completa dei brani.
- I link delle anteprime di Deezer possono scadere: un brano salvato da molto tempo nei recenti o nei preferiti potrebbe non partire più.