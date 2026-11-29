
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("adminToken", data.token);

      navigate("/admin/dashboard");

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleLogin} style={styles.form}>
        <h1 style={styles.heading}>TravelBharat</h1>

        <h2 style={styles.subheading}>Admin Login</h2>

        <p style={styles.description}>
          Login to manage your tourism website.
        </p>

        {error && <p style={styles.error}>{error}</p>}

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        <button
          type="submit"
          disabled={loading}
          style={styles.button}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <Link to="/" style={styles.link}>
          Back to Home
        </Link>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#edf4ef",
    padding: "20px"
  },
  form: {
    background: "white",
    padding: "35px",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 5px 25px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  heading: {
    color: "#e56b24",
    textAlign: "center",
    fontSize: "30px"
  },
  subheading: {
    textAlign: "center",
    color: "#174b37"
  },
  description: {
    textAlign: "center",
    color: "#777",
    marginBottom: "15px"
  },
  input: {
    padding: "13px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px"
  },
  button: {
    padding: "13px",
    background: "#174b37",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px"
  },
  error: {
    color: "red",
    background: "#ffeaea",
    padding: "10px",
    borderRadius: "5px"
  },
  link: {
    textAlign: "center",
    color: "#174b37",
    marginTop: "12px"
  }
};

export default AdminLogin;
