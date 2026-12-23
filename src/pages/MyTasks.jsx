
import {
  Pencil,
  Trash2,
  CalendarDays,
  CheckCircle
} from 'lucide-react';

import '../styles/MyTasks.css';

function MyTasks({
  tasks = [],
  searchQuery = '',
  onEdit,
  onDelete,
  onStatusChange
}) {
  const filteredTasks = tasks.filter((task) =>
    (task.title || '')
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const formatStatus = (status) => {
    return (status || 'TODO')
      .replaceAll('_', ' ');
  };

  return (
    <div className="my-tasks-page">
      <div className="tasks-header">
        <h2>My Tasks</h2>
        <p>Manage and track all your tasks.</p>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-tasks">
          <h3>No tasks found</h3>
          <p>
            {searchQuery
              ? 'Try searching with a different keyword.'
              : 'Create a new task to get started.'}
          </p>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => {
            const status =
              task.status === 'PENDING'
                ? 'TODO'
                : task.status || 'TODO';

            return (
              <div className="task-card" key={task.id}>
                <div className="task-card-top">
                  <span
                    className={`priority-badge ${(task.priority || 'MEDIUM').toLowerCase()}`}
                  >
                    {task.priority || 'MEDIUM'}
                  </span>

                  <div className="task-actions">
                    <button
                      className="edit-task-btn"
                      onClick={() => onEdit(task)}
                      title="Edit Task"
                      aria-label="Edit task"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      className="delete-task-btn"
                      onClick={() => onDelete(task.id)}
                      title="Delete Task"
                      aria-label="Delete task"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <h3 className="task-title">
                  {task.title}
                </h3>

                <p className="task-description">
                  {task.description || 'No description provided.'}
                </p>

                <div className="task-date">
                  <CalendarDays size={16} />
                  <span>{task.dueDate || 'No due date'}</span>
                </div>

                <div className="task-status-section">
                  <label>Status</label>

                  <select
                    className="status-select"
                    value={status}
                    onChange={(e) =>
                      onStatusChange(task.id, e.target.value)
                    }
                  >
                    <option value="TODO">To Do</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>

                {status === 'COMPLETED' && (
                  <div className="completed-label">
                    <CheckCircle size={16} />
                    Task Completed
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyTasks;
