
import { useState } from 'react';

import {
  X,
  ListTodo,
  AlignLeft,
  Flag,
  CalendarDays,
  CircleDot,
  AlertCircle
} from 'lucide-react';

import '../../styles/TaskModal.css';

function TaskModal({ onClose, onSave, task = null }) {
  const [form, setForm] = useState({
    title: task?.title ?? '',
    description: task?.description ?? '',
    priority: task?.priority ?? 'MEDIUM',
    status: task?.status === 'PENDING'
      ? 'TODO'
      : task?.status ?? 'TODO',
    dueDate: task?.dueDate ?? ''
  });

  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    if (name === 'title' && value.trim()) {
      setError('');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    if (form.title.trim().length < 3) {
      setError('Task title must contain at least 3 characters.');
      return;
    }

    onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim()
    });
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >

        {/* Modal Header */}
        <div className="modal-header">

          <div className="modal-heading">
            <div className="modal-heading-icon">
              <ListTodo size={21} />
            </div>

            <div>
              <h2 id="modal-title">
                {task ? 'Edit Task' : 'Create New Task'}
              </h2>

              <p>
                {task
                  ? 'Update your task details below.'
                  : 'Fill in the details to create a new task.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={20} />
          </button>

        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="task-form">

          {/* Title */}
          <div className="modal-field">
            <label htmlFor="task-title">
              <ListTodo size={16} />
              Task Title
              <span className="required-mark">*</span>
            </label>

            <input
              id="task-title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              maxLength={150}
              required
              autoFocus
            />

            <span className="field-hint">
              {form.title.length}/150 characters
            </span>
          </div>

          {/* Description */}
          <div className="modal-field">
            <label htmlFor="task-description">
              <AlignLeft size={16} />
              Description
            </label>

            <textarea
              id="task-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Add more details about this task..."
              rows={4}
              maxLength={2000}
            />

            <span className="field-hint">
              {form.description.length}/2000 characters
            </span>
          </div>

          {/* Priority and Status */}
          <div className="form-row">

            <div className="modal-field">
              <label htmlFor="task-priority">
                <Flag size={16} />
                Priority
              </label>

              <select
                id="task-priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>

            <div className="modal-field">
              <label htmlFor="task-status">
                <CircleDot size={16} />
                Status
              </label>

              <select
                id="task-status"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

          </div>

          {/* Due Date */}
          <div className="modal-field">
            <label htmlFor="task-due-date">
              <CalendarDays size={16} />
              Due Date
            </label>

            <input
              id="task-due-date"
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="modal-error" role="alert">
              <AlertCircle size={17} />
              {error}
            </div>
          )}

          {/* Modal Actions */}
          <div className="modal-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              {task ? 'Update Task' : 'Create Task'}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default TaskModal;
