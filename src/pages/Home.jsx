import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Spinner } from "react-bootstrap";
import { searchSongs } from "../redux/slices/songsSlice";
import { playQueue, selectCurrentSong } from "../redux/slices/playerSlice";
import SongCard from "../components/SongCard";

const CATEGORIES = [
  { key: "rock", title: "Rock classico", query: "queen" },
  { key: "pop", title: "Pop", query: "katy perry" },
  { key: "hiphop", title: "Hip hop", query: "eminem" },
];

const Home = () => {
  const dispatch = useDispatch();
  const sections = useSelector((state) => state.songs.sections);
  const recent = useSelector((state) => state.recent.items);
  const currentId = useSelector(selectCurrentSong)?.id;

  useEffect(() => {
    CATEGORIES.forEach(({ key, query }) => {
      dispatch(searchSongs({ key, query }));
    });
  }, [dispatch]);

  // la coda è la lista da cui parte il brano
  const handlePlay = (queue, index) => dispatch(playQueue({ queue, index }));

  return (
    <>
      <section>
        <h2 className="section-title">Ascoltati di recente</h2>
        {recent.length === 0 ? (
          <p className="text-secondary">Clicca un brano per ascoltarlo: comparirà qui.</p>
        ) : (
          <div className="song-grid">
            {recent.map((song, i) => (
              <SongCard
                key={song.id}
                song={song}
                isActive={song.id === currentId}
                onPlay={() => handlePlay(recent, i)}
              />
            ))}
          </div>
        )}
      </section>

      {CATEGORIES.map(({ key, title }) => {
        const section = sections[key];
        const items = section?.items.slice(0, 8) ?? [];

        return (
          <section key={key}>
            <h2 className="section-title">{title}</h2>

            {section?.status === "loading" && <Spinner animation="border" variant="success" />}

            {section?.status === "failed" && (
              <Alert variant="danger">Impossibile caricare i brani: {section.error}</Alert>
            )}

            {section?.status === "succeeded" && (
              <div className="song-grid">
                {items.map((song, i) => (
                  <SongCard
                    key={song.id}
                    song={song}
                    isActive={song.id === currentId}
                    onPlay={() => handlePlay(items, i)}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </>
  );
};

export default Home;