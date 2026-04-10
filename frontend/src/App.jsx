import VantaBackground from './components/VantaBackground';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import Spinner from './components/Spinner';
import { useTasks } from './hooks/useTasks';

export default function App() {
  const {
    tasks,
    loading,
    error,
    filter,
    setFilter,
    counts,
    addTask,
    toggleTask,
    editTask,
    removeTask,
  } = useTasks();

  const completionPct = counts.all > 0
    ? Math.round((counts.completed / counts.all) * 100)
    : 0;

  return (
    <>

      <VantaBackground />


      <div className="page">


        <nav className="topbar">
          <div className="topbar-brand">
            <span className="topbar-icon">✦</span>
            <span className="topbar-name">TaskFlow</span>
          </div>
          <div className="topbar-links">
            <a href="http://localhost:8080/h2-console" target="_blank" rel="noopener noreferrer">H2 Console</a>
            <a href="http://localhost:8080/tasks" target="_blank" rel="noopener noreferrer">API</a>
          </div>
        </nav>


        <header className="hero">
          <h1 className="hero-title">
            Your tasks,<br />
            <span className="hero-accent">beautifully organised.</span>
          </h1>
          <p className="hero-sub">
            {counts.all === 0
              ? 'Add your first task below to get started.'
              : `${counts.completed} of ${counts.all} tasks completed — keep going!`}
          </p>


          {counts.all > 0 && (
            <div className="hero-progress">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${completionPct}%` }} />
              </div>
              <span className="progress-pct">{completionPct}%</span>
            </div>
          )}
        </header>


        <main className="panel">


          <section className="panel-section">
            <TaskForm onAdd={addTask} />
          </section>


          <FilterBar filter={filter} setFilter={setFilter} counts={counts} />


          {error && (
            <div className="error-banner" role="alert">
              ⚠️ {error}
            </div>
          )}


          {loading ? (
            <Spinner />
          ) : (
            <TaskList
              tasks={tasks}
              allTasksCount={counts.all}
              filter={filter}
              onToggle={toggleTask}
              onEdit={editTask}
              onDelete={removeTask}
            />
          )}
        </main>

        <footer className="page-footer">
          Made with React &amp; Spring Boot · Data stored in H2 (in-memory)
        </footer>
      </div>
    </>
  );
}
