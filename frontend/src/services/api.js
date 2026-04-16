import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  signup: (data) => API.post('/auth/signup', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile'),
};

export const patientAPI = {
  getAllPatients: () => API.get('/patients'),
  getPatientById: (id) => API.get(`/patients/${id}`),
  addPatient: (data) => API.post('/patients', data),
  updatePatient: (id, data) => API.put(`/patients/${id}`, data),
  updatePatientCondition: (id, data) => API.put(`/patients/${id}/condition`, data),
  assignDoctor: (id, data) => API.put(`/patients/${id}/assign-doctor`, data),
  getAdmittedPatients: () => API.get('/patients/admitted'),
};

export const appointmentAPI = {
  bookAppointment: (data) => API.post('/appointments', data),
  getUpcomingAppointments: () => API.get('/appointments/upcoming'),
  getTodayAppointments: () => API.get('/appointments/today'),
  getAllAppointments: () => API.get('/appointments'),
  getAppointmentsByPatient: (patientId) => API.get(`/appointments/patient/${patientId}`),
  cancelAppointment: (id) => API.put(`/appointments/${id}/cancel`),
};

export const bedAPI = {
  getAllBeds: () => API.get('/beds'),
  getAvailableBeds: () => API.get('/beds/available'),
  getBedStats: () => API.get('/beds/stats'),
  getBedsByWard: (ward) => API.get(`/beds/ward/${ward}`),
  assignBedToPatient: (id, data) => API.put(`/beds/${id}/assign`, data),
  releaseBed: (id) => API.put(`/beds/${id}/release`),
};

export const doctorCategoryAPI = {
  getAllCategories: () => API.get('/doctor-categories'),
  getCategoryById: (id) => API.get(`/doctor-categories/${id}`),
  createCategory: (data) => API.post('/doctor-categories', data),
  getDoctorsByCategory: (id) => API.get(`/doctor-categories/${id}/doctors`),
  assignDoctorToCategory: (id, data) => API.post(`/doctor-categories/${id}/assign-doctor`, data),
};

export default API;
