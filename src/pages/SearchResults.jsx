import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Alert, Form, Spinner } from "react-bootstrap";
import { searchSongs } from "../redux/slices/songsSlice";
import { playQueue, selectCurrentSong } from "../redux/slices/playerSlice";
import SongCard from "../components/SongCard";

const compareText = (a, b) => a.localeCompare(b, "it", { sensitivity: "base" });

// "compare: null" = ordine originale dell'API (rilevanza)
const SORT_OPTIONS = {
  relevance: { label: "Rilevanza", compare: null },
  title: {
    label: "Titolo (A-Z)",
    compare: (a, b) => compareText(a.title, b.title),
  },
  artist: {
    label: "Artista (A-Z)",
    compare: (a, b) => compareText(a.artist.name, b.artist.name),
  },
  shortest: {
    label: "Durata: dalla più breve",
    compare: (a, b) => a.duration - b.duration,
  },
  longest: {
    label: "Durata: dalla più lunga",
    compare: (a, b) => b.duration - a.duration,
  },
};

const SearchResults = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q")?.trim() ?? "";
  const [sortBy, setSortBy] = useState("relevance");

  const section = useSelector((state) => state.songs.sections.search);
  const currentId = useSelector(selectCurrentSong)?.id;

  // avvia la ricerca; il cleanup annulla quella precedente (cambio di q o uscita dalla pagina)
  useEffect(() => {
    if (!q) return;
    const request = dispatch(
      searchSongs({ key: "search", query: q, force: true }),
    );
    return () => request.abort();
  }, [dispatch, q]);

  // i dati nello store potrebbero appartenere a una ricerca precedente
  const isCurrent = section?.query === q;
  const status = isCurrent ? section.status : "loading";
  const items = isCurrent ? section.items : [];

  const sorted = useMemo(() => {
    const { compare } = SORT_OPTIONS[sortBy];
    return compare ? items.toSorted(compare) : items;
  }, [items, sortBy]);

  if (!q) {
    return (
      <>
        <h2 className="section-title">Cerca un brano</h2>
        <p className="text-secondary">
          Scrivi un titolo, un artista o un album nella barra di ricerca.
        </p>
      </>
    );
  }

  return (
    <>
      <div className="results-header">
        <h2 className="section-title mb-0">Risultati per “{q}”</h2>

        {status === "succeeded" && sorted.length > 0 && (
          <Form.Select
            className="sort-select"
            aria-label="Ordina i risultati"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {Object.entries(SORT_OPTIONS).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Form.Select>
        )}
      </div>

      {status === "loading" && <Spinner animation="border" variant="success" />}

      {status === "failed" && (
        <Alert variant="danger">
          Impossibile completare la ricerca: {section.error}
        </Alert>
      )}

      {status === "succeeded" && sorted.length === 0 && (
        <p className="text-secondary">Nessun brano trovato per “{q}”.</p>
      )}

      {status === "succeeded" && sorted.length > 0 && (
        <div className="song-grid">
          {sorted.map((song, i) => (
            <SongCard
              key={song.id}
              song={song}
              isActive={song.id === currentId}
              // la coda è la lista com'è mostrata, nell'ordine scelto
              onPlay={() => dispatch(playQueue({ queue: sorted, index: i }))}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default SearchResults;
