
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Destination = require("../models/Destination");

const TARGET_IMAGES = 3;

function getImageKey(url) {
  try {
    let filename = decodeURIComponent(
      new URL(url).pathname.split("/").pop()
    );
    filename = filename.replace(/^\d+px-/, "");
    return filename.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

async function searchImages(placeName, city) {
  const searchText = `${placeName} ${city || ""} India`.trim();

  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: searchText,
    gsrnamespace: "6",
    gsrlimit: "15",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "1200",
    format: "json"
  });

  const response = await fetch(
    "https://commons.wikimedia.org/w/api.php?" + params,
    {
      headers: {
        "User-Agent": "TravelBharatGallery/1.0"
      }
    }
  );

  if (!response.ok) {
    throw new Error(`Wikimedia error: ${response.status}`);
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

    const destinations = await Destination.find({
      $expr: {
        $lt: [
          { $size: { $ifNull: ["$images", []] } },
          TARGET_IMAGES
        ]
      }
    });

    console.log("Destinations to update:", destinations.length);
    console.log("--------------------------------");

    let totalAdded = 0;

    for (const destination of destinations) {
      try {
        destination.images = destination.images || [];

        const needed = TARGET_IMAGES - destination.images.length;

        const existingKeys = new Set(
          destination.images.map(getImageKey)
        );

        const candidates = await searchImages(
          destination.placeName,
          destination.city
        );

        let added = 0;

        for (const candidate of candidates) {
          const key = getImageKey(candidate.url);

          if (existingKeys.has(key)) continue;

          destination.images.push(candidate.url);
          existingKeys.add(key);
          added++;

          console.log(
            `${destination.placeName}: ${candidate.title}`
          );

          if (added >= needed) break;
        }

        if (added > 0) {
          await destination.save();
        }

        totalAdded += added;

        console.log(
          `${destination.placeName}: Added ${added}, Total ${destination.images.length}`
        );
      } catch (error) {
        console.log(
          `Skipped ${destination.placeName}: ${error.message}`
        );
      }

      // Avoid sending too many requests to Wikimedia
      await new Promise(resolve => setTimeout(resolve, 1200));
    }

    console.log("--------------------------------");
    console.log("GALLERY UPDATE COMPLETED");
    console.log("Destinations processed:", destinations.length);
    console.log("Total images added:", totalAdded);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

run();
