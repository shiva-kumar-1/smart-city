import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
export const api = axios.create({ baseURL, timeout: 15000 });

export const ParkingAPI = {
  list: () => api.get('/parking').then(r => r.data),
  reserve: (id) => api.post(`/parking/reserve/${id}`).then(r => r.data),
  release: (id) => api.post(`/parking/release/${id}`).then(r => r.data)
};
export const WeatherAPI = {
  get: (city) => api.get('/weather', { params: city ? { city } : {} }).then(r => r.data)
};
export const TrafficAPI = { get: () => api.get('/traffic').then(r => r.data) };
export const FuelAPI = { list: () => api.get('/fuelstations').then(r => r.data) };
export const ChatAPI = {
  send: (message, history) => api.post('/chat', { message, history }).then(r => r.data)
};
