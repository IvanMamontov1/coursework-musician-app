import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

interface Props {
  isAuth: boolean;
  username: string;
  onLogout: () => void;
}

const Navbar: React.FC<Props> = ({ isAuth, username, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="app-navbar">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">

          {/* Brand */}
          <Link className="navbar-brand text-decoration-none" to="/" onClick={() => setMenuOpen(false)}>
            <div className="brand-icon">♪</div>
            Музыкант
          </Link>

          {/* Desktop nav */}
          <div className="d-none d-md-flex align-items-center gap-1">
            <Link
              className={`nav-link${isActive('/') ? ' active' : ''}`}
              to="/"
            >
              Каталог
            </Link>
            {isAuth && (
              <Link
                className={`nav-link${isActive('/add') ? ' active' : ''}`}
                to="/add"
              >
                + Добавить
              </Link>
            )}
          </div>

          {/* Right side */}
          <div className="d-none d-md-flex align-items-center gap-2">
            {isAuth ? (
              <>
                <span className="navbar-user-badge">👤 {username}</span>
                <button className="btn-navbar-logout" onClick={handleLogout}>
                  Выйти
                </button>
              </>
            ) : (
              <Link className="btn-navbar-login" to="/login">
                Войти
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="d-md-none btn-ghost"
            style={{ border: '1px solid rgba(255,255,255,.3)', color: '#fff', background: 'transparent' }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Меню"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="d-md-none mt-3 pb-2 border-top border-white border-opacity-10">
            <div className="pt-2 d-flex flex-column gap-1">
              <Link className="nav-link" to="/" onClick={() => setMenuOpen(false)}>
                Каталог
              </Link>
              {isAuth && (
                <Link className="nav-link" to="/add" onClick={() => setMenuOpen(false)}>
                  + Добавить музыканта
                </Link>
              )}
              <div className="mt-2 pt-2 border-top border-white border-opacity-10 d-flex align-items-center gap-2">
                {isAuth ? (
                  <>
                    <span className="navbar-user-badge">👤 {username}</span>
                    <button className="btn-navbar-logout" onClick={handleLogout}>
                      Выйти
                    </button>
                  </>
                ) : (
                  <Link className="btn-navbar-login" to="/login" onClick={() => setMenuOpen(false)}>
                    Войти
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
