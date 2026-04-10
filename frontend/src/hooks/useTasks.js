import { useState, useEffect, useCallback } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../services/api';


export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');



  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await fetchTasks();
      setTasks(data);
    } catch {
      setError('Failed to load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);



  const addTask = async (title) => {
    setError(null);
    try {
      const { data } = await createTask(title);
      setTasks((prev) => [data, ...prev]);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to add task.';
      setError(msg);
    }
  };



  const toggleTask = async (id, completed) => {
    setError(null);
    try {
      const { data } = await updateTask(id, { completed: !completed });
      setTasks((prev) => prev.map((t) => (t.id === id ? data : t)));
    } catch {
      setError('Failed to update task.');
    }
  };



  const editTask = async (id, title) => {
    setError(null);
    try {
      const { data } = await updateTask(id, { title });
      setTasks((prev) => prev.map((t) => (t.id === id ? data : t)));
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to update task.';
      setError(msg);
    }
  };



  const removeTask = async (id) => {
    setError(null);
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError('Failed to delete task.');
    }
  };



  const filteredTasks = tasks.filter((t) => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return {
    tasks: filteredTasks,
    loading,
    error,
    filter,
    setFilter,
    counts,
    addTask,
    toggleTask,
    editTask,
    removeTask,
  };
}
