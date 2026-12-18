import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Badge } from "react-bootstrap";
import SearchForm from "./SearchForm";
import ThemeToggle from "./ThemeToggle";

const MobileBar = () => {
  const likedCount = useSelector((state) => state.liked.items.length);

  return (
    <header className="mobile-bar">
      <div className="mobile-top">
        <NavLink to="/" className="brand">
          <i className="bi bi-spotify"></i> Spotify
        </NavLink>
        <nav className="mobile-nav">
          <NavLink to="/" end className="side-link">Home</NavLink>
          <NavLink to="/preferiti" className="side-link">
            Preferiti <Badge pill bg="success">{likedCount}</Badge>
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
      <SearchForm />
    </header>
  );
};

export default MobileBar;