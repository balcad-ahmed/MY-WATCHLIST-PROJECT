import { NavLink } from "react-router-dom";

function NavBar({ theme, onToggleTheme }) {
  const isLight = theme === "light";

  return (
    <nav className="navbar">
      <h2>My Watchlist</h2>

      <div className="links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/add">Add Movie</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>

      <button className="theme-toggle" onClick={onToggleTheme}>
        {isLight ? "🌙 Dark mode" : "☀️ Light mode"}
      </button>
    </nav>
  );
}

export default NavBar;
