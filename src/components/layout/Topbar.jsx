
import { Search, Bell, Plus } from 'lucide-react'
import '../../styles/Topbar.css'

function Topbar({ title, subtitle, onSearch, onCreateTask }) {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search tasks..."
            aria-label="Search tasks"
            onChange={(event) => onSearch(event.target.value)}
          />
        </div>

        <button
          type="button"
          className="topbar-notification"
          aria-label="Notifications"
          disabled
        >
          <Bell size={20} />
        </button>

        <button
          type="button"
          className="topbar-create"
          onClick={onCreateTask}
        >
          <Plus size={19} />
          New Task
        </button>
      </div>
    </header>
  )
}

export default Topbar
