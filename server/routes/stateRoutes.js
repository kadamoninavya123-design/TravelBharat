
const express = require("express");

const router = express.Router();

const {
  getAllStates,
  getStateBySlug,
  searchStates,
  filterStates
} = require("../controllers/stateController");

// Get all states
router.get("/", getAllStates);

// Search states
router.get("/search", searchStates);

// Filter states
router.get("/filter", filterStates);

// Get one state
router.get("/:slug", getStateBySlug);

module.exports = router;
