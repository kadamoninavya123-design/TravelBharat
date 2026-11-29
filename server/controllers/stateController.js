
const State = require("../models/State");

// 1. Get all states and union territories
const getAllStates = async (req, res) => {
  try {
    const states = await State.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: states.length,
      data: states
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch states",
      error: error.message
    });
  }
};

// 2. Get state by slug
const getStateBySlug = async (req, res) => {
  try {
    const state = await State.findOne({
      slug: req.params.slug
    });

    if (!state) {
      return res.status(404).json({
        success: false,
        message: "State not found"
      });
    }

    res.status(200).json({
      success: true,
      data: state
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch state",
      error: error.message
    });
  }
};

// 3. Search states by name
const searchStates = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const states = await State.find({
      name: { $regex: keyword, $options: "i" }
    });

    res.status(200).json({
      success: true,
      count: states.length,
      data: states
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Search failed",
      error: error.message
    });
  }
};

// 4. Filter by type
const filterStates = async (req, res) => {
  try {
    const { type } = req.query;

    if (!["State", "Union Territory"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Type must be State or Union Territory"
      });
    }

    const states = await State.find({ type });

    res.status(200).json({
      success: true,
      count: states.length,
      data: states
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Filtering failed",
      error: error.message
    });
  }
};

module.exports = {
  getAllStates,
  getStateBySlug,
  searchStates,
  filterStates
};
