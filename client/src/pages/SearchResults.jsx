
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getAllDestinations } from "../services/api";

function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllDestinations();
        const records = Array.isArray(response)
          ? response
          : response.data || [];

        setDestinations(records);
      } catch (err) {
        console.error("Error loading destinations:", err);
        setError("Unable to load destinations. Please check your backend.");
      } finally {
        setLoading(false);
      }
    };

    loadDestinations();
  }, []);

  const filteredDestinations = destinations.filter((destination) => {
    const searchText = keyword.toLowerCase();

    return (
      destination.placeName?.toLowerCase().includes(searchText) ||
      destination.city?.toLowerCase().includes(searchText) ||
      destination.category?.toLowerCase().includes(searchText) ||
      destination.state?.name?.toLowerCase().includes(searchText)
    );
  });

  const handleSearch = (event) => {
    const value = event.target.value;

    if (value.trim()) {
      setSearchParams({ keyword: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1>Search Destinations</h1>
        <p>Find beautiful places to explore across India</p>

        <input
          type="text"
          placeholder="Search place, city, state or category..."
          value={keyword}
          onChange={handleSearch}
          style={styles.searchInput}
        />
      </div>

      {loading && <p style={styles.message}>Loading destinations...</p>}

      {error && <p style={styles.error}>{error}</p>}

      {!loading && !error && (
        <>
          <h2 style={styles.resultHeading}>
            {filteredDestinations.length} destinations found
          </h2>

          {filteredDestinations.length === 0 ? (
            <p style={styles.message}>No matching destinations found.</p>
          ) : (
            <div style={styles.grid}>
              {filteredDestinations.map((destination) => (
                <div style={styles.card} key={destination._id}>
                  {destination.images?.[0] ? (
                    <img
                      src={destination.images[0]}
                      alt={destination.placeName}
                      style={styles.image}
                    />
                  ) : (
                    <div style={styles.noImage}>Image coming soon</div>
                  )}

                  <div style={styles.cardContent}>
                    <h3>{destination.placeName}</h3>

                    <p>
                      {destination.city}
                      {destination.state?.name
                        ? `, ${destination.state.name}`
                        : ""}
                    </p>

                    <span style={styles.category}>
                      {destination.category}
                    </span>

                    <p style={styles.description}>
                      {destination.description}
                    </p>

                    {/* IMPORTANT: use MongoDB _id, not array index */}
                    <Link
                      to={`/destinations/${destination._id}`}
                      style={styles.button}
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 6%",
    background: "#f4f7f5",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    textAlign: "center",
    marginBottom: "35px",
  },
  searchInput: {
    width: "min(600px, 90%)",
    padding: "15px",
    marginTop: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
  },
  resultHeading: {
    color: "#173f35",
    marginBottom: "25px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
  },
  card: {
    background: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
  },
  image: {
    width: "100%",
    height: "210px",
    objectFit: "cover",
    display: "block",
  },
  noImage: {
    height: "210px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#e5ece8",
    color: "#52665d",
  },
  cardContent: {
    padding: "18px",
  },
  category: {
    display: "inline-block",
    background: "#e3f1e9",
    color: "#174d3d",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
  },
  description: {
    color: "#626b66",
    lineHeight: 1.5,
    marginTop: "12px",
  },
  button: {
    display: "inline-block",
    background: "#123f35",
    color: "white",
    textDecoration: "none",
    padding: "11px 18px",
    borderRadius: "6px",
    marginTop: "10px",
  },
  message: {
    textAlign: "center",
    padding: "30px",
  },
  error: {
    textAlign: "center",
    color: "red",
  },
};

export default SearchResults;
