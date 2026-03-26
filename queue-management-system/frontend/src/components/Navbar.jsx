import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, isAuth, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  const handleLogout = () => { logout(); navigate("/login"); };
  const active = (path) => location.pathname === path ? "active" : "";

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🎫</span>
          <span className="brand-text">QueueMS</span>
        </Link>

        <ul className="navbar-links">
          <li><Link to="/" className={active("/")}>Home</Link></li>
          {isAuth && (
            <>
              <li><Link to="/book"     className={active("/book")}>Book Token</Link></li>
              <li><Link to="/my-queue" className={active("/my-queue")}>My Queue</Link></li>
              {user?.role === "admin" && (
                <li><Link to="/admin" className={active("/admin")}>📊 Admin</Link></li>
              )}
            </>
          )}
        </ul>

        <div className="navbar-actions">
          {isAuth ? (
            <>
              <span className="navbar-user">👋 {user?.name?.split(" ")[0]}</span>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
