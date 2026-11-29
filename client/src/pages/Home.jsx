
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllDestinations } from "../services/api";

const styles = `
* {
  box-sizing: border-box;
}

.home-page {
  width: 100%;
  min-height: 100vh;
  background: #f5f7f6;
  color: #26332e;
  font-family: Arial, Helvetica, sans-serif;
}

.home-hero {
  min-height: 470px;
  padding: 80px 8%;
  background:
    linear-gradient(rgba(7,35,29,.72), rgba(7,35,29,.72)),
    url("https://images.unsplash.com/photo-1524492412937-b28074a5d7da")
    center/cover no-repeat;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.home-hero h1 {
  font-size: clamp(35px, 5vw, 55px);
  margin: 0 0 20px;
}

.home-hero p {
  max-width: 750px;
  line-height: 1.8;
  font-size: 17px;
}

.home-button {
  display: inline-block;
  margin-top: 20px;
  padding: 14px 28px;
  border-radius: 6px;
  background: #f2c879;
  color: #123c35;
  font-weight: bold;
  text-decoration: none;
}

.home-button:hover {
  background: white;
}

.home-destinations {
  padding: 60px 6%;
}

.home-section-heading {
  text-align: center;
  margin-bottom: 35px;
}

.home-section-heading h2 {
  color: #123c35;
  font-size: 32px;
  margin-bottom: 10px;
}

.home-section-heading p {
  color: #68766e;
  line-height: 1.6;
}

.home-destination-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
}

.home-destination-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,.08);
  display: flex;
  flex-direction: column;
  transition: transform .2s ease;
}

.home-destination-card:hover {
  transform: translateY(-5px);
}

.home-image-container {
  width: 100%;
  height: 230px;
  padding: 8px;
  background: #edf1ee;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.home-destination-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.home-no-image {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #60736a;
  gap: 10px;
  text-align: center;
}

.home-no-image span {
  font-size: 40px;
}

.home-card-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.home-card-content h3 {
  color: #123c35;
  font-size: 20px;
  margin: 0 0 8px;
}

.home-location {
  color: #38836c;
  font-size: 14px;
  margin-bottom: 12px;
}

.home-description {
  color: #68766e;
  font-size: 14px;
  line-height: 1.7;
  flex: 1;
}

.home-details-link {
  display: inline-block;
  background: #123c35;
  color: white;
  text-align: center;
  padding: 12px;
  border-radius: 6px;
  text-decoration: none;
  margin-top: 15px;
}

.home-details-link:hover {
  background: #276b5b;
}

.home-view-all {
  text-align: center;
  margin-top: 40px;
}

.home-view-all a {
  display: inline-block;
  background: #123c35;
  color: white;
  padding: 13px 25px;
  border-radius: 6px;
  text-decoration: none;
}

.home-about {
  padding: 60px 8%;
  background: #e9f0eb;
  text-align: center;
}

.home-about h2 {
  color: #123c35;
  font-size: 30px;
}

.home-about p {
  max-width: 850px;
  margin: 15px auto;
  color: #68766e;
  line-height: 1.8;
}

.home-footer {
  padding: 22px;
  background: #123c35;
  color: white;
  text-align: center;
}

.home-loading {
  padding: 60px;
  text-align: center;
  color: #52645b;
}

@media(max-width: 650px) {
  .home-hero {
    padding: 60px 6%;
  }

  .home-destinations {
    padding: 40px 5%;
  }
}
`;

async function findDestinationImage(placeName) {
  try {
    const wikiResponse = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
        placeName.replace(/ /g, "_")
      )}`
    );

    if (wikiResponse.ok) {
      const wikiData = await wikiResponse.json();

      if (wikiData.thumbnail?.source) {
        return wikiData.thumbnail.source;
      }
    }
  } catch (error) {
    console.log("Wikipedia image lookup unavailable:", placeName);
  }

  try {
    const commonsUrl =
      `https://commons.wikimedia.org/w/api.php?action=query` +
      `&generator=search` +
      `&gsrsearch=${encodeURIComponent(`"${placeName}"`)}` +
      `&gsrnamespace=6` +
      `&gsrlimit=5` +
      `&prop=imageinfo` +
      `&iiprop=url` +
      `&iiurlwidth=900` +
      `&format=json&origin=*`;

    const commonsResponse = await fetch(commonsUrl);

    if (commonsResponse.ok) {
      const commonsData = await commonsResponse.json();

      const pages = Object.values(commonsData.query?.pages || {});

      const matchingPage = pages.find((page) => {
        const title = page.title.toLowerCase().replace(/[^a-z0-9]/g, "");
        const name = placeName.toLowerCase().replace(/[^a-z0-9]/g, "");

        return title.includes(name) || name.includes(title);
      });

      const imageUrl =
        matchingPage?.imageinfo?.[0]?.thumburl ||
        matchingPage?.imageinfo?.[0]?.url;

      if (imageUrl) return imageUrl;
    }
  } catch (error) {
    console.log("Commons image lookup unavailable:", placeName);
  }

  return "";
}

