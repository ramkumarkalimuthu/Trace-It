import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="app-navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo" aria-label="TraceIt home">
          <span className="navbar-logo-icon" aria-hidden="true">🔎</span>
          <span>Trace<span className="navbar-logo-accent">It</span></span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>Discover</NavLink>

          {user ? (
            <>
              <NavLink to="/report">Report Item</NavLink>
              <NavLink to="/my-reports">My Reports</NavLink>
              <NavLink to="/profile">Profile</NavLink>
              <button className="navbar-logout" type="button" onClick={handleLogout}>
                Logout ({user.name || user.username})
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;