
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Destination = require("../models/Destination");

const galleryImages = {
  "Living Root Bridges": [
    "Living root bridge Meghalaya.jpg",
    "Double Decker Living Root Bridge Nongriat.jpg",
    "Living Root Bridge Meghalaya India.jpg"
  ],

  "Loktak Lake": [
    "Loktak Lake Manipur.jpg",
    "Phumdis Loktak Lake.jpg",
    "Keibul Lamjao Loktak Lake.jpg"
  ],

  "Lonavala": [
    "Lonavala hill station.jpg",
    "Tiger Point Lonavala.jpg",
    "Bhushi Dam Lonavala.jpg"
  ],

  "Magnetic Hill": [
    "Magnetic Hill Ladakh.jpg",
    "Magnetic Hill Leh Ladakh India.jpg",
    "Magnetic Hill road Ladakh.jpg"
  ]
};

async function addImages() {
  try {
    await connectDB();

    for (const [placeName, files] of Object.entries(galleryImages)) {
      const destination = await Destination.findOne({ placeName });

      if (!destination) {
        console.log("Not found:", placeName);
        continue;
      }

      destination.images = destination.images || [];

      const existing = new Set(
        destination.images.map(url => {
          try {
            return decodeURIComponent(
              new URL(url).pathname.split("/").pop()
            ).replace(/^\d+px-/, "").toLowerCase();
          } catch {
            return url.toLowerCase();
          }
        })
      );

      let added = 0;

      for (const file of files) {
        if (existing.has(file.toLowerCase())) continue;

        const url =
          "https://commons.wikimedia.org/wiki/Special:FilePath/" +
          encodeURIComponent(file) +
          "?width=1200";

        destination.images.push(url);
        existing.add(file.toLowerCase());
        added++;
      }

      if (added > 0) await destination.save();

      console.log(
        `${placeName}: Added ${added}, Total ${destination.images.length}`
      );
    }

    console.log("Batch 4 completed!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

addImages();
