
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllStates } from "../services/api";
import "./States.css";

function StateImage({ state }) {
  const [imageError, setImageError] = useState(false);

  const imagePath =
    state.image || `/images/states/${state.slug}.jpg`;

  return (
    <div className="tb-state-image">
      {!imageError ? (
        <img
          src={imagePath}
          alt={state.name}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="tb-image-fallback">
          <span>{state.name}</span>
          <small>Photograph unavailable</small>
        </div>
      )}
    </div>
  );
}

function States() {
  const [states, setStates] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStates() {
      try {
        setLoading(true);
        setError("");

        const response = await getAllStates();

        const records = Array.isArray(response)
          ? response
          : Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response?.data?.data)
          ? response.data.data
          : [];

        setStates(records);
      } catch (err) {
        console.error("Error loading states:", err);
        setError("Unable to load states. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchStates();
  }, []);

  const filteredStates = states.filter((state) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      state.name?.toLowerCase().includes(keyword) ||
      state.capital?.toLowerCase().includes(keyword);

    const matchesType =
      selectedType === "All" ||
      state.type === selectedType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="tb-states-page">
      {/* HERO SECTION */}
      <section className="tb-states-hero">
        <span>DISCOVER INCREDIBLE INDIA</span>

        <h1>Explore Indian States and UTs</h1>

        <p>
          Discover the culture, history, traditions, beautiful
          landscapes and tourist attractions of all Indian
          States and Union Territories.
        </p>

        <Link to="/destinations" className="tb-hero-button">
          Explore Destinations
        </Link>
      </section>

      {/* MAIN SECTION */}
      <main className="tb-states-container">
        <div className="tb-section-heading">
          <h2>Explore All Indian Regions</h2>
          <p>
            Find information about every Indian State and
            Union Territory.
          </p>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="tb-controls">
          <input
            type="text"
            placeholder="Search state or capital..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
          >
            <option value="All">All Regions</option>
            <option value="State">States</option>
            <option value="Union Territory">
              Union Territories
            </option>
          </select>
        </div>

        {loading && (
          <div className="tb-message">
            <h3>Loading Indian States...</h3>
          </div>
        )}

        {!loading && error && (
          <div className="tb-message">
            <h3>{error}</h3>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="tb-results">
              Showing {filteredStates.length} of {states.length} regions
            </p>

            {filteredStates.length > 0 ? (
              <div className="tb-states-grid">
                {filteredStates.map((state) => {
                  const mapLink =
                    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${state.name}, ${state.capital}, India`
                    )}`;

                  return (
                    <article
                      className="tb-state-card"
                      key={state._id}
                    >
                      <StateImage state={state} />

                      <div className="tb-state-info">
                        <span className="tb-state-type">
                          {state.type}
                        </span>

                        <h3>{state.name}</h3>

                        <p className="tb-capital">
                          <strong>Capital:</strong>{" "}
                          {state.capital}
                        </p>

                        <p className="tb-description">
                          {state.description ||
                            `Explore the culture, history and tourist attractions of ${state.name}.`}
                        </p>

                        <div className="tb-state-buttons">
                          <Link
                            to={`/states/${state.slug}`}
                            className="tb-explore-button"
                          >
                            View Details →
                          </Link>

                          <a
                            href={mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tb-explore-button tb-location-button"
                          >
                            View Location 📍
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="tb-message">
                <h3>No matching regions found.</h3>
                <p>Try another state name or capital.</p>
              </div>
            )}
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="tb-footer">
        <p>
          © {new Date().getFullYear()} TravelBharat.
          Explore Incredible India.
        </p>
      </footer>
    </div>
  );
}

export default States;
