
import { Search, Bell, Plus } from 'lucide-react';

import '../../styles/Topbar.css';

function Topbar({ title, subtitle, onSearch, onCreateTask }) {
  return (
    <header className="topbar">

      {/* Page title */}
      <div className="topbar-title">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>

      {/* Topbar actions */}
      <div className="topbar-actions">

        {/* Search */}
        <div className="topbar-search">
          <Search size={18} aria-hidden="true" />

          <input
            type="search"
            placeholder="Search tasks..."
            aria-label="Search tasks"
            onChange={(event) => onSearch?.(event.target.value)}
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="topbar-notification"
          aria-label="Notifications"
          title="Notifications coming soon"
          disabled
        >
          <Bell size={20} aria-hidden="true" />
        </button>

        {/* Create task */}
        <button
          type="button"
          className="topbar-create"
          onClick={onCreateTask}
        >
          <Plus size={19} aria-hidden="true" />
          <span>New Task</span>
        </button>

      </div>
    </header>
  );
}

export default Topbar;
