import { NavLink } from "react-router-dom";
function NavBar() {
  return (
    <nav className="navbar">
      <h2>My Watchlist</h2>
      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/add">Add Movie</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default NavBar;
