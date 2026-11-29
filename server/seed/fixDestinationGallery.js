
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Destination = require("../models/Destination");

const corrections = {
  "Victoria Memorial": [
    "Victoria_Memorial,_London",
    "Winged_Victory,_Victoria_Memorial,_London",
    "Memorial_a_Victoria"
  ],

  "Vantawng Falls": [
    "Tuirihiau_falls"
  ],

  "Yadadri Temple": [
    "Yadagirigutta_laddu"
  ]
};

function getImageKey(url) {
  try {
    const pathname = new URL(url).pathname;
    let filename = decodeURIComponent(pathname.split("/").pop());

    filename = filename.replace(/^\d+px-/, "");

    return filename.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

async function fixDestinationGallery() {
  try {
    await connectDB();

    const destinations = await Destination.find({});
    let updatedCount = 0;

    for (const destination of destinations) {
      const originalImages = destination.images || [];
      const badNames = corrections[destination.placeName] || [];

      const filteredImages = originalImages.filter((url) => {
        let decodedUrl = url;

        try {
          decodedUrl = decodeURIComponent(url);
        } catch {}

        return !badNames.some((badName) =>
          decodedUrl.toLowerCase().includes(badName.toLowerCase())
        );
      });

      const uniqueImages = [];
      const seen = new Set();

      for (const url of filteredImages) {
        const key = getImageKey(url);

        if (!seen.has(key)) {
          seen.add(key);
          uniqueImages.push(url);
        }
      }

      const changed =
        uniqueImages.length !== originalImages.length ||
        uniqueImages.some((url, index) => url !== originalImages[index]);

      if (changed) {
        destination.images = uniqueImages;
        await destination.save();

        updatedCount++;

        console.log(
          `${destination.placeName}: ${originalImages.length} -> ${uniqueImages.length}`
        );
      }
    }

    console.log("--------------------------------");
    console.log("Gallery correction completed");
    console.log("Destinations updated:", updatedCount);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

fixDestinationGallery();
