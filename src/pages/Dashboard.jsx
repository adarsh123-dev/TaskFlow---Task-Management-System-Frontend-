
import { useEffect, useState } from 'react';

import {
  ListTodo,
  Clock,
  Loader,
  CheckCircle,
  Plus,
  AlertTriangle,
  Flame,
  CalendarDays,
  Quote,
  Sparkles
} from 'lucide-react';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import { getDailyQuote } from '../services/quoteService';

import '../styles/Dashboard.css';

function Dashboard({ tasks = [], onNavigate, onCreateTask }) {
  const [dailyQuote, setDailyQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchQuote = async () => {
      try {
        setQuoteLoading(true);
        setQuoteError('');

        const quote = await getDailyQuote();

        if (isMounted) {
          setDailyQuote(quote);
        }
      } catch (error) {
        if (isMounted) {
          setQuoteError(
            error.message || 'Unable to load the daily quote.'
          );
        }
      } finally {
        if (isMounted) {
          setQuoteLoading(false);
        }
      }
    };

    fetchQuote();

    return () => {
      isMounted = false;
    };
  }, []);

  const today = new Date().toLocaleDateString('en-CA');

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

  const dueToday = tasks.filter(
    (task) =>
      task.dueDate === today &&
      task.status !== 'COMPLETED'
  ).length;

  const upcoming = tasks
    .filter(
      (task) =>
        task.dueDate &&
        task.dueDate > today &&
        task.status !== 'COMPLETED'
    )
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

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
    },
    {
      label: 'Due Today',
      value: dueToday,
      icon: CalendarDays,
      color: '#0891b2'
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

      {/* Quote of the Day */}
      <section className="dashboard-panel quote-card">
        <div className="quote-card-heading">
          <div className="quote-title">
            <div className="quote-icon">
              <Quote size={22} />
            </div>

            <div>
              <h3>Quote of the Day</h3>
              <p>A little inspiration for your day</p>
            </div>
          </div>

          <Sparkles className="quote-sparkle" size={22} />
        </div>

        {quoteLoading ? (
          <div className="quote-loading">
            <Loader size={20} className="quote-spinner" />
            <span>Loading today's inspiration...</span>
          </div>
        ) : quoteError ? (
          <div className="quote-error">
            <p>{quoteError}</p>
          </div>
        ) : dailyQuote ? (
          <div className="quote-content">
            <blockquote>
              "{dailyQuote.quote}"
            </blockquote>

            <div className="quote-author">
              <strong>— {dailyQuote.author}</strong>

              {dailyQuote.category && (
                <span className="quote-category">
                  {dailyQuote.category}
                </span>
              )}
            </div>

            <a
              className="quote-attribution"
              href={dailyQuote.url || 'https://quotely.lol'}
              target="_blank"
              rel="noopener noreferrer"
            >
              Powered by Quotely
            </a>
          </div>
        ) : null}
      </section>

      {/* Statistics */}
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

      {/* Charts and Progress */}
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

      {/* Tasks Due Today */}
      <section className="dashboard-panel">
        <h3>Tasks Due Today</h3>

        {dueToday === 0 ? (
          <p>No tasks due today. You're all caught up!</p>
        ) : (
          tasks
            .filter(
              (task) =>
                task.dueDate === today &&
                task.status !== 'COMPLETED'
            )
            .map((task) => (
              <div className="recent-task" key={task.id}>
                <div>
                  <strong>{task.title}</strong>
                  <p>{task.status.replaceAll('_', ' ')}</p>
                </div>
                <span>{task.priority}</span>
              </div>
            ))
        )}
      </section>

      {/* Upcoming Tasks */}
      <section className="dashboard-panel">
        <div className="recent-heading">
          <h3>Upcoming Tasks</h3>

          <button onClick={() => onNavigate('tasks')}>
            View All
          </button>
        </div>

        {upcoming.length === 0 ? (
          <p>No upcoming tasks.</p>
        ) : (
          upcoming.map((task) => (
            <div className="recent-task" key={task.id}>
              <div>
                <strong>{task.title}</strong>
                <p>Due: {task.dueDate}</p>
              </div>

              <span>
                {task.status.replaceAll('_', ' ')}
              </span>
            </div>
          ))
        )}
      </section>

      {/* Recent Tasks */}
      <section className="dashboard-panel recent-tasks">
        <div className="recent-heading">
          <h3>Recent Tasks</h3>

          <button onClick={() => onNavigate('tasks')}>
            View All
          </button>
        </div>

        {tasks.length === 0 ? (
          <p>No tasks found.</p>
        ) : (
          tasks.slice(0, 5).map((task) => (
            <div className="recent-task" key={task.id}>
              <div>
                <strong>{task.title}</strong>
                <p>{task.dueDate || 'No due date'}</p>
              </div>

              <span>
                {task.status.replaceAll('_', ' ')}
              </span>
            </div>
          ))
        )}
      </section>

    </div>
  );
}

export default Dashboard;
