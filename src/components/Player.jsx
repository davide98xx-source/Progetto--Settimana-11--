import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IoVolumeHigh, IoVolumeMute } from "react-icons/io5";
import {
  playQueue,
  togglePlay,
  setPlaying,
  toggleRepeat,
  toggleShuffle,
  setVolume,
  selectCurrentSong,
  getRandomNextIndex,
} from "../redux/slices/playerSlice";

const formatTime = (seconds) => {
  const total = Math.floor(seconds || 0);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

const Player = () => {
  const dispatch = useDispatch();
  const audioRef = useRef(null);

  const { queue, index, played, isPlaying, repeat, shuffle, volume } =
    useSelector((state) => state.player);
  const song = useSelector(selectCurrentSong);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [isMuted, setIsMuted] = useState(false);

  // in casuale c'è un "successivo" finché restano brani non ancora riprodotti
  const hasNext = shuffle
    ? played.length < queue.length
    : index < queue.length - 1;

  // play/pausa: si riallinea l'elemento <audio> allo stato di Redux
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !song) return;

    if (isPlaying) {
      audio.play().catch((err) => {
        // AbortError succede quando il brano cambia mentre sta caricando: non è un vero errore
        if (err.name !== "AbortError") dispatch(setPlaying(false));
      });
    } else {
      audio.pause();
    }
  }, [song, isPlaying, dispatch]);

  // volume e mute: l'elemento <audio> ha una proprietà "muted" separata dal volume,
  // così il volume precedente non va perso
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const handleNext = () => {
    if (!hasNext) return;

    if (shuffle) {
      const nextIndex = getRandomNextIndex({ queue, played });
      dispatch(playQueue({ queue, index: nextIndex, history: "push" }));
    } else {
      dispatch(playQueue({ queue, index: index + 1 }));
    }
  };

  const handlePrev = () => {
    if (shuffle && played.length > 1) {
      // torna al brano ascoltato prima di questo
      dispatch(
        playQueue({ queue, index: played[played.length - 2], history: "pop" }),
      );
    } else if (!shuffle && index > 0) {
      dispatch(playQueue({ queue, index: index - 1 }));
    } else if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };

  // a fine brano: passa al successivo, se c'è, altrimenti si ferma
  const handleEnded = () => {
    if (hasNext) handleNext();
    else dispatch(setPlaying(false));
  };

  const handleSeek = (e) => {
    if (!song) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audioRef.current.currentTime = ratio * duration;
  };

  // l'icona risulta "muta" sia con il mute attivo sia con lo slider a zero
  const isSilent = isMuted || volume === 0;

  const handleToggleMute = () => {
    if (isSilent) {
      setIsMuted(false);
      // se lo slider era a zero, ripartiamo da un volume udibile
      if (volume === 0) dispatch(setVolume(0.5));
    } else {
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e) => {
    dispatch(setVolume(e.target.value / 100));
    if (isMuted) setIsMuted(false); // muovere lo slider toglie il mute
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <footer className="player">
      <audio
        ref={audioRef}
        src={song?.preview}
        loop={repeat}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => {
          setDuration(e.target.duration || 30);
          setCurrentTime(0);
        }}
        onEnded={handleEnded}
      />

      <div className="player-track">
        <div className="player-cover">
          {song && <img src={song.album.cover_medium} alt={song.album.title} />}
        </div>
        <div className="player-info">
          <div className="player-title">
            {song ? song.title : "Nessun brano"}
          </div>
          <div className="player-artist">
            {song ? song.artist.name : "Seleziona un brano"}
          </div>
        </div>
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            className={shuffle ? "active" : ""}
            onClick={() => dispatch(toggleShuffle())}
            title={shuffle ? "Disattiva casuale" : "Riproduzione casuale"}
          >
            <i className="bi bi-shuffle"></i>
          </button>
          <button onClick={handlePrev} disabled={!song} title="Precedente">
            <i className="bi bi-skip-start-fill"></i>
          </button>
          <button
            className="play-btn"
            onClick={() => dispatch(togglePlay())}
            disabled={!song}
          >
            <i
              className={`bi ${isPlaying ? "bi-pause-fill" : "bi-play-fill"}`}
            ></i>
          </button>
          <button onClick={handleNext} disabled={!hasNext} title="Successivo">
            <i className="bi bi-skip-end-fill"></i>
          </button>
          <button
            className={repeat ? "active" : ""}
            onClick={() => dispatch(toggleRepeat())}
            title="Ripeti"
          >
            <i className="bi bi-repeat"></i>
          </button>
        </div>

        <div className="player-progress">
          <span>{formatTime(currentTime)}</span>
          <div className="progress-bar-custom" onClick={handleSeek}>
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-volume">
        <button
          type="button"
          className={`mute-btn${isSilent ? " muted" : ""}`}
          onClick={handleToggleMute}
          title={isSilent ? "Riattiva audio" : "Disattiva audio"}
        >
          {isSilent ? <IoVolumeMute /> : <IoVolumeHigh />}
        </button>
        <input
          type="range"
          min="0"
          max="100"
          value={isMuted ? 0 : Math.round(volume * 100)}
          onChange={handleVolumeChange}
        />
      </div>
    </footer>
  );
};

export default Player;
