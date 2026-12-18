import { useDispatch, useSelector } from "react-redux";
import { Button } from "react-bootstrap";
import { clearLiked } from "../redux/slices/likedSlice";
import { playQueue, selectCurrentSong } from "../redux/slices/playerSlice";
import SongCard from "../components/SongCard";

const formatTotal = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`;
};

const Liked = () => {
  const dispatch = useDispatch();
  const liked = useSelector((state) => state.liked.items);
  const currentId = useSelector(selectCurrentSong)?.id;

  // valori derivati: non si salvano nello store, si calcolano
  const count = liked.length;
  const totalSeconds = liked.reduce((sum, song) => sum + song.duration, 0);

  return (
    <>
      <div className="liked-header">
        <h2 className="section-title mb-0">Preferiti</h2>

        {count > 0 && (
          <>
            <span className="liked-meta">
              {count} {count === 1 ? "brano" : "brani"} ·{" "}
              {formatTotal(totalSeconds)}
            </span>
            <div className="liked-actions">
              <Button
                variant="success"
                className="rounded-pill px-4"
                onClick={() => dispatch(playQueue({ queue: liked, index: 0 }))}
              >
                <i className="bi bi-play-fill"></i> Riproduci tutti
              </Button>
              <Button
                variant="outline-secondary"
                className="rounded-pill px-4"
                onClick={() => dispatch(clearLiked())}
              >
                Svuota
              </Button>
            </div>
          </>
        )}
      </div>

      {count === 0 ? (
        <p className="text-secondary">
          Non hai ancora preferiti. Clicca il cuore su un brano per aggiungerlo
          qui.
        </p>
      ) : (
        <div className="song-grid">
          {liked.map((song, i) => (
            <SongCard
              key={song.id}
              song={song}
              isActive={song.id === currentId}
              onPlay={() => dispatch(playQueue({ queue: liked, index: i }))}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default Liked;
