const SongCard = ({ song, isActive = false, onPlay }) => (
  <div
    className={`song-card${isActive ? " active" : ""}`}
    onClick={onPlay}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === "Enter") onPlay?.();
    }}
  >
    <div className="song-cover">
      <img src={song.album.cover_medium} alt={song.album.title} />
    </div>
    <div className="song-title" title={song.title}>{song.title}</div>
    <div className="song-artist">{song.artist.name}</div>
  </div>
);

export default SongCard;