function DestinationImage({ destination }) {
  const databaseImage =
    destination.images?.find(Boolean) ||
    destination.image ||
    "";

  const [image, setImage] = useState(databaseImage);
  const [loadingImage, setLoadingImage] = useState(!databaseImage);

  useEffect(() => {
    let active = true;

    if (databaseImage) {
      setImage(databaseImage);
      setLoadingImage(false);

      return () => {
        active = false;
      };
    }

    async function loadImage() {
      setLoadingImage(true);

      const result = await findDestinationImage(destination.placeName);

      if (active) {
        setImage(result);
        setLoadingImage(false);
      }
    }

    loadImage();

    return () => {
      active = false;
    };
  }, [destination.placeName, databaseImage]);

  return (
    <div className="home-image-container">
      {image ? (
        <img
          className="home-destination-image"
          src={image}
          alt={destination.placeName}
          loading="lazy"
          onError={() => setImage("")}
        />
      ) : (
        <div className="home-no-image">
          <span>📍</span>
          <strong>
            {loadingImage ? "Loading photograph..." : "Image not available"}
          </strong>
        </div>
      )}
    </div>
  );
}

function Home() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDestinations() {
      try {
        const response = await getAllDestinations();

        const data =
          response?.data?.data ||
          response?.data ||
          response?.destinations ||
          response;

        setDestinations(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Unable to load destinations. Please check your server.");
      } finally {
        setLoading(false);
      }
    }

    loadDestinations();
  }, []);

  return (
    <div className="home-page">
      <style>{styles}</style>

      {/* Hero Section */}
      <section className="home-hero">
        <h1>Discover Incredible India</h1>

        <p>
          Explore India's beautiful states, historical monuments,
          natural wonders, spiritual destinations and rich culture
          through TravelBharat.
        </p>

        <Link to="/states" className="home-button">
          Explore States
        </Link>
      </section>

      {/* Popular Destinations */}
      <section className="home-destinations">
        <div className="home-section-heading">
          <h2>Popular Tourist Destinations</h2>
          <p>Discover interesting places across India.</p>
        </div>

        {loading ? (
          <div className="home-loading">Loading destinations...</div>
        ) : error ? (
          <div className="home-loading">{error}</div>
        ) : destinations.length === 0 ? (
          <div className="home-loading">No destinations found.</div>
        ) : (
          <div className="home-destination-grid">
            {destinations.slice(0, 12).map((destination) => {
              const stateName =
                typeof destination.state === "object"
                  ? destination.state?.name
                  : destination.state;

              return (
                <article
                  className="home-destination-card"
                  key={destination._id}
                >
                  <DestinationImage destination={destination} />

                  <div className="home-card-content">
                    <h3>{destination.placeName}</h3>

                    <div className="home-location">
                      {destination.city}
                      {stateName ? `, ${stateName}` : ""}
                    </div>

                    <p className="home-description">
                      {destination.description}
                    </p>

                    <Link
                      to={`/destinations/${destination._id}`}
                      className="home-details-link"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="home-view-all">
          <Link to="/destinations">View All Destinations</Link>
        </div>
      </section>

      {/* About Section */}
      <section className="home-about" id="about">
        <h2>About TravelBharat</h2>

        <p>
          TravelBharat is a tourism information platform designed
          to help visitors explore India state by state. It provides
          information about tourist destinations, their history,
          categories, locations and travel details in one place.
        </p>

        <Link to="/states" className="home-button">
          Start Exploring
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        © {new Date().getFullYear()} TravelBharat. Explore Incredible India.
      </footer>
    </div>
  );
}

export default Home;
