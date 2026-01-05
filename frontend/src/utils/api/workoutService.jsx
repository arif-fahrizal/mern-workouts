import axios from 'axios';

export const API_URL = 'api/workouts';

export const apiClient = axios.create({
  baseURL: 'http://localhost:4000',
});

apiClient.interceptors.request.use(config => {
  const { data } = JSON.parse(localStorage.getItem('user'));

  if (data.token) {
    config.headers.Authorization = `Bearer ${data.token}`;
  }

  return config;
});

// CRUD Function
export const workoutService = {
  getAll: url => apiClient.get(url).then(res => res.data),
  getById: (url, id) => apiClient.get(`${url}/${id}`).then(res => res.data),
  create: (url, data) => apiClient.post(url, data).then(res => res.data),
  update: (url, id, data) => apiClient.put(`${url}/${id}`, data).then(res => res.data),
  delete: (url, id) => apiClient.delete(`${url}/${id}`).then(res => res.data),
};
