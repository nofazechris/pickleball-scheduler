import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
});

export const fetchGames = () => api.get('/api/games');

export const createGame = (data) => api.post('/api/games', data);

export const joinGame = (id) => api.post(`/api/games/${id}/join`);
