import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, AlertTriangle, Users, BarChart2, LogOut, Settings, Award, X } from 'lucide-react';

const Sidebar = ({ role, isOpen, setIsOpen }) => {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    navigate('/');
  };

  const getLinksForRole = () => {
    switch (role) {
      case 'officer':
        return [
          { path: '/officer/dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { path: '/officer/complaints', name: 'My Complaints', icon: <FileText size={20} /> },
          { path: '/officer/performance', name: 'Performance Score', icon: <Award size={20} /> },
          { path: '/officer/settings', name: 'Settings', icon: <Settings size={20} /> },
        ];
      case 'minister':
        return [
          { path: '/minister/dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { path: '/minister/department', name: 'Department Stats', icon: <BarChart2 size={20} /> },
          { path: '/minister/escalations', name: 'Escalated Cases', icon: <AlertTriangle size={20} /> },
          { path: '/minister/officers', name: 'Officer Performance', icon: <Users size={20} /> },
        ];
      case 'cm':
        return [
          { path: '/cm/dashboard', name: 'State Dashboard', icon: <LayoutDashboard size={20} /> },
          { path: '/cm/departments', name: 'Department Analytics', icon: <BarChart2 size={20} /> },
          { path: '/cm/alerts', name: 'Crisis Alerts', icon: <AlertTriangle size={20} /> },
          { path: '/cm/ministers', name: 'Minister Reviews', icon: <Users size={20} /> },
        ];
      default:
        return [];
    }
  };

  const links = getLinksForRole();

  const getRoleName = () => {
    switch (role) {
      case 'officer': return 'District Water Officer';
      case 'minister': return 'Minister for Water Resources';
      case 'cm': return 'Chief Minister';
      default: return 'Official';
    }
  };

  return (
    <aside className={`dashboard-sidebar ${isOpen ? 'dashboard-sidebar--open' : ''}`}>
      <div className="dashboard-sidebar__header flex-between items-start">
        <div>
          <div className="dashboard-sidebar__role">{role} Portal</div>
          <div className="dashboard-sidebar__name">{getRoleName()}</div>
        </div>
        <button 
          className="dashboard-sidebar__close" 
          onClick={() => setIsOpen(false)}
          aria-label="Close Sidebar"
        >
          <X size={24} />
        </button>
      </div>
      
      <nav className="dashboard-sidebar__nav">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`}
          >
            <span className="sidebar-link__icon">{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
        
        <div style={{ marginTop: '2rem' }}>
          <a href="/" className="sidebar-link" onClick={handleLogout}>
            <span className="sidebar-link__icon"><LogOut size={20} /></span>
            Secure Logout
          </a>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
