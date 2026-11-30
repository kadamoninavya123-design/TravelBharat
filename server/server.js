
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// MIDDLEWARE
app.use(cors({
  origin: [
    "https://travel-bharat-blond.vercel.app",
    "http://localhost:5173"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// HOME API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to TravelBharat API"
  });
});

// TEST API
app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TravelBharat Backend is Working!"
  });
});

// PUBLIC API ROUTES
app.use("/api/states", require("./routes/stateRoutes"));
app.use("/api/destinations", require("./routes/destinationRoutes"));

// ADMIN API ROUTES
app.use("/api/admin", require("./routes/adminRoutes"));

// 404 ROUTE - MUST BE LAST
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found"
  });
});

// SERVER PORT
const PORT = process.env.PORT || 5000;

// START SERVER
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`TravelBharat server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
