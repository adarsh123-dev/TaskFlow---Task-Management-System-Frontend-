
import {
  LayoutDashboard,
  CheckSquare,
  CircleCheck,
  Settings,
  LogOut,
  ListTodo
} from 'lucide-react';

import '../../styles/Sidebar.css';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'My Tasks', icon: CheckSquare },
  { id: 'completed', label: 'Completed', icon: CircleCheck }
];

function Sidebar({ activePage, onNavigate, user }) {
  const userName = user?.name || 'User';
  const firstLetter = userName.charAt(0).toUpperCase();

  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <ListTodo size={25} />
        </div>
        <div>
          <h2>TaskFlow</h2>
          <span>PRODUCTIVITY WORKSPACE</span>
        </div>
      </div>

      {/* Workspace Navigation */}
      <div className="sidebar-section">
        <p className="sidebar-heading">WORKSPACE</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-link ${
                  activePage === item.id ? 'active' : ''
                }`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>

                {activePage === item.id && (
                  <span className="active-indicator" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Preferences */}
      <div className="sidebar-section">
        <p className="sidebar-heading">PREFERENCES</p>

        <button
          type="button"
          className={`sidebar-link ${
            activePage === 'settings' ? 'active' : ''
          }`}
          onClick={() => onNavigate('settings')}
        >
          <Settings size={20} />
          <span>Settings</span>

          {activePage === 'settings' && (
            <span className="active-indicator" />
          )}
        </button>
      </div>

      {/* Profile */}
      <div className="sidebar-footer">
        <div className="sidebar-avatar">
          {firstLetter}
        </div>

        <div className="sidebar-profile">
          <strong>{userName}</strong>
          <small>Personal Workspace</small>
        </div>

        <button
          type="button"
          className="sidebar-logout"
          title="Logout"
          aria-label="Logout"
          onClick={() => onNavigate('logout')}
        >
          <LogOut size={18} />
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
