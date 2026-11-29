
require("dotenv").config();

const mongoose = require("mongoose");
const Destination = require("../models/Destination");

async function checkGalleryImages() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const destinations = await Destination.find()
      .sort({ placeName: 1 });

    let belowThree = 0;
    let threeOrMore = 0;

    console.log("\n===== GALLERY IMAGE REPORT =====\n");

    for (const destination of destinations) {
      const images = Array.isArray(destination.images)
        ? [...new Set(destination.images.filter(Boolean))]
        : [];

      console.log(
        `${destination.placeName}: ${images.length} images`
      );

      if (images.length < 3) {
        belowThree++;
      } else {
        threeOrMore++;
      }
    }

    console.log("\n===== SUMMARY =====");
    console.log("Total destinations:", destinations.length);
    console.log("Destinations with 3+ images:", threeOrMore);
    console.log("Destinations with fewer than 3:", belowThree);

  } catch (error) {
    console.error("ERROR:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

checkGalleryImages();
