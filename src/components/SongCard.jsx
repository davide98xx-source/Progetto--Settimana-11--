import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toggleLike } from "../redux/slices/likedSlice";

const SongCard = ({ song, isActive = false, onPlay }) => {
  const dispatch = useDispatch();
  const isLiked = useSelector((state) =>
    state.liked.items.some((s) => s.id === song.id),
  );

  const handleLike = (e) => {
    e.stopPropagation(); // il click sul cuore non deve far partire il brano
    dispatch(toggleLike(song));
  };

  // i click sui link non devono far partire il brano
  const stop = (e) => e.stopPropagation();

  return (
    <div
      className={`song-card${isActive ? " active" : ""}`}
      onClick={onPlay}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        // solo se Invio è premuto sulla card stessa, non sul cuore al suo interno
        if (e.target === e.currentTarget && e.key === "Enter") onPlay?.();
      }}
    >
      <div className="song-cover">
        <img src={song.album.cover_medium} alt={song.album.title} />
      </div>
      <div className="song-title" title={song.title}>
        {song.title}
      </div>
      <div className="song-artist">
        <Link to={`/artista/${encodeURIComponent(song.artist.name)}`} onClick={stop}>
          {song.artist.name}
        </Link>
      </div>
      <div className="song-album">
        <Link to={`/album/${song.album.id}`} onClick={stop} title={song.album.title}>
          {song.album.title}
        </Link>
      </div>

      <button
        type="button"
        className={`like-btn${isLiked ? " liked" : ""}`}
        onClick={handleLike}
        title={isLiked ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
      >
        <i className={`bi ${isLiked ? "bi-heart-fill" : "bi-heart"}`}></i>
      </button>
    </div>
  );
};

export default SongCard;