const Player = () => (
  <footer className="player">
    <div className="player-track">
      <div className="player-cover"></div>
      <div>
        <div className="player-title">Nessun brano</div>
        <div className="player-artist">Seleziona un brano</div>
      </div>
    </div>

    <div className="player-center">
      <div className="player-controls">
        <button><i className="bi bi-shuffle"></i></button>
        <button><i className="bi bi-skip-start-fill"></i></button>
        <button className="play-btn"><i className="bi bi-play-fill"></i></button>
        <button><i className="bi bi-skip-end-fill"></i></button>
        <button><i className="bi bi-repeat"></i></button>
      </div>
      <div className="player-progress">
        <span>0:00</span>
        <div className="progress-bar-custom"><div className="progress-fill"></div></div>
        <span>0:30</span>
      </div>
    </div>

    <div className="player-volume">
      <i className="bi bi-volume-up-fill"></i>
      <input type="range" min="0" max="100" defaultValue="70" />
    </div>
  </footer>
);

export default Player;