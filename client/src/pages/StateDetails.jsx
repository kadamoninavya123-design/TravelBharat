
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getStateBySlug,
  getAllDestinations
} from "../services/api";
import "./StateDetails.css";

// Get state name from either an object or string
function getStateName(state) {
  if (typeof state === "object" && state !== null) {
    return state.name || "";
  }

  return typeof state === "string" ? state : "";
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

  const [imageIndex, setImageIndex] = useState(0);

  const placeName = destination.placeName || "Tourist Place";
  const city = destination.city || "";
  const category = destination.category || "Tourism";

  const currentImage = images[imageIndex] || "";

  const mapLink =
    destination.location?.mapLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${placeName} ${city} India`
    )}`;

  function handleImageError() {
    setImageIndex((previousIndex) => previousIndex + 1);
  }

  return (
    <article className="sd-card">

      {/* DESTINATION IMAGE */}
      <div className="sd-card-image">
        {currentImage ? (
          <img
            src={currentImage}
            alt={placeName}
            loading="lazy"
            onError={handleImageError}
          />
        ) : (
          <div className="sd-no-image">
            <span>📷</span>
            <p>Photograph coming soon</p>
          </div>
        )}

        <span className="sd-category">
          {category}
        </span>
      </div>

      {/* DESTINATION INFORMATION */}
      <div className="sd-card-content">
        <h3>{placeName}</h3>

        <p className="sd-city">
          📍 {city || "India"}
        </p>

        <p className="sd-description">
          {destination.description ||
            "Explore this beautiful tourist destination in India."}
        </p>

        <div className="sd-card-buttons">

          <Link
            to={`/destinations/${destination._id}`}
            className="sd-details-btn"
          >
            View Details →
          </Link>

          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="sd-location-btn"
          >
            View Location 📍
          </a>

        </div>
      </div>
    </article>
  );
}

function StateDetails() {
  // App.jsx route: /states/:id
  // States.jsx passes the state slug in this parameter.
  const { id } = useParams();

  const [state, setState] = useState(null);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchStateDetails() {
      try {
        setLoading(true);
        setError("");
        setState(null);
        setDestinations([]);

        if (!id) {
          throw new Error("State slug is missing.");
        }

        const [stateResponse, destinationResponse] =
          await Promise.all([
            getStateBySlug(id),
            getAllDestinations()
          ]);

        // Extract state response
        const stateData =
          stateResponse?.data?.data ||
          stateResponse?.data?.state ||
          stateResponse?.data ||
          stateResponse?.state ||
          stateResponse;

        // Extract destination response
        const destinationData =
          destinationResponse?.data?.data ||
          destinationResponse?.data?.destinations ||
          destinationResponse?.data ||
          destinationResponse?.destinations ||
          destinationResponse;

        if (!stateData || !stateData._id) {
          throw new Error(
            "State information not found. Please check the state slug and API."
          );
        }

        if (!Array.isArray(destinationData)) {
          throw new Error("Unable to load destination records.");
        }

        // Find destinations belonging to this state
        const filteredDestinations = destinationData.filter(
          (destination) => {
            const destinationState = destination.state;

            if (!destinationState) {
              return false;
            }

            const destinationStateId =
              typeof destinationState === "object"
                ? destinationState._id
                : destinationState;

            const destinationStateSlug =
              typeof destinationState === "object"
                ? destinationState.slug
                : "";

            const destinationStateName =
              getStateName(destinationState);

            const sameId =
              String(destinationStateId) === String(stateData._id);

            const sameSlug =
              destinationStateSlug &&
              stateData.slug &&
              destinationStateSlug.toLowerCase() ===
                stateData.slug.toLowerCase();

            const sameName =
              destinationStateName &&
              stateData.name &&
              destinationStateName.toLowerCase() ===
                stateData.name.toLowerCase();

            return Boolean(sameId || sameSlug || sameName);
          }
        );

        if (active) {
          setState(stateData);
          setDestinations(filteredDestinations);
        }

      } catch (err) {
        console.error("State details error:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load state details."
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchStateDetails();

    return () => {
      active = false;
    };
  }, [id]);

  // LOADING
  if (loading) {
    return (
      <div className="state-details-page">
        <div className="sd-loading">
          <h2>Loading state details...</h2>
        </div>
      </div>
    );
  }

  // ERROR
  if (error || !state) {
    return (
      <div className="state-details-page">
        <div className="sd-error">
          <h2>{error || "State not found."}</h2>

          <Link to="/states">
            ← Back to States
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="state-details-page">

      {/* STATE HERO */}
      <section className="sd-hero">

        {state.image && (
          <img
            className="sd-hero-image"
            src={state.image}
            alt={state.name}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        )}

        <div className="sd-hero-overlay">
          <span className="sd-state-type">
            {state.type || "Indian Region"}
          </span>

          <h1>Explore {state.name}</h1>

          <p>
            Discover the culture, history, traditions and
            beautiful tourist destinations of {state.name}.
          </p>
        </div>
      </section>

      {/* STATE INFORMATION */}
      <section className="sd-state-info">

        <div>
          <span className="sd-info-label">Capital</span>
          <h3>{state.capital || "Not specified"}</h3>
        </div>

        <div>
          <span className="sd-info-label">Region</span>
          <h3>{state.type || "India"}</h3>
        </div>

        <div>
          <span className="sd-info-label">Destinations</span>
          <h3>{destinations.length}</h3>
        </div>

      </section>

      {/* ABOUT STATE */}
      <section className="sd-about">
        <h2>About {state.name}</h2>

        <p>
          {state.description ||
            `Explore the culture, heritage and attractions of ${state.name}.`}
        </p>
      </section>

      {/* DESTINATIONS */}
      <section className="sd-destinations">

        <div className="sd-section-heading">
          <div>
            <span>EXPLORE THE REGION</span>

            <h2>Popular Destinations</h2>

            <p>
              Discover beautiful places to visit in {state.name}.
            </p>
          </div>
        </div>

        {destinations.length === 0 ? (
          <div className="sd-empty">
            <h3>No destinations available</h3>

            <p>
              Destinations for this state have not been added yet.
            </p>
          </div>
        ) : (
          <div className="sd-grid">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination._id}
                destination={destination}
              />
            ))}
          </div>
        )}

        <div className="sd-back">
          <Link to="/states">
            ← Back to All States
          </Link>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="sd-footer">
        <h2>TravelBharat</h2>

        <p>
          Discover India, one destination at a time.
        </p>

        <p>
          © {new Date().getFullYear()} TravelBharat.
          All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default StateDetails;
