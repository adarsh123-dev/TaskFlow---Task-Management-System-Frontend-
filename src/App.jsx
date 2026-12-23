
import { useState, useEffect } from 'react';

import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import MyTasks from './pages/MyTasks';
import Login from './pages/Login';
import Register from './pages/Register';
import TaskModal from './components/tasks/TaskModal';

import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask
} from './services/taskService';

const normalizeTask = (task) => ({
  ...task,
  status: task.status === 'PENDING' ? 'TODO' : task.status
});

function App() {
  const [authPage, setAuthPage] = useState('login');

  const [user, setUser] = useState(() => {
    const token = sessionStorage.getItem('token');
    const savedUser = sessionStorage.getItem('user');

    if (!token || !savedUser) {
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
      return null;
    }

    try {
      return JSON.parse(savedUser);
    } catch {
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
      return null;
    }
  });

  const [activePage, setActivePage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch tasks with backend filters
  const fetchTasks = async (filters = {}) => {
    try {
      setLoading(true);
      setError('');

      const data = await getAllTasks(filters);

      setTasks(
        Array.isArray(data) ? data.map(normalizeTask) : []
      );
    } catch (err) {
      setError(err.message || 'Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  // Load tasks when user or filters change
  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }

    const filters = {
      keyword: searchQuery,
      status: activePage === 'completed'
        ? 'COMPLETED'
        : activePage === 'tasks'
          ? statusFilter
          : ''
    };

    fetchTasks(filters);
  }, [user, searchQuery, statusFilter, activePage]);

  // Login
  const handleLogin = (data) => {
    const loggedInUser = {
      name: data.name,
      email: data.email
    };

    sessionStorage.setItem('token', data.token);
    sessionStorage.setItem('user', JSON.stringify(loggedInUser));

    setUser(loggedInUser);
    setActivePage('dashboard');
  };

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');

    setUser(null);
    setAuthPage('login');
    setActivePage('dashboard');
    setSearchQuery('');
    setStatusFilter('');
    setShowTaskModal(false);
    setEditingTask(null);
    setTasks([]);
    setError('');
  };

  // Create task modal
  const handleCreateTask = () => {
    setEditingTask(null);
    setShowTaskModal(true);
  };

  // Edit task modal
  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setShowTaskModal(false);
    setEditingTask(null);
  };

  // Create or update task
  const handleSaveTask = async (formData) => {
    try {
      setError('');

      const taskData = {
        ...formData,
        status:
          formData.status === 'PENDING'
            ? 'TODO'
            : formData.status || 'TODO'
      };

      if (editingTask) {
        await updateTask(editingTask.id, taskData);
      } else {
        await createTask(taskData);
      }

      handleCloseModal();
      setActivePage('tasks');
      setSearchQuery('');
      setStatusFilter('');

      await fetchTasks({});
    } catch (err) {
      setError(err.message || 'Failed to save task.');
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    );

    if (!confirmed) return;

    try {
      setError('');

      await deleteTask(id);

      await fetchTasks({
        keyword: searchQuery,
        status: activePage === 'completed'
          ? 'COMPLETED'
          : activePage === 'tasks'
            ? statusFilter
            : ''
      });
    } catch (err) {
      setError(err.message || 'Failed to delete task.');
    }
  };

  // Update task status
  const handleStatusChange = async (id, status) => {
    try {
      setError('');

      const task = tasks.find((item) => item.id === id);

      if (!task) return;

      const updatedTask = {
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: status === 'PENDING' ? 'TODO' : status,
        dueDate: task.dueDate
      };

      await updateTask(id, updatedTask);

      await fetchTasks({
        keyword: searchQuery,
        status: activePage === 'completed'
          ? 'COMPLETED'
          : activePage === 'tasks'
            ? statusFilter
            : ''
      });
    } catch (err) {
      setError(err.message || 'Failed to update task status.');
    }
  };

  // Sidebar navigation
  const handleNavigate = (page) => {
    if (page === 'logout') {
      handleLogout();
      return;
    }

    setActivePage(page);
    setSearchQuery('');
    setStatusFilter('');
  };

  // Authentication pages
  if (!user) {
    if (authPage === 'register') {
      return (
        <Register
          onLogin={handleLogin}
          onRegister={() => setAuthPage('login')}
        />
      );
    }

    return (
      <Login
        onLogin={handleLogin}
        onRegister={() => setAuthPage('register')}
      />
    );
  }

  const pageTitles = {
    dashboard: 'Dashboard',
    tasks: 'My Tasks',
    completed: 'Completed Tasks',
    settings: 'Settings'
  };

  return (
    <AppLayout
      activePage={activePage}
      onNavigate={handleNavigate}
      title={pageTitles[activePage]}
      subtitle={`Welcome, ${user.name}`}
      onSearch={setSearchQuery}
      onCreateTask={handleCreateTask}
      user={user}
    >
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading-message">
          Loading tasks...
        </div>
      ) : (
        <>
          {activePage === 'dashboard' && (
            <Dashboard
              tasks={tasks}
              onNavigate={handleNavigate}
              onCreateTask={handleCreateTask}
            />
          )}

          {activePage === 'tasks' && (
            <>
              <div className="task-filter">
                <label htmlFor="status-filter">
                  Filter by status
                </label>

                <select
                  id="status-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Tasks</option>
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>

              <MyTasks
                tasks={tasks}
                searchQuery=""
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
              />
            </>
          )}

          {activePage === 'completed' && (
            <MyTasks
              tasks={tasks}
              searchQuery=""
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          )}

          {activePage === 'settings' && (
            <div>
              <h2>Account Settings</h2>
              <p>Name: {user.name}</p>
              <p>Email: {user.email}</p>
            </div>
          )}
        </>
      )}

      {showTaskModal && (
        <TaskModal
          task={editingTask}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
        />
      )}
    </AppLayout>
  );
}

export default App;
