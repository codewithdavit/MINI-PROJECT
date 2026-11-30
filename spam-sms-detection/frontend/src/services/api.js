// API service for communicating with Express backend
// This handles all HTTP requests to the backend server

import axios from 'axios';

// Base URL for the Express backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`🌐 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for logging and error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

// API Functions

/**
 * Predict if an SMS message is spam or ham
 * @param {string} message - The SMS message to classify
 * @returns {Promise} Prediction result with confidence
 */
export const predictSMS = async (message) => {
  try {
    const response = await api.post('/predict', { message });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || 
      'Failed to get prediction. Please check if the backend server is running.'
    );
  }
};

/**
 * Get prediction history with pagination
 * @param {number} page - Page number (default: 1)
 * @param {number} limit - Number of items per page (default: 10)
 * @returns {Promise} List of previous predictions
 */
export const getPredictionHistory = async (page = 1, limit = 10) => {
  try {
    const response = await api.get(`/history?page=${page}&limit=${limit}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || 
      'Failed to load prediction history.'
    );
  }
};

/**
 * Get dashboard statistics
 * @returns {Promise} Dashboard data with counts and model info
 */
export const getDashboardData = async () => {
  try {
    const response = await api.get('/dashboard');
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || 
      'Failed to load dashboard data.'
    );
  }
};

/**
 * Check backend health status
 * @returns {Promise} Health check result
 */
export const checkHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Backend server is not responding');
  }
};

/**
 * Test ML service connection through backend
 * @returns {Promise} ML service status
 */
export const testMLConnection = async () => {
  try {
    const response = await api.get('/test-ml');
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || 
      'ML service connection failed'
    );
  }
};

/**
 * Clear all prediction history (for testing)
 * @returns {Promise} Deletion result
 */
export const clearPredictions = async () => {
  try {
    const response = await api.delete('/predictions');
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || 
      'Failed to clear predictions'
    );
  }
};

/**
 * Send a message to the chatbot assistant
 * @param {string} message - User's question or message
 * @returns {Promise} Assistant's response
 */
export const sendChatMessage = async (message) => {
  try {
    const response = await api.post('/chat', { message });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || 
      'Failed to connect to AI assistant. Please ensure Ollama is running.'
    );
  }
};

// Export the axios instance for custom requests if needed
export default api;