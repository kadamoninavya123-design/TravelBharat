
require("dotenv").config();

const mongoose = require("mongoose");
const Destination = require("../models/Destination");

const MAX_IMAGES = 5;
const DELAY_MS = 1200;

// Alternative names for destinations.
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

const stopWords = [
  "the", "and", "of", "in", "at", "on",
  "island", "temple", "lake", "fort", "palace",
  "park", "beach", "valley", "hill", "garden",
  "national", "museum", "falls", "waterfall",
  "caves", "river", "pass", "india"
];

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getImportantWords(placeName) {
  const words = normalize(placeName)
    .split(" ")
    .filter(word => word.length > 2 && !stopWords.includes(word));

  return words.length ? words : normalize(placeName).split(" ");
}

function isUsableImage(url, title) {
  if (!url) return false;

  const value = (url + " " + title).toLowerCase();

  if (
    value.includes(".svg") ||
    value.includes(".pdf") ||
    value.includes(".gif") ||
    value.includes("logo") ||
    value.includes("icon") ||
    value.includes("flag") ||
    value.includes("map")
  ) {
    return false;
  }

  return (
    url.includes("upload.wikimedia.org") ||
    url.includes("commons.wikimedia.org")
  );
}

async function getCommonsImages(placeName) {
  const searchName = aliases[placeName] || placeName;
  const importantWords = getImportantWords(searchName);

  const apiUrl = new URL(
    "https://commons.wikimedia.org/w/api.php"
  );

  apiUrl.search = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: searchName,
    gsrnamespace: "6",
    gsrlimit: "30",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "1200",
    format: "json",
    origin: "*"
  }).toString();

  try {
    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent": "TravelBharatTourismProject/1.0"
      }
    });

    if (!response.ok) {
      console.log(
        `Commons search failed for ${placeName}: HTTP ${response.status}`
      );
      return [];
    }

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    const matches = [];

    for (const page of pages) {
      const title = page.title || "";
      const imageInfo = page.imageinfo?.[0];

      if (!imageInfo) continue;

      const imageUrl =
        imageInfo.thumburl || imageInfo.url;

      if (!isUsableImage(imageUrl, title)) continue;

      const normalizedTitle = normalize(title);

      // Require at least one meaningful destination-name match.
      const matchedWords = importantWords.filter(word =>
        normalizedTitle.includes(word)
      );

      if (matchedWords.length === 0) continue;

      // Prefer files whose titles match more destination words.
      const score = matchedWords.length;

      matches.push({
        url: imageUrl,
        title,
        score
      });
    }

    matches.sort((a, b) => b.score - a.score);

    return matches;

  } catch (error) {
    console.log(
      `Search error for ${placeName}: ${error.message}`
    );
    return [];
  }
}

async function addGalleryImages() {
  let totalAdded = 0;
  let alreadyComplete = 0;
  let needsReview = [];

  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from your .env file.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const destinations = await Destination.find()
      .sort({ placeName: 1 });

    console.log("\n===== ADDING DESTINATION GALLERY IMAGES =====\n");
    console.log("Total destinations:", destinations.length);

    for (const destination of destinations) {
      const placeName = destination.placeName;

      const existingImages = Array.isArray(destination.images)
        ? destination.images.filter(
            img => typeof img === "string" && img.trim()
          )
        : [];

      const uniqueExisting = [...new Set(existingImages)];

      if (uniqueExisting.length >= MAX_IMAGES) {
        console.log(`COMPLETE: ${placeName}`);
        alreadyComplete++;
        continue;
      }

      console.log(`\nSEARCHING: ${placeName}`);

      const foundImages = await getCommonsImages(placeName);

      let updatedImages = [...uniqueExisting];

      for (const image of foundImages) {
        if (updatedImages.length >= MAX_IMAGES) break;

        if (!updatedImages.includes(image.url)) {
          updatedImages.push(image.url);

          console.log("ADDED:", image.title);
        }
      }

      if (updatedImages.length > uniqueExisting.length) {
        destination.images = updatedImages;
        await destination.save();

        const addedNow =
          updatedImages.length - uniqueExisting.length;

        totalAdded += addedNow;

        console.log(
          `SAVED: ${placeName} - ${updatedImages.length} total images`
        );
      }

      if (updatedImages.length < 3) {
        needsReview.push({
          name: placeName,
          count: updatedImages.length
        });

        console.log(
          `NEEDS REVIEW: ${placeName} - only ${updatedImages.length} images`
        );
      }

      await delay(DELAY_MS);
    }

    console.log("\n========== FINAL SUMMARY ==========");
    console.log("Total destinations:", destinations.length);
    console.log("New gallery images added:", totalAdded);
    console.log("Already complete:", alreadyComplete);
    console.log("Destinations needing review:", needsReview.length);

    if (needsReview.length > 0) {
      console.log("\nDESTINATIONS NEEDING MORE PHOTOS:");

      needsReview.forEach(item => {
        console.log(`${item.name}: ${item.count} images`);
      });
    }

    console.log("\n===================================");

  } catch (error) {
    console.error("ERROR:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

addGalleryImages();
