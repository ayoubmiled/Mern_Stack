import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '../context/ThemeContext';
import { logout } from '../redux/authSlice';

// Helper: highlight the active tab automatically ([S7] NavLink isActive)
const linkClass = ({ isActive }) => 'nav-link' + (isActive ? ' active' : '');

// Merged Navbar: [S7] NavLink navigation + [S6] theme toggle & cart badge
// + [S8] session display and Redux logout
export default function Navbar() {
  const { theme, toggleTheme } = useTheme(); // [S6] useContext
  const totalCount = useSelector((s) => s.cart.totalCount); // [S6] surgical selector
  const user = useSelector((s) => s.auth.user); // [S8] session
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout()); // [S8] resets Redux + clears localStorage
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="nav-brand">
        <h2>
          Polytech Portal <span className="badge-mern">MERN S1-S8</span>
        </h2>
      </div>

      <nav className="nav-links">
        {/* "end" prevents Home from staying active on /articles */}
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/articles" className={linkClass}>
          Articles (API)
        </NavLink>
        <NavLink to="/shop" className={linkClass}>
          Shop (Redux)
        </NavLink>
        <NavLink to="/counter" className={linkClass}>
          Counter (Hooks)
        </NavLink>
        {/* [S8] the link disappears for guests, but the route itself stays
            guarded by <ProtectedRoute> - never trust the client */}
        {user && (
          <NavLink to="/nouveau" className={linkClass}>
            + Publish
          </NavLink>
        )}
      </nav>

      <div className="nav-actions">
        <button className="btn-theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
        <div className="cart-badge" title="Items in the Redux cart">
          {totalCount}
        </div>
        {user ? (
          <button className="btn btn-small" onClick={handleLogout}>
            Logout ({user.name})
          </button>
        ) : (
          <NavLink to="/login" className="nav-link">
            Login
          </NavLink>
        )}
      </div>
    </header>
  );
}
