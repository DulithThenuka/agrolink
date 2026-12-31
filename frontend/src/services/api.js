import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return true;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (!payload.exp) return false;
    return Date.now() >= payload.exp * 1000;
  } catch (e) {
    return true;
  }
};

export const getTokenRemainingMs = (token) => {
  if (!token) return 0;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return 0;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (!payload.exp) return 0;
    return Math.max(0, payload.exp * 1000 - Date.now());
  } catch (e) {
    return 0;
  }
};

const redirectToLoginExpired = () => {
  if (
    typeof window !== 'undefined' &&
    !window.location.pathname.startsWith('/login') &&
    !window.location.pathname.startsWith('/register')
  ) {
    const currentPath = window.location.pathname + window.location.search;
    const redirectParam = currentPath && currentPath !== '/' ? `redirect=${encodeURIComponent(currentPath)}` : '';
    const queryStr = ['expired=true', redirectParam].filter(Boolean).join('&');
    window.location.href = `/login?${queryStr}`;
  }
};

// Attach JWT token to requests if available & valid
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      if (isTokenExpired(token)) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.dispatchEvent(new CustomEvent('auth:unauthorized'));
        redirectToLoginExpired();
        return Promise.reject(new Error('Session expired'));
      }
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for 401 Unauthorized handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response && error.response.status === 401) {
      const hadToken = Boolean(localStorage.getItem('token'));
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      const isLoginRequest = error.config?.url?.includes('/auth/login');
      if (!isLoginRequest && hadToken) {
        window.dispatchEvent(new CustomEvent('auth:unauthorized'));
        redirectToLoginExpired();
      }
    }
    return Promise.reject(error.response?.data?.message || error.message || 'An error occurred');
  }
);

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  changePassword: (data) => api.post('/auth/change-password', data),
};

export const cropsAPI = {
  getAll: (params) => api.get('/crops', { params }),
  getById: (id) => api.get(`/crops/${id}`),
  create: (data) => api.post('/crops', data),
  delete: (id) => api.delete(`/crops/${id}`),
};

export const ordersAPI = {
  place: (data) => api.post('/orders', data),
  getMyOrders: (params) => api.get('/orders/my', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  farmerAccept: (id) => api.post(`/orders/${id}/farmer-accept`),
  buyerConfirm: (id) => api.post(`/orders/${id}/buyer-confirm`),
  raiseDispute: (id, data) => api.post(`/orders/${id}/dispute`, data),
  getFarmerOrders: (params) => api.get('/orders/farmer', { params }),
};

export const logisticsAPI = {
  getAvailableDeliveries: (params) => api.get('/logistics/available', { params }),
  acceptDelivery: (id) => api.post(`/logistics/${id}/accept`),
  updateStatus: (id, data) => api.post(`/logistics/${id}/status`, data),
  getMyJobs: (params) => api.get('/logistics/my-jobs', { params }),
};

export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getDisputedEscrows: (params) => api.get('/admin/escrow/disputed', { params }),
  resolveEscrowDispute: (id, data) => api.post(`/admin/escrow/${id}/resolve`, data),
};

export const farmersAPI = {
  getProfile: (id) => api.get(`/farmers/${id}/profile`),
  getDashboard: () => api.get('/farmer/dashboard'),
};

export const buyersAPI = {
  getProfile: (id) => api.get(`/buyers/${id}/profile`),
};

export const traceabilityAPI = {
  getTrace: (batchCode) => api.get(`/trace/${batchCode}`),
  getByCropId: (cropId) => api.get(`/trace/crop/${cropId}`),
};

export const weatherAPI = {
  getIntelligence: (location) => api.get('/weather/intelligence', { params: { location } }),
};

export const iotAPI = {
  getTelemetry: (deviceId) => api.get('/iot/telemetry', { params: { deviceId } }),
  triggerIrrigation: (deviceId, enable) => api.post('/iot/irrigation/trigger', null, { params: { deviceId, enable } }),
};

export const expertsAPI = {
  getAvailable: () => api.get('/experts'),
  submitConsultation: (data) => api.post('/experts/consultations', data),
  getMyConsultations: () => api.get('/experts/consultations/my'),
  getAllConsultations: () => api.get('/experts/consultations/all'),
  replyConsultation: (id, data) => api.post(`/experts/consultations/${id}/reply`, data),
};

export const suppliersAPI = {
  getItems: (category) => api.get('/suppliers/items', { params: { category } }),
  createItem: (data) => api.post('/suppliers/items', data),
  purchaseItem: (id, quantity) => api.post(`/suppliers/items/${id}/purchase`, null, { params: { quantity } }),
  getFarmerOrders: () => api.get('/suppliers/orders/farmer'),
  getSupplierOrders: () => api.get('/suppliers/orders/supplier'),
};

export const rentalsAPI = {
  getAvailable: (category, location) => api.get('/rentals', { params: { category, location } }),
  createListing: (data) => api.post('/rentals', data),
  bookEquipment: (id, startDate, endDate) => api.post(`/rentals/${id}/book`, null, { params: { startDate, endDate } }),
  getFarmerBookings: () => api.get('/rentals/bookings/farmer'),
  getOwnerBookings: () => api.get('/rentals/bookings/owner'),
};

export const communityAPI = {
  getPosts: (category, district) => api.get('/community/posts', { params: { category, district } }),
  createPost: (data) => api.post('/community/posts', data),
  addComment: (id, commentText) => api.post(`/community/posts/${id}/comments`, { commentText }),
  likePost: (id) => api.post(`/community/posts/${id}/like`),
  getAiSummary: (id) => api.get(`/community/posts/${id}/ai-summary`),
};

export const aiAssistantAPI = {
  chat: (data) => api.post('/ai/chat', data),
};

export const govIntelligenceAPI = {
  getOverview: () => api.get('/gov-intelligence/overview'),
  simulatePolicy: (data) => api.post('/gov-intelligence/simulate', data),
};

export const wasteReductionAPI = {
  analyzeRisk: (params) => api.get('/waste-reduction/analyze', { params }),
  applyDiscount: (data) => api.post('/waste-reduction/apply-discount', data),
  dispatchOffer: (data) => api.post('/waste-reduction/dispatch-offer', data),
  initiateDonation: (data) => api.post('/waste-reduction/donate', data),
};

export const reviewsAPI = {
  getByCropId: (cropId) => api.get(`/reviews/crop/${cropId}`),
  create: (data) => api.post('/reviews', data),
};

export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  markRead: (id) => api.post(`/notifications/${id}/read`),
};

export const cropAdvisorAPI = {
  analyze: (data) => api.post('/advisor/analyze', data),
};

export const pricePredictionAPI = {
  getPrediction: (crop, location, grade) => api.get('/price-prediction', { params: { crop, location, grade } }),
};

export const demandForecastAPI = {
  getForecast: (province) => api.get('/demand-forecasting', { params: { province } }),
};

export const diseaseDetectionAPI = {
  scan: (data) => api.post('/disease-detection/scan', data),
};

export const contractFarmingAPI = {
  getAll: () => api.get('/contracts'),
  apply: () => api.post('/contracts/apply'),
};

export const negotiationAPI = {
  getNegotiation: (accepted) => api.get('/negotiation', { params: { accepted } }),
  acceptOffer: () => api.post('/negotiation/accept'),
};

export const analyticsAPI = {
  getAnalytics: () => api.get('/analytics'),
};

export default api;
