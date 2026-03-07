import "./nav.css";
import Logo from "../images/logo.png";
import { Link, NavLink } from "react-router-dom";
import SearchBar from "./SearchBar";
import { FaSearch } from "react-icons/fa";
import { useState } from "react";
import { MdMenu } from "react-icons/md";
import { MdClose } from "react-icons/md";

const Nav = ({ searchTerm, setSearchTerm }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="nav-container">
      <div className="nav-grid">
        <Link to="/" onClick={closeMenu}>
          <img src={Logo} alt="Site logo" className="logo" />
        </Link>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <NavLink to="/" className="nav-link" onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/movies" className="nav-link" onClick={closeMenu}>
              Movies
            </NavLink>
          </li>
          <li>
            <NavLink to="/series" className="nav-link" onClick={closeMenu}>
              Series
            </NavLink>
          </li>
          <li>
            <NavLink to="/favorites" className="nav-link" onClick={closeMenu}>
              Favorites
            </NavLink>
          </li>
        </ul>
        <div className="menu">
          <Link to="/search" className="search-link" onClick={closeMenu}>
            <FaSearch className="search-icon" />
          </Link>
          <button
            className="menu-button"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <MdClose /> : <MdMenu />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Nav;
