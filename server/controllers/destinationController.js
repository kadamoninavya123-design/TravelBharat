const Destination = require("../models/Destination");

// GET /api/destinations
const getAllDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find()
      .populate("state", "name slug capital")
      .sort({ placeName: 1 });

    res.status(200).json({
      success: true,
      count: destinations.length,
      data: destinations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch destinations",
      error: error.message
    });
  }
};

// GET /api/destinations/:id
const getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id)
      .populate("state", "name slug capital");

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found"
      });
    }

    res.status(200).json({
      success: true,
      data: destination
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid destination ID or failed to fetch destination",
      error: error.message
    });
  }
};

// POST /api/destinations
const createDestination = async (req, res) => {
  try {
    const destination = await Destination.create(req.body);

    res.status(201).json({
      success: true,
      message: "Destination created successfully",
      data: destination
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Could not create destination",
      error: error.message
    });
  }
};

// PUT /api/destinations/:id
const updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("state", "name slug capital");

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Destination updated successfully",
      data: destination
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Could not update destination",
      error: error.message
    });
  }
};

// DELETE /api/destinations/:id
const deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Destination deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Could not delete destination",
      error: error.message
    });
  }
};

// GET /api/destinations/search
const searchDestinations = async (req, res) => {
  try {
    const { keyword, category, city, state } = req.query;
    const filter = {};

    if (keyword) {
      filter.$or = [
        { placeName: { $regex: keyword, $options: "i" } },
        { city: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } }
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (city) {
      filter.city = { $regex: city, $options: "i" };
    }

    if (state) {
      const State = require("../models/State");
      const matchingStates = await State.find({
        $or: [
          { name: { $regex: state, $options: "i" } },
          { slug: { $regex: state, $options: "i" } }
        ]
      }).select("_id");

      filter.state = { $in: matchingStates.map((item) => item._id) };
    }

    const destinations = await Destination.find(filter)
      .populate("state", "name slug capital")
      .sort({ placeName: 1 });

    res.status(200).json({
      success: true,
      count: destinations.length,
      data: destinations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Search failed",
      error: error.message
    });
  }
};

module.exports = {
  getAllDestinations,
  getDestinationById,
  createDestination,
  updateDestination,
  deleteDestination,
  searchDestinations
};