import { NavLink } from "react-router-dom";
import SearchForm from "./SearchForm";

const MobileBar = () => (
  <header className="mobile-bar">
    <div className="mobile-top">
      <NavLink to="/" className="brand">
        <i className="bi bi-spotify"></i> Spotify
      </NavLink>
      <nav className="mobile-nav">
        <NavLink to="/" end className="side-link">Home</NavLink>
        <NavLink to="/preferiti" className="side-link">Preferiti</NavLink>
      </nav>
    </div>
    <SearchForm />
  </header>
);

export default MobileBar;