
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="main-navbar">
      <Link to="/" className="nav-logo">
        TravelBharat
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/states">States</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/search">Search</Link>
        <Link to="/admin/login">Admin Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
