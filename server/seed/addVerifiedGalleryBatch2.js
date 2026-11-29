
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Destination = require("../models/Destination");

// Images to add to each destination
const galleryImages = {
  "Dudhni Lake": [
    "One type of iland.jpg",
    "Romantic memorable picture.jpg",
    "Wonderful sky with pond.jpg"
  ],

  "Japfu Peak": [
    "Japfu.jpg"
  ],

  "Kavaratti Island": [
    "A beach at Kavaratti, Lakshadweep.jpg",
    "Boat at Kavaratti (5799673473).jpg",
    "Kavaratti Island, Lakshadweep, India 20160324- DSC1618.jpg"
  ],

  "Kaziranga National Park": [
    "KAZIRANGA NATIONAL PARK.jpg",
    "The one-horned rhinoceros of Kaziranga National Park.jpg",
    "Wild Water Buffalo at Kaziranga National Park, Assam, India.jpg"
  ]
};

function getImageName(url) {
  try {
    let name = decodeURIComponent(
      new URL(url).pathname.split("/").pop()
    );

    name = name.replace(/^\d+px-/, "");
    return name.toLowerCase();
  } catch (error) {
    return url.toLowerCase();
  }
}

async function addImages() {
  try {
    await connectDB();

    for (const [placeName, files] of Object.entries(galleryImages)) {
      const destination = await Destination.findOne({ placeName });

      if (!destination) {
        console.log("Destination not found:", placeName);
        continue;
      }

      destination.images = destination.images || [];

      const existingImages = new Set(
        destination.images.map(getImageName)
      );

      let added = 0;

      for (const file of files) {
        if (existingImages.has(file.toLowerCase())) {
          console.log("Already exists:", file);
          continue;
        }

        const imageUrl =
          "https://commons.wikimedia.org/wiki/Special:FilePath/" +
          encodeURIComponent(file) +
          "?width=1200";

        destination.images.push(imageUrl);
        existingImages.add(file.toLowerCase());
        added++;
      }

      if (added > 0) {
        await destination.save();
      }

      console.log(
        `${placeName}: Added ${added}, Total ${destination.images.length}`
      );
    }

    console.log("Batch 2 completed!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

addImages();
