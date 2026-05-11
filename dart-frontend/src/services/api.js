import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const animalService = {
  getAllAnimals: () => api.get('/animals'),
  addAnimal: (animal) => api.post('/animals', animal),
};

export const rescueService = {
  reportRescue: (rescueData) => api.post('/rescues', rescueData),
  getAllRescues: () => api.get('/rescues'),
};

export const donationService = {
  addDonation: (donationData) => api.post('/donations', donationData),
  getAllDonations: () => api.get('/donations'),
};

export default api;