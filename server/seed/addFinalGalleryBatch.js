require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Destination = require("../models/Destination");

const places = [
  {
    name: "Japfu Peak",
    search: "Japfu Peak Nagaland"
  },
  {
    name: "Phawngpui",
    search: "Phawngpui Blue Mountain Mizoram"
  },
  {
    name: "Radhanagar Beach",
    search: "Radhanagar Beach Havelock Island"
  },
  {
    name: "The Ridge",
    search: "The Ridge Shimla Himachal Pradesh"
  }
];

async function getImages(search) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: search,
    gsrnamespace: "6",
    gsrlimit: "10",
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
    .filter(page => page.imageinfo?.[0]?.thumburl)
    .map(page => ({
      title: page.title,
      url: page.imageinfo[0].thumburl
    }));
}

async function run() {
  try {
    await connectDB();

    let processed = 0;
    let totalAdded = 0;

    for (const place of places) {
      const destination = await Destination.findOne({
        placeName: place.name
      });

      if (!destination) {
        console.log("Destination not found:", place.name);
        continue;
      }

      destination.images = destination.images || [];

      const required = Math.max(0, 3 - destination.images.length);

      if (required === 0) {
        console.log(`${place.name}: Already has 3 or more images`);
        processed++;
        continue;
      }

      const candidates = await getImages(place.search);
      let added = 0;

      for (const candidate of candidates) {
        if (added >= required) break;

        if (!destination.images.includes(candidate.url)) {
          destination.images.push(candidate.url);
          console.log(`${place.name}: ${candidate.title}`);
          added++;
        }
      }

      if (added > 0) {
        await destination.save();
      }

      totalAdded += added;
      processed++;

      console.log(
        `${place.name}: Added ${added}, Total ${destination.images.length}`
      );

      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log("--------------------------------");
    console.log("FINAL GALLERY UPDATE COMPLETED");
    console.log("Destinations processed:", processed);
    console.log("Total images added:", totalAdded);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

run();