
import {
  ListTodo,
  Clock,
  Loader,
  CheckCircle,
  Plus,
  AlertTriangle,
  Flame
} from 'lucide-react';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import '../styles/Dashboard.css';

function Dashboard({ tasks = [], onNavigate, onCreateTask }) {
  const today = new Date().toISOString().split('T')[0];

  const total = tasks.length;

  const pending = tasks.filter(
    (task) => task.status === 'TODO' || task.status === 'PENDING'
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === 'IN_PROGRESS'
  ).length;

  const completed = tasks.filter(
    (task) => task.status === 'COMPLETED'
  ).length;

  const highPriority = tasks.filter(
    (task) => task.priority === 'HIGH'
  ).length;

  const overdue = tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate < today &&
      task.status !== 'COMPLETED'
  ).length;

  const progress = total
    ? Math.round((completed / total) * 100)
    : 0;

  const stats = [
    {
      label: 'Total Tasks',
      value: total,
      icon: ListTodo,
      color: '#635bdb'
    },
    {
      label: 'To Do',
      value: pending,
      icon: Clock,
      color: '#f59e0b'
    },
    {
      label: 'In Progress',
      value: inProgress,
      icon: Loader,
      color: '#3b82f6'
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCircle,
      color: '#16a34a'
    },
    {
      label: 'High Priority',
      value: highPriority,
      icon: Flame,
      color: '#ef4444'
    },
    {
      label: 'Overdue Tasks',
      value: overdue,
      icon: AlertTriangle,
      color: '#dc2626'
    }
  ];

  const chartData = stats.slice(1, 4).filter(
    (item) => item.value > 0
  );

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <h2>Dashboard</h2>
          <p>Track your tasks and overall progress.</p>
        </div>

        <button
          className="dashboard-create-btn"
          onClick={onCreateTask}
        >
          <Plus size={18} />
          New Task
        </button>
      </div>

      <div className="dashboard-stats">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div className="stat-card" key={label}>
            <div
              className="stat-icon"
              style={{ color, background: `${color}18` }}
            >
              <Icon size={24} />
            </div>

            <div>
              <p>{label}</p>
              <h3>{value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-panels">
        <section className="dashboard-panel">
          <h3>Task Distribution</h3>

          {total > 0 ? (
            chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={3}
                  >
                    {chartData.map((item) => (
                      <Cell
                        key={item.label}
                        fill={item.color}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p>No task distribution available.</p>
            )
          ) : (
            <p>No tasks available.</p>
          )}

          <div className="chart-legend">
            {stats.slice(1, 4).map((item) => (
              <span key={item.label}>
                <i style={{ background: item.color }} />
                {item.label}
              </span>
            ))}
          </div>
        </section>

        <section className="dashboard-panel">
          <h3>Overall Progress</h3>

          <div className="progress-number">
            {progress}%
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>
            {completed} of {total} tasks completed
          </p>
        </section>
      </div>

      <section className="dashboard-panel recent-tasks">
        <div className="recent-heading">
          <h3>Recent Tasks</h3>

          <button onClick={() => onNavigate('tasks')}>
            View All
          </button>
        </div>

        {tasks.length === 0 && (
          <p>No tasks found.</p>
        )}

        {tasks.slice(0, 5).map((task) => (
          <div className="recent-task" key={task.id}>
            <div>
              <strong>{task.title}</strong>
              <p>{task.dueDate || 'No due date'}</p>
            </div>

            <span>
              {task.status.replaceAll('_', ' ')}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Dashboard;
