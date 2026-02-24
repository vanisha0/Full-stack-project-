import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const { isEducator } = useAuth();

  const educatorLinks = [
    { path: '/educator/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/courses', label: 'My Courses', icon: '📚' },
    { path: '/create-course', label: 'Create Course', icon: '➕' },
    { path: '/educator/assignments', label: 'Assignments', icon: '📝' },
  ];

  const studentLinks = [
    { path: '/student/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/courses', label: 'Browse Courses', icon: '🔍' },
    { path: '/student/my-courses', label: 'My Courses', icon: '📚' },
    { path: '/student/assignments', label: 'Assignments', icon: '📝' },
  ];

  const links = isEducator ? educatorLinks : studentLinks;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>{isEducator ? 'Educator' : 'Student'}</h3>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`sidebar-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{link.icon}</span>
            <span className="sidebar-label">{link.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
