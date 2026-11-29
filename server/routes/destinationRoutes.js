
const express = require("express");
const router = express.Router();

const adminAuth = require("../middleware/adminAuth");

const {
  getAllDestinations,
  getDestinationById,
  createDestination,
  updateDestination,
  deleteDestination,
  searchDestinations
} = require("../controllers/destinationController");

// PUBLIC ROUTES
router.get("/", getAllDestinations);
router.get("/search", searchDestinations);
router.get("/:id", getDestinationById);

// ADMIN PROTECTED ROUTES
router.post("/", adminAuth, createDestination);
router.put("/:id", adminAuth, updateDestination);
router.delete("/:id", adminAuth, deleteDestination);

module.exports = router;
