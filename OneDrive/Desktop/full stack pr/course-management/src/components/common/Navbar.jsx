import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, isEducator, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📚</span>
          <span className="brand-text">CourseHub</span>
        </Link>

        {isAuthenticated && (
          <div className="navbar-links">
            {isEducator ? (
              <Link to="/educator/dashboard" className="nav-link">
                Dashboard
              </Link>
            ) : (
              <Link to="/student/dashboard" className="nav-link">
                Dashboard
              </Link>
            )}
            <Link to="/courses" className="nav-link">
              Courses
            </Link>
          </div>
        )}

        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="user-menu">
              <div className="user-info">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="user-avatar"
                />
                <span className="user-name">{user?.name}</span>
                <span className="user-role">{user?.role}</span>
              </div>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-link btn-nav">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
