import "./nav.css";
import Logo from "../images/logo.png";
import { Link, NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <div className="nav-container">
      <div className="nav-grid">
        <Link to="/">
          <img src={Logo} alt="Site logo" className="logo" />
        </Link>
        <ul className="nav-links">
          <li>
            <NavLink to="/" className="nav-link">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/movies" className="nav-link">
              Movies
            </NavLink>
          </li>
          <li>
            <NavLink to="/series" className="nav-link">
              Series
            </NavLink>
          </li>
          <li>
            <NavLink to="/favorites" className="nav-link">
              Favorites
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Nav;
