
import axios from "axios";

// =====================================
// BASE API CONNECTION
// =====================================

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 15000
});

// =====================================
// STATE APIs
// =====================================

// Get all states and Union Territories
export const getAllStates = async () => {
  const response = await API.get("/states");
  return response.data;
};

// Get one state using its slug
export const getStateBySlug = async (slug) => {
  const response = await API.get(`/states/${slug}`);
  return response.data;
};

// Search states
export const searchStates = async (keyword) => {
  const response = await API.get("/states/search", {
    params: { keyword }
  });

  return response.data;
};

// Filter states by type
export const filterStates = async (type) => {
  const response = await API.get("/states/filter", {
    params: { type }
  });

  return response.data;
};

// =====================================
// DESTINATION APIs
// =====================================

// Get all destinations
export const getAllDestinations = async () => {
  const response = await API.get("/destinations");
  return response.data;
};

// Get destination by MongoDB ID
export const getDestinationById = async (id) => {
  const response = await API.get(`/destinations/${id}`);
  return response.data;
};

// Create destination (Admin)
export const createDestination = async (destinationData) => {
  const response = await API.post(
    "/destinations",
    destinationData
  );

  return response.data;
};

// Update destination (Admin)
export const updateDestination = async (id, destinationData) => {
  const response = await API.put(
    `/destinations/${id}`,
    destinationData
  );

  return response.data;
};

// Delete destination (Admin)
export const deleteDestination = async (id) => {
  const response = await API.delete(`/destinations/${id}`);
  return response.data;
};

// =====================================
// SEARCH AND FILTER APIs
// =====================================

// Search destinations by keyword
export const searchDestinations = async (keyword) => {
  const response = await API.get("/destinations/search", {
    params: { keyword }
  });

  return response.data;
};

// Filter destinations by category, city and state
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
  (response) => {
    return response;
  },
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
