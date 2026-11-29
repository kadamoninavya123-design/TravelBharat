
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllDestinations } from "../services/api";
import "./Destinations.css";

// Get state name whether state is an object or string
function getStateName(state) {
  if (typeof state === "object" && state !== null) {
    return state.name || "";
  }

  return state || "";
}

// Destination card
function DestinationCard({ destination }) {
  const images = [
    ...(Array.isArray(destination.images) ? destination.images : []),
    destination.image || ""
  ].filter(
    (image, index, array) =>
      typeof image === "string" &&
      image.trim() !== "" &&
      array.indexOf(image) === index
  );

  const [image, setImage] = useState(images[0] || "");
  const [hideCard, setHideCard] = useState(!images[0]);

  const stateName = getStateName(destination.state);

  return (
    <article className="dest-card">
      {!hideCard && image && (
        <img
          className="dest-card-image"
          src={image}
          alt={`${destination.placeName} photograph`}
          loading="lazy"
          onError={() => {
            // Try another saved image if the first one fails
            const remainingImages = images.filter(
              (item) => item !== image
            );

            if (remainingImages.length > 0) {
              setImage(remainingImages[0]);
            } else {
              setHideCard(true);
            }
          }}
        />
      )}

      {hideCard ? null : (
        <div className="dest-card-content">
          <h2>{destination.placeName}</h2>

          <p className="dest-location">
            {destination.city || ""}
            {stateName ? `, ${stateName}` : ""}
          </p>

          <span className="dest-category">
            {destination.category || "Tourism"}
          </span>

          <p className="dest-description">
            {destination.description
              ? `${destination.description.slice(0, 130)}...`
              : "Explore this beautiful destination in India."}
          </p>

          <Link
            to={`/destinations/${destination._id}`}
            className="dest-button"
          >
            View Details
          </Link>
        </div>
      )}
    </article>
  );
}

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch destinations
  useEffect(() => {
    let active = true;

    async function loadDestinations() {
      try {
        setLoading(true);
        setError("");

        const response = await getAllDestinations();

        const records =
          response?.data?.data ||
          response?.data?.destinations ||
          response?.data ||
          response?.destinations ||
          response;

        if (!Array.isArray(records)) {
          throw new Error("Invalid destination data received from server.");
        }

        if (active) {
          setDestinations(records);
        }
      } catch (err) {
        console.error("Destination loading error:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Unable to load destinations. Check your backend server."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDestinations();

    return () => {
      active = false;
    };
  }, []);

  // Get unique states
  const states = [
    ...new Set(
      destinations
        .map((item) => getStateName(item.state))
        .filter(Boolean)
    )
  ].sort();

  // Get unique categories
  const categories = [
    ...new Set(
      destinations
        .map((item) => item.category)
        .filter(Boolean)
    )
  ].sort();

  // Search and filter
  const filteredDestinations = destinations.filter((destination) => {
    const keyword = search.trim().toLowerCase();

    const stateName = getStateName(destination.state);

    const matchesSearch =
      (destination.placeName || "").toLowerCase().includes(keyword) ||
      (destination.city || "").toLowerCase().includes(keyword) ||
      stateName.toLowerCase().includes(keyword);

    const matchesState =
      selectedState === "All" || stateName === selectedState;

    const matchesCategory =
      selectedCategory === "All" ||
      destination.category === selectedCategory;

    return matchesSearch && matchesState && matchesCategory;
  });

  // Clear all filters
  function clearFilters() {
    setSearch("");
    setSelectedState("All");
    setSelectedCategory("All");
  }

  return (
    <div className="destinations-page">

      {/* HERO */}
      <section className="dest-hero">
        <h1>Explore Incredible Destinations</h1>

        <p>
          Discover India's beautiful tourist places, heritage,
          nature and culture.
        </p>
      </section>

      {/* MAIN CONTENT */}
      <main className="dest-container">

        {/* SEARCH AND FILTERS */}
        <div className="dest-filters">

          <input
            type="text"
            placeholder="Search destination or city..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={selectedState}
            onChange={(event) =>
              setSelectedState(event.target.value)
            }
          >
            <option value="All">All States and UTs</option>

            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>

          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >
            <option value="All">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="dest-clear-button"
            onClick={clearFilters}
          >
            Clear Filters
          </button>

        </div>

        {/* LOADING */}
        {loading && (
          <div className="dest-message">
            <h2>Loading destinations...</h2>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="dest-message dest-error">
            <h2>{error}</h2>
          </div>
        )}

        {/* DESTINATION RESULTS */}
        {!loading && !error && (
          <>
            <div className="dest-results-heading">
              <h2>Explore Indian Destinations</h2>

              <p>
                Showing {filteredDestinations.length} matching
                destination records. Places without working
                photographs are hidden.
              </p>
            </div>

            {filteredDestinations.length > 0 ? (
              <div className="dest-grid">
                {filteredDestinations.map((destination) => (
                  <DestinationCard
                    key={destination._id}
                    destination={destination}
                  />
                ))}
              </div>
            ) : (
              <div className="dest-message">
                <h2>No destinations found.</h2>
                <p>Try another search or change your filters.</p>

                <button
                  type="button"
                  className="dest-clear-button"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}

      </main>

      {/* FOOTER */}
      <footer className="dest-footer">
        <h3>TravelBharat</h3>

        <p>
          Explore the culture, history and beauty of Incredible India.
        </p>

        <p>
          © {new Date().getFullYear()} TravelBharat. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Destinations;
