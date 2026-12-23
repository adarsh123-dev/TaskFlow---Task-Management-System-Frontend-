
import Sidebar from './Sidebar';
import Topbar from './Topbar';

import '../../styles/AppLayout.css';

function AppLayout({
  children,
  activePage,
  onNavigate,
  title,
  subtitle,
  onSearch,
  onCreateTask,
  user
}) {
  return (
    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        user={user}
      />

      <div className="main-content">

        <Topbar
          title={title}
          subtitle={subtitle}
          onSearch={onSearch}
          onCreateTask={onCreateTask}
        />

        <main className="page-content">
          {children}
        </main>

      </div>
    </div>
  );
}

export default AppLayout;
