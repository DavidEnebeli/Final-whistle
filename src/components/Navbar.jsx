import { NavLink } from "react-router-dom";

function Navbar() {
  const getNavLinkClass = ({ isActive }) => {
    return isActive ? "nav-link active" : "nav-link";
  };

  return (
    <header className="site-header">
      <nav className="navbar page-container" aria-label="Main navigation">
        <NavLink className="brand" to="/">
          <span className="brand-icon">FW</span>

          <span className="brand-text">
            <strong>Final Whistle</strong>
            <small>Football Community</small>
          </span>
        </NavLink>

        <div className="nav-links">
          <NavLink className={getNavLinkClass} to="/" end>
            Home
          </NavLink>

          <NavLink className={getNavLinkClass} to="/create">
            Create Post
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;