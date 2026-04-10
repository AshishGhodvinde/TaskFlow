import { useState, useRef, useEffect } from 'react';


function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}


export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [editError, setEditError] = useState('');
  const inputRef = useRef(null);


  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const handleEditSave = async () => {
    const trimmed = editValue.trim();
    if (!trimmed) {
      setEditError('Title cannot be empty');
      return;
    }
    if (trimmed === task.title) {
      setIsEditing(false);
      setEditError('');
      return;
    }
    await onEdit(task.id, trimmed);
    setIsEditing(false);
    setEditError('');
  };

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') {
      setEditValue(task.title);
      setIsEditing(false);
      setEditError('');
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>

      <button
        className={`checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id, task.completed)}
        aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}
        title={task.completed ? 'Mark as pending' : 'Mark as completed'}
      >
        {task.completed && (
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="2,6 5,9 10,3" />
          </svg>
        )}
      </button>


      <div className="task-content">
        {isEditing ? (
          <div className="edit-wrapper">
            <input
              ref={inputRef}
              className={`edit-input ${editError ? 'input-error' : ''}`}
              value={editValue}
              onChange={(e) => {
                setEditValue(e.target.value);
                setEditError('');
              }}
              onKeyDown={handleEditKeyDown}
              onBlur={handleEditSave}
              aria-label="Edit task title"
            />
            {editError && <span className="field-error">{editError}</span>}
          </div>
        ) : (
          <span
            className="task-title"
            onDoubleClick={() => !task.completed && setIsEditing(true)}
            title="Double-click to edit"
          >
            {task.title}
          </span>
        )}
        <span className="task-date">{formatDate(task.createdAt)}</span>
      </div>


      <div className="task-actions">
        {!task.completed && !isEditing && (
          <button
            className="btn-icon edit-btn"
            onClick={() => setIsEditing(true)}
            aria-label="Edit task"
            title="Edit task"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M11.1 2.1l2.8 2.8-8.4 8.4H2.7V10l8.4-8.4z M9.5.5l3 3" />
            </svg>
          </button>
        )}
        <button
          className="btn-icon delete-btn"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          title="Delete task"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="2,4 14,4" />
            <path d="M5,4V2h6v2M6,7v5M10,7v5" />
            <rect x="3" y="4" width="10" height="10" rx="1" />
          </svg>
        </button>
      </div>
    </li>
  );
}
