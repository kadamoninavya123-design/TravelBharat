
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Destination = require("../models/Destination");

const places = [
  { name: "Mahabodhi Temple", search: "Mahabodhi Temple Bodh Gaya" },
  { name: "Majuli Island", search: "Majuli Island Assam" },
  { name: "Meenakshi Amman Temple", search: "Meenakshi Amman Temple Madurai" },
  { name: "Munnar", search: "Munnar Kerala" }
];

async function getImages(search) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: search,
    gsrnamespace: "6",
    gsrlimit: "5",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "1200",
    format: "json"
  });

  const response = await fetch(
    "https://commons.wikimedia.org/w/api.php?" + params
  );

  if (!response.ok) {
    throw new Error("Wikimedia API error: " + response.status);
  }

  const data = await response.json();

  return Object.values(data.query?.pages || {})
    .map(page => page.imageinfo?.[0]?.thumburl)
    .filter(Boolean)
    .slice(0, 3);
}

async function run() {
  try {
    await connectDB();

    for (const place of places) {
      const destination = await Destination.findOne({
        placeName: place.name
      });

      if (!destination) {
        console.log("Not found:", place.name);
        continue;
      }

      const images = await getImages(place.search);
      destination.images = destination.images || [];

      let added = 0;

      for (const url of images) {
        if (!destination.images.includes(url)) {
          destination.images.push(url);
          added++;
        }
      }

      if (added) await destination.save();

      console.log(
        `${place.name}: Added ${added}, Total ${destination.images.length}`
      );

      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log("Batch 5 completed!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

run();
