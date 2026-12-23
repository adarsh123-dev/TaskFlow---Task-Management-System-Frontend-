
import { useState } from 'react';

import {
  Pencil,
  Trash2,
  CalendarDays,
  CheckCircle,
  ArrowUpDown,
  Filter
} from 'lucide-react';

import '../styles/MyTasks.css';

function MyTasks({
  tasks = [],
  searchQuery = '',
  onEdit,
  onDelete,
  onStatusChange
}) {
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const formatStatus = (status) => {
    const normalizedStatus = status === 'PENDING' ? 'TODO' : status;

    const statusLabels = {
      TODO: 'To Do',
      IN_PROGRESS: 'In Progress',
      COMPLETED: 'Completed'
    };

    return statusLabels[normalizedStatus] || 'To Do';
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const filteredTasks = tasks
    .filter((task) =>
      (task.title || '')
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    )
    .filter((task) =>
      priorityFilter
        ? task.priority === priorityFilter
        : true
    )
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = {
          HIGH: 3,
          MEDIUM: 2,
          LOW: 1
        };

        return (
          (priorityOrder[b.priority] || 0) -
          (priorityOrder[a.priority] || 0)
        );
      }

      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return a.dueDate.localeCompare(b.dueDate);
      }

      if (sortBy === 'dueDateDesc') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return b.dueDate.localeCompare(a.dueDate);
      }

      if (sortBy === 'alphabetical') {
        return (a.title || '').localeCompare(b.title || '');
      }

      return b.id - a.id;
    });

  return (
    <div className="my-tasks-page">

      {/* Page heading */}
      <div className="tasks-header">
        <div>
          <h2>My Tasks</h2>
          <p>Manage and track all your tasks.</p>
        </div>

        <span className="task-count">
          {filteredTasks.length} Tasks
        </span>
      </div>

      {/* Filters and Sorting */}
      <div className="task-controls">

        <div className="task-control-group">
          <label htmlFor="priority-filter">
            <Filter size={16} />
            Priority
          </label>

          <select
            id="priority-filter"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="">All Priorities</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>

        <div className="task-control-group">
          <label htmlFor="sort-tasks">
            <ArrowUpDown size={16} />
            Sort By
          </label>

          <select
            id="sort-tasks"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="priority">Highest Priority</option>
            <option value="dueDate">Due Date (Earliest)</option>
            <option value="dueDateDesc">Due Date (Latest)</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>

      </div>

      {/* Task Cards */}
      {filteredTasks.length === 0 ? (
        <div className="empty-tasks">
          <div className="empty-tasks-icon">
            <CheckCircle size={32} />
          </div>

          <h3>No tasks found</h3>

          <p>
            {searchQuery || priorityFilter
              ? 'Try changing your search or filters.'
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

            const priority = task.priority || 'MEDIUM';

            return (
              <div className="task-card" key={task.id}>

                <div className="task-card-top">
                  <span
                    className={`priority-badge ${priority.toLowerCase()}`}
                  >
                    {priority}
                  </span>

                  <div className="task-actions">
                    <button
                      type="button"
                      className="edit-task-btn"
                      onClick={() => onEdit(task)}
                      title="Edit Task"
                      aria-label={`Edit ${task.title}`}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      className="delete-task-btn"
                      onClick={() => onDelete(task.id)}
                      title="Delete Task"
                      aria-label={`Delete ${task.title}`}
                    >
                      <Trash2 size={17} />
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
                  <span>{formatDate(task.dueDate)}</span>
                </div>

                <div className="task-status-section">
                  <label htmlFor={`status-${task.id}`}>
                    Status
                  </label>

                  <select
                    id={`status-${task.id}`}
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
