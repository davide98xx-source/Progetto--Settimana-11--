import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="text-center mt-5">
    <h1>404</h1>
    <p className="text-secondary">Questa pagina non esiste.</p>
    <Link to="/" className="btn btn-success rounded-pill px-4">Torna alla Home</Link>
  </div>
);

export default NotFound;