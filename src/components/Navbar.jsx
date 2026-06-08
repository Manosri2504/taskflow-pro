import { Link } from "react-router-dom";

import { useContext }
from "react";

import { ThemeContext }
from "../context/ThemeContext";

const Navbar = () => {

  const {
    theme,
    toggleTheme
  } = useContext(ThemeContext);

  return (
    <nav className="navbar">

      <h2>TaskFlow Pro</h2>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/projects">
          Projects
        </Link>

        <Link to="/about">
          About
        </Link>

        <Link to="/contact">
          Contact
        </Link>

        <Link to="/profile">
          Profile
        </Link>

        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          {theme === "light"
            ? "🌙 Dark"
            : "☀️ Light"}
        </button>

      </div>

    </nav>
  );
};

export default Navbar;