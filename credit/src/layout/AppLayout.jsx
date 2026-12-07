import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import './AppLayout.css';

function AppLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-layout">
      <header className="app-header">
        <nav className="app-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
          >
            Головна
          </NavLink>
          <NavLink
            to="/traffic-light"
            className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
          >
            Світлофор
          </NavLink>
          <NavLink
            to="/stats"
            className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
          >
            Статистика
          </NavLink>

          {isAuthenticated && (
            <NavLink
              to="/f1-traffic-light"
              className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
            >
              Світлофор F1
            </NavLink>
          )}
        </nav>

        <div className="auth-controls">
          {isAuthenticated ? (
            <>
              <span className="auth-user">{user.name}</span>
              <button type="button" className="stats-bar__btn" onClick={handleLogout}>
                Вийти
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
            >
              Увійти
            </NavLink>
          )}
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;