import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Form, InputGroup, Spinner } from "react-bootstrap";
import { searchTracks } from "../api/deezer";
import { playQueue } from "../redux/slices/playerSlice";

const MIN_CHARS = 2;
const DEBOUNCE_MS = 400;
const MAX_SUGGESTIONS = 8;

const SearchForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);

  const isSearchable = query.trim().length >= MIN_CHARS;
  const showDropdown = open && isSearchable;

  // ricerca con "debounce": parte solo dopo una breve pausa di scrittura
  // e il cleanup annulla la richiesta precedente
  useEffect(() => {
    const text = query.trim();
    if (text.length < MIN_CHARS) return;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const tracks = await searchTracks(text, controller.signal);
        setSuggestions(tracks.slice(0, MAX_SUGGESTIONS));
        setError(null);
      } catch (err) {
        if (err.name !== "AbortError") {
          setSuggestions([]);
          setError("Ricerca non riuscita, riprova.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  // chiude il menu cliccando fuori dalla barra di ricerca
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setOpen(true);
    setError(null);
    setLoading(value.trim().length >= MIN_CHARS);
  };

  const handleSelect = (index) => {
    dispatch(playQueue({ queue: suggestions, index }));
    setQuery("");
    setSuggestions([]);
    setOpen(false);
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  const text = query.trim();
  if (!text) return;
  setOpen(false);
  navigate(`/search?q=${encodeURIComponent(text)}`);
};

  return (
    <Form onSubmit={handleSubmit} className="search-form" ref={containerRef}>
      <InputGroup>
        <InputGroup.Text>
          <i className="bi bi-search"></i>
        </InputGroup.Text>
        <Form.Control
          type="search"
          placeholder="Cerca brani, artisti o album"
          value={query}
          onChange={handleChange}
          onFocus={() => setOpen(true)}
        />
      </InputGroup>

      {showDropdown && (
        <ul className="search-suggestions">
          {loading && (
            <li className="suggestion-info">
              <Spinner animation="border" size="sm" variant="success" /> Ricerca
              in corso...
            </li>
          )}

          {!loading && error && <li className="suggestion-info">{error}</li>}

          {!loading && !error && suggestions.length === 0 && (
            <li className="suggestion-info">Nessun risultato</li>
          )}

          {!loading &&
            !error &&
            suggestions.map((song, index) => (
              <li key={song.id}>
                <button
                  type="button"
                  className="suggestion-item"
                  onClick={() => handleSelect(index)}
                >
                  <img src={song.album.cover_small} alt="" />
                  <span className="suggestion-text">
                    <span className="suggestion-title">{song.title}</span>
                    <span className="suggestion-sub">
                      {song.artist.name} · {song.album.title}
                    </span>
                  </span>
                </button>
              </li>
            ))}
        </ul>
      )}
    </Form>
  );
};

export default SearchForm;
