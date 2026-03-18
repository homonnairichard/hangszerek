import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand">
      <div className="container">
        <Link className="navbar-brand" to="/">HANGSZEREK</Link>

        <div className="navbar-nav">
          <Link className="nav-link" to="/">Hangszerek</Link>
          <Link className="nav-link" to="/uj-hangszer">Új hangszer</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
