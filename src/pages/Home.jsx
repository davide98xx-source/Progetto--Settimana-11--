import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Spinner } from "react-bootstrap";
import { searchSongs } from "../redux/slices/songsSlice";
import SongCard from "../components/SongCard";

const CATEGORIES = [
  { key: "rock", title: "Rock classico", query: "queen" },
  { key: "pop", title: "Pop", query: "katy perry" },
  { key: "hiphop", title: "Hip hop", query: "eminem" },
];

const Home = () => {
  const dispatch = useDispatch();
  const sections = useSelector((state) => state.songs.sections);

  useEffect(() => {
    CATEGORIES.forEach(({ key, query }) => {
      dispatch(searchSongs({ key, query }));
    });
  }, [dispatch]);

  return (
    <>
      {CATEGORIES.map(({ key, title }) => {
        const section = sections[key];

        return (
          <section key={key}>
            <h2 className="section-title">{title}</h2>

            {section?.status === "loading" && <Spinner animation="border" variant="success" />}

            {section?.status === "failed" && (
              <Alert variant="danger">Impossibile caricare i brani: {section.error}</Alert>
            )}

            {section?.status === "succeeded" && (
              <div className="song-grid">
                {section.items.slice(0, 8).map((song) => (
                  <SongCard key={song.id} song={song} />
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