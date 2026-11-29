
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getDestinationById } from "../services/api";
import "./DestinationDetails.css";

function DestinationDetails() {
  const { id } = useParams();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchDestination = async () => {
      try {
        setLoading(true);
        setError("");
        setDestination(null);

        if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
          throw new Error(
            "Invalid destination ID. Please open a destination using View Details."
          );
        }

        const response = await getDestinationById(id);

        const data =
          response?.data?.data ||
          response?.data?.destination ||
          response?.data ||
          response?.destination ||
          response;

        if (!data || !data._id) {
          throw new Error("Destination not found.");
        }

        if (active) {
          setDestination(data);
        }
      } catch (err) {
        console.error("Destination fetching error:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Unable to load destination details."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchDestination();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="destination-details-page">
        <div className="destination-loading">
          <h2>Loading destination details...</h2>
        </div>
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="destination-details-page">
        <div className="destination-error">
          <h2>{error || "Destination not found."}</h2>
          <Link to="/destinations">Back to Destinations</Link>
        </div>
      </div>
    );
  }

  // Collect all available images and remove duplicates.
  const allImages = [
    ...(Array.isArray(destination.images) ? destination.images : []),
    ...(destination.image ? [destination.image] : [])
  ].filter(
    (image, index, array) =>
      typeof image === "string" &&
      image.trim() !== "" &&
      array.indexOf(image) === index
  );

  const mainImage = allImages[0] || "";
  const galleryImages = allImages.slice(1);

  const stateName =
    destination.state && typeof destination.state === "object"
      ? destination.state.name || ""
      : destination.state || "";

  const mapLink =
    destination.location?.mapLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${destination.placeName || ""} ${destination.city || ""} ${stateName} India`
    )}`;

  return (
    <div className="destination-details-page">

      {/* HERO SECTION */}
      <section className="destination-details-hero">
        {mainImage && (
          <img
            src={mainImage}
            alt={`${destination.placeName} main view`}
            className="destination-hero-image"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        )}

        <div className="destination-hero-overlay">
          <span className="details-category">
            {destination.category || "Tourism"}
          </span>

          <h1>{destination.placeName}</h1>

          <p>
            {destination.city || ""}
            {stateName ? `, ${stateName}` : ""}
          </p>
        </div>
      </section>

      <main className="destination-details-container">

        <Link to="/destinations" className="details-back-button">
          ← Back to All Destinations
        </Link>

        {/* MAIN PHOTO */}
        <section className="details-section">
          <h2>{destination.placeName}</h2>

          {mainImage ? (
            <div className="destination-main-photo">
              <img
                src={mainImage}
                alt={destination.placeName}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>
          ) : (
            <div className="destination-photo-placeholder">
              Photograph not available yet
            </div>
          )}
        </section>

        {/* ABOUT */}
        <section className="details-section">
          <h2>About {destination.placeName}</h2>

          <p>
            {destination.description ||
              "Destination information will be updated soon."}
          </p>
        </section>

        {/* HISTORY */}
        <section className="details-section">
          <h2>Historical Significance</h2>

          <p>
            {destination.historicalSignificance ||
              "Historical information will be updated soon."}
          </p>
        </section>

        {/* TRAVEL INFORMATION */}
        <section className="details-section">
          <h2>Travel Information</h2>

          <div className="details-info-grid">

            <div className="details-info-card">
              <span>📍</span>
              <h3>Location</h3>
              <p>
                {destination.location?.address ||
                  `${destination.placeName}, ${destination.city || ""}, India`}
              </p>
            </div>

            <div className="details-info-card">
              <span>📅</span>
              <h3>Best Time to Visit</h3>
              <p>{destination.bestTimeToVisit || "Not available"}</p>
            </div>

            <div className="details-info-card">
              <span>🎟️</span>
              <h3>Entry Fee</h3>
              <p>{destination.entryFee || "Not specified"}</p>
            </div>

            <div className="details-info-card">
              <span>🕒</span>
              <h3>Visiting Timings</h3>
              <p>{destination.timings || "Not specified"}</p>
            </div>

            <div className="details-info-card">
              <span>🏙️</span>
              <h3>City</h3>
              <p>{destination.city || "Not specified"}</p>
            </div>

            <div className="details-info-card">
              <span>🗺️</span>
              <h3>State / UT</h3>
              <p>{stateName || "India"}</p>
            </div>

          </div>
        </section>

        {/* NEARBY ATTRACTIONS */}
        <section className="details-section">
          <h2>Nearby Attractions</h2>

          {Array.isArray(destination.nearbyAttractions) &&
          destination.nearbyAttractions.length > 0 ? (
            <ul className="nearby-attractions-list">
              {destination.nearbyAttractions.map((place, index) => (
                <li key={`${place}-${index}`}>{place}</li>
              ))}
            </ul>
          ) : (
            <p>
              Nearby attraction information will be updated soon.
            </p>
          )}
        </section>

        {/* PHOTO GALLERY */}
        <section className="details-section">
          <h2>Photo Gallery</h2>

          <p className="gallery-description">
            Explore more photographs of {destination.placeName}.
          </p>

          {galleryImages.length > 0 ? (
            <div className="destination-gallery">
              {galleryImages.map((image, index) => (
                <div
                  className="destination-gallery-item"
                  key={`${image}-${index}`}
                >
                  <img
                    src={image}
                    alt={`${destination.placeName} gallery photo ${index + 1}`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.parentElement.style.display = "none";
                    }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p>
              Additional photographs have not been added to this
              destination yet.
            </p>
          )}
        </section>

        {/* GOOGLE MAPS */}
        <section className="details-section">
          <h2>Explore on Google Maps</h2>

          <p>
            View the location, directions and surrounding attractions.
          </p>

          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="details-map-button"
          >
            View Location on Google Maps
          </a>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="details-footer">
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

export default DestinationDetails;
