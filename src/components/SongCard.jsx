const SongCard = ({ song }) => (
  <div className="song-card">
    <div className="song-cover">
      <img src={song.album.cover_medium} alt={song.album.title} />
    </div>
    <div className="song-title" title={song.title}>{song.title}</div>
    <div className="song-artist">{song.artist.name}</div>
  </div>
);

export default SongCard;