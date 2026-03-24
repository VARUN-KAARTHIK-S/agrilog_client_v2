import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 
             (window.location.hostname === 'localhost' 
                ? 'http://localhost:5000/api' 
                : 'https://agrilog-server-v2.onrender.com/api'),
});

// Auth
export const login = (data) => api.post('/auth/login', data);
export const signup = (data) => api.post('/auth/signup', data);

// Crops
export const getCrops = (veg, userId) => api.get('/crops', { params: { veg, userId } });
export const getAllCrops = (userId) => api.get('/crops', { params: { userId } });
export const createCrop = (data) => api.post('/crops', data);
export const updateCrop = (id, data) => api.put(`/crops/${id}`, data);
export const deleteCrop = (id) => api.delete(`/crops/${id}`);

// Records
export const getRecords = (cropId, userId) => api.get('/records', { params: { cropId, userId } });
export const getAllRecords = (userId) => api.get('/records', { params: { userId } });
export const createRecord = (data) => api.post('/records', data);
export const updateRecord = (id, data) => api.put(`/records/${id}`, data);
export const deleteRecord = (id) => api.delete(`/records/${id}`);

// Vegetables
export const getVegetables = (userId) => api.get('/vegetables', { params: { userId } });
export const createVegetable = (data) => api.post('/vegetables', data);
export const updateVegetable = (id, data) => api.put(`/vegetables/${id}`, data);
export const deleteVegetable = (id) => api.delete(`/vegetables/${id}`);

// Expenses
export const getExpenses = (cropId, userId) => api.get('/expenses', { params: { cropId, userId } });
export const getAllExpenses = (userId) => api.get('/expenses', { params: { userId } });
export const createExpense = (data) => api.post('/expenses', data);
export const updateExpense = (id, data) => api.put(`/expenses/${id}`, data);
export const deleteExpense = (id) => api.delete(`/expenses/${id}`);

// Tractor
export const getTractorOwners = (userId) => api.get('/tractor-owners', { params: { userId } });
export const createTractorOwner = (data) => api.post('/tractor-owners', data);
export const updateTractorOwner = (id, data) => api.put(`/tractor-owners/${id}`, data);
export const deleteTractorOwner = (id) => api.delete(`/tractor-owners/${id}`);

export const getTractorRecords = (userId, ownerId) => api.get('/tractor-records', { params: { userId, ownerId } });
export const getAllTractorRecords = (userId) => api.get('/tractor-records/all', { params: { userId } });
export const createTractorRecord = (data) => api.post('/tractor-records', data);
export const updateTractorRecord = (id, data) => api.put(`/tractor-records/${id}`, data);
export const patchTractorRecordPaid = (id, paid) => api.patch(`/tractor-records/${id}/paid`, { paid });
export const deleteTractorRecord = (id) => api.delete(`/tractor-records/${id}`);

// Farm Locations
export const getFarmLocations = (userId) => api.get('/farm-locations', { params: { userId } });
export const createFarmLocation = (data) => api.post('/farm-locations', data);
export const updateFarmLocation = (id, data) => api.put(`/farm-locations/${id}`, data);
export const deleteFarmLocation = (id) => api.delete(`/farm-locations/${id}`);

export default api;
