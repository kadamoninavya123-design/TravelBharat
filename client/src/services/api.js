
import axios from "axios";

// =====================================
// BASE API CONNECTION
// =====================================

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 15000
});

// =====================================
// STATE APIs
// =====================================

export const getAllStates = async () => {
  const response = await API.get("/states");
  return response.data;
};

export const getStateBySlug = async (slug) => {
  const response = await API.get(`/states/${slug}`);
  return response.data;
};

export const searchStates = async (keyword) => {
  const response = await API.get("/states/search", {
    params: { keyword }
  });
  return response.data;
};

export const filterStates = async (type) => {
  const response = await API.get("/states/filter", {
    params: { type }
  });
  return response.data;
};

// =====================================
// DESTINATION APIs
// =====================================

export const getAllDestinations = async () => {
  const response = await API.get("/destinations");
  return response.data;
};

export const getDestinationById = async (id) => {
  const response = await API.get(`/destinations/${id}`);
  return response.data;
};

export const createDestination = async (destinationData) => {
  const response = await API.post("/destinations", destinationData);
  return response.data;
};

export const updateDestination = async (id, destinationData) => {
  const response = await API.put(`/destinations/${id}`, destinationData);
  return response.data;
};

export const deleteDestination = async (id) => {
  const response = await API.delete(`/destinations/${id}`);
  return response.data;
};

// =====================================
// SEARCH AND FILTER APIs
// =====================================

export const searchDestinations = async (keyword) => {
  const response = await API.get("/destinations/search", {
    params: { keyword }
  });
  return response.data;
};

export const filterDestinations = async (filters = {}) => {
  const response = await API.get("/destinations/search", {
    params: filters
  });
  return response.data;
};

// =====================================
// API ERROR INTERCEPTOR
// =====================================

API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "API Error:",
      error.response?.data || error.message
    );
    return Promise.reject(error);
  }
);

// =====================================
// EXPORT API INSTANCE
// =====================================

export default API;
