import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, Spinner } from "react-bootstrap";
import { useGetAlbumQuery } from "../redux/artistApi";
import { playQueue, selectCurrentSong } from "../redux/slices/playerSlice";
import { toggleLike } from "../redux/slices/likedSlice";

const formatDuration = (seconds) => {
  const total = Math.floor(seconds || 0);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

// riga della lista dei brani
const TrackRow = ({ song, number, isActive, onPlay }) => {
  const dispatch = useDispatch();
  const isLiked = useSelector((state) => state.liked.items.some((s) => s.id === song.id));

  const handleLike = (e) => {
    e.stopPropagation(); // il click sul cuore non deve far partire il brano
    dispatch(toggleLike(song));
  };

  return (
    <div
      className={`track-row${isActive ? " active" : ""}`}
      onClick={onPlay}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && e.key === "Enter") onPlay();
      }}
    >
      <span className="track-number">
        {isActive ? <i className="bi bi-volume-up-fill"></i> : number}
      </span>

      <div className="track-main">
        <div className="track-title">{song.title}</div>
        <div className="track-artist">{song.artist.name}</div>
      </div>

      <button
        type="button"
        className={`like-btn${isLiked ? " liked" : ""}`}
        onClick={handleLike}
        title={isLiked ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
      >
        <i className={`bi ${isLiked ? "bi-heart-fill" : "bi-heart"}`}></i>
      </button>

      <span className="track-duration">{formatDuration(song.duration)}</span>
    </div>
  );
};

const Album = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const currentId = useSelector(selectCurrentSong)?.id;

  const { data: album, isLoading, isError } = useGetAlbumQuery(id);

  if (isLoading) return <Spinner animation="border" variant="success" />;

  if (isError) {
    return <Alert variant="danger">Impossibile caricare questo album.</Alert>;
  }

  if (!album) {
    return <p className="text-secondary">Album non trovato.</p>;
  }

  const { tracks } = album;
  const year = album.releaseDate.slice(0, 4);
  const totalSeconds = tracks.reduce((sum, song) => sum + song.duration, 0);
  const totalMinutes = Math.round(totalSeconds / 60);

  return (
    <>
      <div className="artist-header">
        <img className="album-cover" src={album.cover} alt={album.title} />
        <div>
          <div className="artist-label">Album</div>
          <h1 className="artist-name">{album.title}</h1>
          <div className="liked-meta album-meta">
            {album.artist && (
              <Link to={`/artista/${encodeURIComponent(album.artist)}`}>{album.artist}</Link>
            )}
            {year && <> · {year}</>}
            {tracks.length > 0 && (
              <>
                {" "}
                · {tracks.length} {tracks.length === 1 ? "brano" : "brani"}, {totalMinutes} min
              </>
            )}
          </div>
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

      {tracks.length === 0 ? (
        <p className="text-secondary">Nessun brano ascoltabile in questo album.</p>
      ) : (
        <div className="track-list">
          {tracks.map((song, i) => (
            <TrackRow
              key={song.id}
              song={song}
              number={i + 1}
              isActive={song.id === currentId}
              onPlay={() => dispatch(playQueue({ queue: tracks, index: i }))}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default Album;