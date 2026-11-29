
require("dotenv").config();

const connectDB = require("../config/db");
const Destination = require("../models/Destination");

function getImageName(imageUrl) {
  try {
    const decodedUrl = decodeURIComponent(imageUrl);
    return decodedUrl.split("/").pop().split("?")[0];
  } catch (error) {
    return imageUrl;
  }
}

async function galleryAudit() {
  try {
    await connectDB();

    console.log("\n========== DESTINATION GALLERY AUDIT ==========\n");

    const destinations = await Destination.find().sort({
      placeName: 1
    });

    for (const destination of destinations) {
      const images = destination.images || [];

      console.log("\n----------------------------------------");
      console.log("DESTINATION:", destination.placeName);
      console.log("TOTAL IMAGES:", images.length);

      if (images.length === 0) {
        console.log("NO IMAGES FOUND");
      } else {
        images.forEach((image, index) => {
          console.log(`\nImage ${index + 1}:`);
          console.log("Filename:", getImageName(image));
          console.log("URL:", image);
        });
      }
    }

    console.log("\n========== SUMMARY ==========");
    console.log("Total destinations:", destinations.length);

    const complete = destinations.filter(
      destination => (destination.images || []).length >= 3
    ).length;

    const incomplete = destinations.length - complete;

    console.log("Destinations with 3+ images:", complete);
    console.log("Destinations with fewer than 3:", incomplete);

    console.log("\nAUDIT COMPLETED SUCCESSFULLY");

    process.exit(0);
  } catch (error) {
    console.error("AUDIT ERROR:", error);
    process.exit(1);
  }
}

galleryAudit();
