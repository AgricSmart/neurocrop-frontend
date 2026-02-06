import axios from 'axios';


const apiService = {
  // Auth Services
  auth: {
    login: (credentials) => axios.post('/auth/login', credentials),
    register: (userData) => axios.post('/auth/register', userData),
    getCurrentUser: () => axios.get('/auth/me'),
    logout: () => axios.post('/auth/logout'),
    forgotPassword: (email) => axios.post('/auth/forgot-password', { email }),
    resetPassword: (token, newPassword) => axios.post(`/auth/reset-password/${token}`, { password: newPassword }),
    sendVerification: (userId) => axios.post(`/auth/send-verification/${userId}`),
    verifyOTP: (userId, otp) => axios.post(`/auth/verify/${userId}`, { otp }),
    googleAuth: () => axios.get('/auth/google'),
  },

  // Market Services
  market: {
    products: {
      create: (productData) => axios.post('/market/products', productData),
      get: (productId) => axios.get(`/market/products/${productId}`),
      getBySeller: (sellerId) => 
        axios.get(`/market/products/seller/${sellerId || ''}`),
      update: (productId, productData) => 
        axios.put(`/market/products/${productId}`, productData),
      delete: (productId) => axios.delete(`/market/products/${productId}`),
      getNearby: (params) => 
        axios.get('/market/products/nearby', { params }),
      search: (params) => 
        axios.get('/market/products/search', { params }),
    },
    orders: {
      create: (orderData) => axios.post('/market/orders', orderData),
      get: (orderId) => axios.get(`/market/orders/${orderId}`),
      getByBuyer: (buyerId) => 
        axios.get(`/market/orders/buyer/${buyerId || ''}`),
      getBySeller: (sellerId) => 
        axios.get(`/market/orders/seller/${sellerId || ''}`),
      updateStatus: (orderId, status) => 
        axios.patch(`/market/orders/${orderId}/status`, { status }),
    },
    calculateDeliveryFee: (data) => 
      axios.post('/market/calculate-delivery-fee', data),
  },

  // Payment Services
  payment: {
    create: (paymentData) => axios.post('/payments', paymentData),
    get: (paymentId) => axios.get(`/payments/${paymentId}`),
    getUserPayments: (userId) => 
      axios.get(`/payments/user/${userId || ''}`),
    update: (paymentId, status) => 
      axios.patch(`/payments/${paymentId}`, { status }),
    momo: (paymentData) => axios.post('/payments/momo', paymentData),
    card: (paymentData) => axios.post('/payments/card', paymentData),
    webhook: (data) => axios.post('/payments/webhook', data),
  },

  // Education Services
  education: {
    searchCourses: (params) => 
      axios.get('/education/search', { params }),
    getRecentSearches: () => axios.get('/education/recent-searches'),
    getCategories: () => axios.get('/education/categories'),
    getCourseDetails: (courseId) => 
      axios.get(`/education/courses/${courseId}`),
    enroll: (courseId) => 
      axios.post(`/education/courses/${courseId}/enroll`),
    updateProgress: (courseId, lessonId) => 
      axios.post(`/education/courses/${courseId}/lessons/${lessonId}/complete`),
    getCertificate: (courseId) => 
      axios.get(`/education/courses/${courseId}/certificate`),
    getStats: () => axios.get('/education/stats'),
    initCategories: () => axios.post('/education/initialize-categories'),
  },

  // AI Services
  ai: {
    prompt: (data) => axios.post('/ai/prompt', data),
    recommendations: (data) => axios.post('/ai/recommendations', data),
    analyzeDisease: (imageFile) => {
      const formData = new FormData();
      formData.append('image', imageFile);
      return axios.post('/ai/disease-identification', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    },
    agriTechAdvice: (data) => axios.post('/ai/agritech', data),
    soilAnalysis: (data) => axios.post('/ai/soil-analysis', data),
    weatherImpact: (data) => axios.post('/ai/weather-impact', data),
    marketAnalysis: (data) => axios.post('/ai/market-analysis', data),
    generateImage: (data) => axios.post('/ai/generate-image', data),
  },

  // Notification Services
  notification: {
    create: (notificationData) => 
      axios.post('/notification', notificationData),
    getByUser: (userId) => axios.get(`/notification/${userId}`),
  },

  // Admin Services
  admin: {
    seedEducation: () => axios.post('/admin/seed/education'),
  },

  // Utility Methods
  uploadFile: (url, file, fieldName = 'file') => {
    const formData = new FormData();
    formData.append(fieldName, file);
    return axios.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  healthCheck: () => axios.get('/health'),
};

export default apiService ;