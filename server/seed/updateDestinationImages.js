
const mongoose = require("mongoose");
require("dotenv").config();

const Destination = require("../models/Destination");

const aliases = {
  "Brihadeeswarar Temple": "Brihadisvara Temple",
  "Coorg": "Kodagu",
  "Khajuraho Temples": "Khajuraho Group of Monuments",
  "Majuli Island": "Majuli",
  "Nalanda University Ruins": "Nalanda Mahavihara",
  "Neermahal Palace": "Neermahal",
  "Varanasi Ghats": "Ghats in Varanasi",
  "Yadadri Temple": "Yadagirigutta Temple"
};

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getWikipediaImage(placeName) {
  const articleName = aliases[placeName] || placeName;

  const url =
    "https://en.wikipedia.org/api/rest_v1/page/summary/" +
    encodeURIComponent(articleName.replace(/ /g, "_"));

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          "User-Agent": "TravelBharatTourismProject/1.0"
        }
      });

      if (response.status === 429 || response.status >= 500) {
        console.log(
          `Temporary error for ${placeName}. Retry ${attempt}/4`
        );

        await delay(attempt * 5000);
        continue;
      }

      if (!response.ok) {
        return {
          success: false,
          reason: `HTTP ${response.status}`
        };
      }

      const data = await response.json();

      if (!data.thumbnail?.source) {
        return {
          success: false,
          reason: "No article photograph found"
        };
      }

      if (data.type !== "standard") {
        return {
          success: false,
          reason: "Article is not a standard article"
        };
      }

      return {
        success: true,
        image: data.thumbnail.source,
        title: data.title
      };

    } catch (error) {
      console.log(`Retry ${attempt}: ${error.message}`);
      await delay(attempt * 5000);
    }
  }

  return {
    success: false,
    reason: "Failed after retries"
  };
}

async function updateDestinationImages() {
  let added = 0;
  let existing = 0;
  let skipped = 0;

  try {
    await mongoose.connect(process.env.MONGO_URI);

    const destinations = await Destination.find()
      .sort({ placeName: 1 });

    console.log("\n========== IMAGE UPDATE STARTED ==========\n");

    for (const destination of destinations) {
      const placeName = destination.placeName;

      const hasImage =
        Array.isArray(destination.images) &&
        destination.images.some(
          (img) => typeof img === "string" && img.trim()
        );

      if (hasImage) {
        console.log(`EXISTS: ${placeName}`);
        existing++;
        continue;
      }

      console.log(`SEARCHING: ${placeName}`);

      const result = await getWikipediaImage(placeName);

      if (!result.success) {
        console.log(`SKIPPED: ${placeName} - ${result.reason}`);
        skipped++;
        await delay(2000);
        continue;
      }

      // Recheck that no image has been added before updating.
      const updated = await Destination.updateOne(
        {
          _id: destination._id,
          $or: [
            { images: { $exists: false } },
            { images: { $size: 0 } }
          ]
        },
        {
          $set: {
            images: [result.image]
          }
        }
      );

      if (updated.modifiedCount > 0) {
        console.log(`ADDED: ${placeName}`);
        console.log(`ARTICLE: ${result.title}`);
        console.log(`IMAGE: ${result.image}`);
        added++;
      } else {
        console.log(`UNCHANGED: ${placeName}`);
        existing++;
      }

      // Allow time between requests.
      await delay(2500);
    }

    console.log("\n========== IMAGE UPDATE SUMMARY ==========");
    console.log("Total destinations:", destinations.length);
    console.log("New images added:", added);
    console.log("Existing images preserved:", existing);
    console.log("Skipped:", skipped);
    console.log("==========================================");

  } catch (error) {
    console.error("Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

updateDestinationImages();
