
const mongoose = require("mongoose");
require("dotenv").config();

const State = require("../models/State");
const Destination = require("../models/Destination");

async function showAllDestinations() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const states = await State.find().sort({ name: 1 });

    console.log("\n========== TRAVELBHARAT DESTINATIONS ==========\n");

    for (const state of states) {
      const destinations = await Destination.find({
        state: state._id
      }).sort({ placeName: 1 });

      console.log(`\n${state.name} (${destinations.length})`);
      console.log("--------------------------------------");

      destinations.forEach((destination, index) => {
        console.log(
          `${index + 1}. ${destination.placeName} | City: ${destination.city} | Images: ${destination.images?.length || 0}`
        );
      });
    }

  } catch (error) {
    console.error("Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

showAllDestinations();
