import { useState } from 'react';


export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Task title cannot be empty.');
      return;
    }
    setSubmitting(true);
    setError('');
    await onAdd(trimmed);
    setTitle('');
    setSubmitting(false);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <input
          id="task-title-input"
          type="text"
          className={`task-input ${error ? 'input-error' : ''}`}
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          disabled={submitting}
          aria-label="New task title"
          aria-describedby={error ? 'task-input-error' : undefined}
          maxLength={255}
        />
        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
          aria-label="Add task"
        >
          {submitting ? 'Adding…' : '+ Add Task'}
        </button>
      </div>
      {error && (
        <p id="task-input-error" className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
