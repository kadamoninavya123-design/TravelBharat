
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllDestinations, getAllStates } from "../services/api";
import API from "../services/api";
import "./AdminDashboard.css";

const initialForm = {
  placeName: "",
  state: "",
  city: "",
  category: "Heritage",
  description: "",
  historicalSignificance: "",
  bestTimeToVisit: "",
  entryFee: "",
  timings: "",
  nearbyAttractions: "",
  address: "",
  mapLink: "",
  images: ""
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [destinations, setDestinations] = useState([]);
  const [states, setStates] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Get admin token
  const getAdminToken = () => {
    return localStorage.getItem("adminToken");
  };

  // Fetch destinations and states
  const fetchData = async () => {
    try {
      const [destinationResponse, stateResponse] =
        await Promise.all([
          getAllDestinations(),
          getAllStates()
        ]);

      const destinationData =
        destinationResponse?.data?.data ||
        destinationResponse?.data?.destinations ||
        destinationResponse?.data ||
        destinationResponse?.destinations ||
        destinationResponse;

      const stateData =
        stateResponse?.data?.data ||
        stateResponse?.data?.states ||
        stateResponse?.data ||
        stateResponse?.states ||
        stateResponse;

      setDestinations(
        Array.isArray(destinationData) ? destinationData : []
      );

      setStates(
        Array.isArray(stateData) ? stateData : []
      );

    } catch (error) {
      console.error("Error loading admin data:", error);
      setMessage("Unable to load data. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  // Check admin login
  useEffect(() => {
    const token = getAdminToken();

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    fetchData();
  }, [navigate]);

  // Go to Home
  const handleBackToHome = () => {
    navigate("/");
  };

  // View website
  const handleViewWebsite = () => {
    navigate("/destinations");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login", { replace: true });
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add or update destination
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = getAdminToken();

    if (!token) {
      handleLogout();
      return;
    }

    try {
      const destinationData = {
        placeName: form.placeName,
        state: form.state,
        city: form.city,
        category: form.category,
        description: form.description,
        historicalSignificance: form.historicalSignificance,
        bestTimeToVisit: form.bestTimeToVisit,
        entryFee: form.entryFee || "Not specified",
        timings: form.timings || "Not specified",

        nearbyAttractions: form.nearbyAttractions
          .split(",")
          .map(item => item.trim())
          .filter(Boolean),

        location: {
          address: form.address,
          mapLink: form.mapLink
        },

        images: form.images
          .split(",")
          .map(item => item.trim())
          .filter(Boolean)
      };

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      if (editingId) {
        await API.put(
          `/destinations/${editingId}`,
          destinationData,
          config
        );

        setMessage("Destination updated successfully!");

      } else {
        await API.post(
          "/destinations",
          destinationData,
          config
        );

        setMessage("Destination added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);

      await fetchData();

    } catch (error) {
      console.error("Error saving destination:", error);

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        handleLogout();
        return;
      }

      setMessage(
        error.response?.data?.message ||
        "Unable to save destination. Please check the details."
      );
    }
  };

  // Edit destination
  const handleEdit = (place) => {
    setEditingId(place._id);

    setForm({
      placeName: place.placeName || "",
      state: place.state?._id || place.state || "",
      city: place.city || "",
      category: place.category || "Heritage",
      description: place.description || "",
      historicalSignificance: place.historicalSignificance || "",
      bestTimeToVisit: place.bestTimeToVisit || "",
      entryFee: place.entryFee || "",
      timings: place.timings || "",

      nearbyAttractions:
        place.nearbyAttractions?.join(", ") || "",

      address: place.location?.address || "",
      mapLink: place.location?.mapLink || "",

      images: place.images?.join(", ") || ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete destination
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this destination?"
    );

    if (!confirmed) return;

    const token = getAdminToken();

    if (!token) {
      handleLogout();
      return;
    }

    try {
      await API.delete(
        `/destinations/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Destination deleted successfully!");
      await fetchData();

    } catch (error) {
      console.error("Error deleting destination:", error);

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        handleLogout();
        return;
      }

      setMessage(
        error.response?.data?.message ||
        "Unable to delete destination."
      );
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setForm(initialForm);
    setEditingId(null);
    setMessage("");
  };

  if (loading) {
    return (
      <h2 className="admin-loading">
        Loading Admin Dashboard...
      </h2>
    );
  }

  return (
    <div className="admin-container">

      {/* ADMIN HEADER */}

      <header className="admin-header">
        <div>
          <h1>TravelBharat Admin Dashboard</h1>
          <p>Manage Indian tourist destinations</p>
        </div>

        <div className="admin-navigation">
          <button
            className="back-home-btn"
            onClick={handleBackToHome}
          >
            Back to Home
          </button>

          <button
            className="view-website-btn"
            onClick={handleViewWebsite}
          >
            View Website
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      {/* ADMIN STATISTICS */}

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h2>{destinations.length}</h2>
          <p>Total Destinations</p>
        </div>

        <div className="admin-stat-card">
          <h2>{states.length}</h2>
          <p>Total States and UTs</p>
        </div>
      </div>

      {/* ADD / EDIT FORM */}

      <section className="admin-form-section">
        <h2>
          {editingId ? "Edit Destination" : "Add New Destination"}
        </h2>

        {message && (
          <p className="admin-message">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="admin-form">

          <label>Destination Name</label>
          <input
            name="placeName"
            value={form.placeName}
            onChange={handleChange}
            placeholder="Example: Charminar"
            required
          />

          <label>Select State</label>
          <select
            name="state"
            value={form.state}
            onChange={handleChange}
            required
          >
            <option value="">Select State</option>
            {states.map(state => (
              <option key={state._id} value={state._id}>
                {state.name}
              </option>
            ))}
          </select>

          <label>City</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Example: Hyderabad"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="Heritage">Heritage</option>
            <option value="Nature">Nature</option>
            <option value="Adventure">Adventure</option>
            <option value="Religious">Religious</option>
          </select>

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Enter destination description"
            required
          />

          <label>Historical Significance</label>
          <textarea
            name="historicalSignificance"
            value={form.historicalSignificance}
            onChange={handleChange}
            placeholder="Enter historical information"
          />

          <label>Best Time to Visit</label>
          <input
            name="bestTimeToVisit"
            value={form.bestTimeToVisit}
            onChange={handleChange}
            placeholder="Example: October to February"
            required
          />

          <label>Entry Fee</label>
          <input
            name="entryFee"
            value={form.entryFee}
            onChange={handleChange}
            placeholder="Example: Rs. 25"
          />

          <label>Timings</label>
          <input
            name="timings"
            value={form.timings}
            onChange={handleChange}
            placeholder="Example: 9 AM to 5 PM"
          />

          <label>Nearby Attractions</label>
          <input
            name="nearbyAttractions"
            value={form.nearbyAttractions}
            onChange={handleChange}
            placeholder="Separate attractions with commas"
          />

          <label>Location Address</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter destination address"
          />

          <label>Google Maps Link</label>
          <input
            name="mapLink"
            value={form.mapLink}
            onChange={handleChange}
            placeholder="Paste Google Maps URL"
          />

          <label>Image URLs</label>
          <textarea
            name="images"
            value={form.images}
            onChange={handleChange}
            placeholder="Paste image URLs separated by commas"
          />

          <div className="admin-form-buttons">
            <button type="submit">
              {editingId ? "Update Destination" : "Add Destination"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>

        </form>
      </section>

      {/* DESTINATION LIST */}

      <section className="admin-list-section">
        <h2>Manage Destinations</h2>

        {destinations.length === 0 ? (
          <p>No destinations found.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Place Name</th>
                  <th>City</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {destinations.map(place => (
                  <tr key={place._id}>
                    <td>{place.placeName}</td>
                    <td>{place.city}</td>
                    <td>{place.category}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(place)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(place._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </div>
  );
}

export default AdminDashboard;
