import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchTasks = () => api.get('/tasks');

export const createTask = (title) => api.post('/tasks', { title });

export const updateTask = (id, updates) => api.patch(`/tasks/${id}`, updates);

export const deleteTask = (id) => api.delete(`/tasks/${id}`);
