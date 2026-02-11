import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navBar" aria-label="Primary">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "navBar__link isActive" : "navBar__link")}>
        Home
      </NavLink>

      <NavLink to="/add" className={({ isActive }) => (isActive ? "navBar__link isActive" : "navBar__link")}>
        Add Profile
      </NavLink>

      <NavLink to="/other" className={({ isActive }) => (isActive ? "navBar__link isActive" : "navBar__link")}>
        Other Profiles
      </NavLink>

      <NavLink to="/about" className={({ isActive }) => (isActive ? "navBar__link isActive" : "navBar__link")}>
        About
      </NavLink>
    </nav>
  );
}