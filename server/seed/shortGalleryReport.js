
require("dotenv").config();

const connectDB = require("../config/db");
const mongoose = require("mongoose");
const Destination = require("../models/Destination");

async function runReport() {
  try {
    await connectDB();

    const destinations = await Destination.find({})
      .select("placeName images")
      .sort({ placeName: 1 });

    console.log("\nDESTINATIONS WITH FEWER THAN 3 IMAGES\n");

    let count = 0;

    for (const destination of destinations) {
      const images = destination.images || [];

      if (images.length < 3) {
        count++;

        console.log(
          `${count}. ${destination.placeName} — ${images.length} image(s)`
        );
      }
    }

    console.log("\nTotal needing images:", count);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

runReport();
