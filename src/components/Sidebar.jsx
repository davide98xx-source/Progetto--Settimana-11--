import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Badge } from "react-bootstrap";
import SearchForm from "./SearchForm";

const Sidebar = () => {
  const likedCount = useSelector((state) => state.liked.items.length);

  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand">
        <i className="bi bi-spotify"></i> Spotify
      </NavLink>

      <SearchForm />

      <nav className="side-nav">
        <NavLink to="/" end className="side-link">
          <i className="bi bi-house-door-fill"></i> Home
        </NavLink>
        <NavLink to="/preferiti" className="side-link">
          <i className="bi bi-heart-fill"></i> Preferiti
          <Badge pill bg="success" className="ms-auto">{likedCount}</Badge>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;