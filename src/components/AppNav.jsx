import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useEffect, useState } from 'react';
import { getCurrentUser, logout, onAuthChange } from '../services/AuthService';

function AppNav() {
  const [user, setUser] = useState(getCurrentUser());
  useEffect(() => onAuthChange(setUser), []);
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <i className="bi bi-shield-fill-exclamation text-danger"></i>
          <span>D-Prep</span>
        </Link>

        {/* Mobile Toggle */}
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          {/* Main Navigation */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 px-2">
            <li className="nav-item">
              <NavLink className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-pill transition-all" to="/learn">
                <i className="bi bi-mortarboard"></i>
                <span>Learn</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-pill transition-all" to="/alerts">
                <i className="bi bi-broadcast"></i>
                <span>Alerts</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-pill transition-all" to="/drills">
                <i className="bi bi-joystick"></i>
                <span>Drills</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-pill transition-all" to="/leaderboard">
                <i className="bi bi-trophy"></i>
                <span>Leaderboard</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-pill transition-all" to="/emergency">
                <i className="bi bi-telephone"></i>
                <span>Emergency</span>
              </NavLink>
            </li>
            {user?.role === 'admin' && (
              <li className="nav-item">
                <NavLink className="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-pill transition-all" to="/admin">
                  <i className="bi bi-speedometer2"></i>
                  <span>Admin</span>
                </NavLink>
              </li>
            )}
          </ul>

          {/* Right Side Actions */}
          <div className="d-flex align-items-center gap-3">
            {user ? (
              <>
                {/* User Profile Info */}
                <div className="d-flex align-items-center gap-2 px-3 py-2 bg-light rounded-pill">
                  <div className="d-flex align-items-center justify-content-center rounded-circle bg-primary text-white" style={{width: '32px', height: '32px'}}>
                    <i className="bi bi-person-fill small"></i>
                  </div>
                  <div className="d-flex flex-column">
                    <span className="small fw-semibold text-dark">{user.name}</span>
                    <span className="small text-muted text-capitalize">{user.role}</span>
                  </div>
                </div>
                <button className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2" onClick={() => logout()}>
                  <i className="bi bi-box-arrow-right"></i>
                  <span className="d-none d-md-inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn-outline-primary btn-sm px-3">
                  <i className="bi bi-box-arrow-in-right me-1"></i>
                  Login
                </NavLink>
                <NavLink to="/signup" className="btn btn-primary btn-sm px-3">
                  <i className="bi bi-person-plus me-1"></i>
                  Sign up
                </NavLink>
              </>
            )}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default AppNav;


