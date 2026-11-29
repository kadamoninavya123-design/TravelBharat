
const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema(
  {
    placeName: {
      type: String,
      required: true,
      trim: true
    },

    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true
    },

    city: {
      type: String,
      required: true
    },

    category: {
      type: String,
      enum: [
        "Heritage",
        "Nature",
        "Adventure",
        "Religious"
      ],
      required: true
    },

    description: {
      type: String,
      required: true
    },

    historicalSignificance: {
      type: String,
      default: ""
    },

    bestTimeToVisit: {
      type: String,
      required: true
    },

    entryFee: {
      type: String,
      default: "Not specified"
    },

    timings: {
      type: String,
      default: "Not specified"
    },

    nearbyAttractions: [
      {
        type: String
      }
    ],

    location: {
      address: {
        type: String,
        default: ""
      },
      mapLink: {
        type: String,
        default: ""
      }
    },

    images: [
      {
        type: String
      }
    ],

    isVerified: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const Destination = mongoose.model(
  "Destination",
  destinationSchema
);

module.exports = Destination;
