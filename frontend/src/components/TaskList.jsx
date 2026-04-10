import TaskItem from './TaskItem';


export default function TaskList({ tasks, allTasksCount, filter, onToggle, onEdit, onDelete }) {
  if (allTasksCount === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <p>No tasks yet. Add your first task above!</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          {filter === 'completed' ? '✅' : '⏳'}
        </div>
        <p>No {filter} tasks.</p>
      </div>
    );
  }

  return (
    <ul className="task-list" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
