
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Destination = require("../models/Destination");

const galleryImages = {
  "Keibul Lamjao National Park": [
    "Keibul Lamjao National Park.jpg",
    "Sangai deer Keibul Lamjao.jpg",
    "Floating biomass Keibul Lamjao National Park.jpg"
  ],

  "Khajuraho Temples": [
    "Khajuraho temples.jpg",
    "Kandariya Mahadeva Temple Khajuraho.jpg",
    "Lakshmana Temple Khajuraho.jpg"
  ],

  "Konark Sun Temple": [
    "Konark Sun Temple.jpg",
    "Konark Sun Temple wheel.jpg",
    "Konark temple Odisha.jpg"
  ],

  "Kurukshetra": [
    "Brahma Sarovar Kurukshetra.jpg",
    "Jyotisar Kurukshetra.jpg",
    "Krishna Museum Kurukshetra.jpg"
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

      if (added) await destination.save();

      console.log(
        `${placeName}: Added ${added}, Total ${destination.images.length}`
      );
    }

    console.log("Batch 3 completed!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

addImages();

