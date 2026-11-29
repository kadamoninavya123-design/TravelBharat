
const mongoose = require("mongoose");
require("dotenv").config();

const State = require("../models/State");
const Destination = require("../models/Destination");

async function checkDestinationCount() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("\n========== TRAVELBHARAT DESTINATION REPORT ==========\n");

    const states = await State.find().sort({ name: 1 });

    for (const state of states) {
      const total = await Destination.countDocuments({
        state: state._id
      });

      const withImages = await Destination.countDocuments({
        state: state._id,
        images: { $exists: true, $ne: [] }
      });

      console.log(
        `${state.name} (${state.type})`
      );

      console.log(`Total destinations: ${total}`);
      console.log(`Destinations with images: ${withImages}`);
      console.log("-----------------------------------------");
    }

    const totalStates = states.length;
    const totalDestinations = await Destination.countDocuments();

    console.log("\nTotal States and UTs:", totalStates);
    console.log("Total Destinations:", totalDestinations);

  } catch (error) {
    console.error("Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

checkDestinationCount();
