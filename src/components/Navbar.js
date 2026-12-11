import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar({ mode, toggleMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">iNotebook</Link>
        <button className="navbar-toggler" type="button"
          data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} to="/about">About</Link>
            </li>
          </ul>

          {/* Dark mode switch */}
          <div className="form-check form-switch text-light me-3 mb-2 mb-lg-0">
            <input className="form-check-input" type="checkbox" role="switch"
              id="themeSwitch" checked={mode === 'dark'} onChange={toggleMode} />
            <label className="form-check-label" htmlFor="themeSwitch">
              {mode === 'dark' ? 'Dark' : 'Light'}
            </label>
          </div>

          {isLoggedIn ? (
            <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
          ) : (
            <div>
              <Link className="btn btn-outline-light mx-1" to="/login">Login</Link>
              <Link className="btn btn-light mx-1" to="/signup">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}