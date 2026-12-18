import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Alert, Button, Spinner } from "react-bootstrap";
import { useGetArtistTracksQuery } from "../redux/artistApi";
import { playQueue, selectCurrentSong } from "../redux/slices/playerSlice";
import SongCard from "../components/SongCard";

const Artist = () => {
  const { nome } = useParams(); // react-router lo restituisce già decodificato
  const dispatch = useDispatch();
  const currentId = useSelector(selectCurrentSong)?.id;

  const { data: tracks = [], isLoading, isError } = useGetArtistTracksQuery(nome);

  // la foto dell'artista è dentro ai dati di ogni brano
  const picture = tracks[0]?.artist.picture_medium;

  return (
    <>
      <div className="artist-header">
        {picture && <img className="artist-avatar" src={picture} alt={nome} />}
        <div>
          <div className="artist-label">Artista</div>
          <h1 className="artist-name">{nome}</h1>
          {tracks.length > 0 && (
            <div className="liked-meta">
              {tracks.length} {tracks.length === 1 ? "brano" : "brani"}
            </div>
          )}
        </div>

        {tracks.length > 0 && (
          <Button
            variant="success"
            className="rounded-pill px-4 ms-auto"
            onClick={() => dispatch(playQueue({ queue: tracks, index: 0 }))}
          >
            <i className="bi bi-play-fill"></i> Riproduci tutti
          </Button>
        )}
      </div>

      {isLoading && <Spinner animation="border" variant="success" />}

      {isError && <Alert variant="danger">Impossibile caricare i brani di questo artista.</Alert>}

      {!isLoading && !isError && tracks.length === 0 && (
        <p className="text-secondary">Nessun brano trovato per “{nome}”.</p>
      )}

      {tracks.length > 0 && (
        <div className="song-grid">
          {tracks.map((song, i) => (
            <SongCard
              key={song.id}
              song={song}
              isActive={song.id === currentId}
              onPlay={() => dispatch(playQueue({ queue: tracks, index: i }))}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default Artist;