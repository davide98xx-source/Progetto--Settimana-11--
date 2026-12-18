import { NavLink } from "react-router-dom";
import { Badge } from "react-bootstrap";
import SearchForm from "./SearchForm";

const Sidebar = () => (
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
        <Badge pill bg="success" className="ms-auto">0</Badge>
      </NavLink>
    </nav>
  </aside>
);

export default Sidebar;