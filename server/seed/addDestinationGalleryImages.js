
require("dotenv").config();

const mongoose = require("mongoose");
const Destination = require("../models/Destination");

const MAX_IMAGES = 5;
const MIN_IMAGES = 3;
const DELAY_MS = 1200;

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
  return new Promise(resolve => setTimeout(resolve, ms));
}

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSearchWords(placeName) {
  return normalize(placeName)
    .split(" ")
    .filter(word => word.length > 2);
}

function isValidImage(url, title, placeName) {
  if (!url || !title) return false;

  const text = (url + " " + title).toLowerCase();

  if (
    /\.(svg|pdf|gif)(\?|$)/i.test(url) ||
    /logo|icon|flag|map|coat of arms/.test(text)
  ) {
    return false;
  }

  const words = getSearchWords(placeName);
  const titleText = normalize(title);

  // Require at least one destination-name word in the file title.
  return words.some(word => titleText.includes(word));
}

async function searchCommons(placeName) {
  const searchName = aliases[placeName] || placeName;

  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `filetype:bitmap ${searchName}`,
    gsrnamespace: "6",
    gsrlimit: "40",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "1200",
    format: "json"
  });

  const url =
    "https://commons.wikimedia.org/w/api.php?" +
    params.toString();

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "TravelBharatTourismProject/1.0"
      }
    });

    if (!response.ok) {
      console.log(
        `Search failed for ${placeName}: ${response.status}`
      );
      return [];
    }

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    const images = [];

    for (const page of pages) {
      const title = page.title || "";
      const info = page.imageinfo?.[0];

      if (!info) continue;

      const imageUrl = info.thumburl || info.url;

      if (!isValidImage(imageUrl, title, searchName)) {
        continue;
      }

      images.push({
        url: imageUrl,
        title
      });
    }

    return images;

  } catch (error) {
    console.log(
      `Error searching ${placeName}: ${error.message}`
    );
    return [];
  }
}

async function addGalleryImages() {
  let totalAdded = 0;
  let complete = 0;
  const needsReview = [];

  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI not found in server/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("\n===== DESTINATION GALLERY UPDATE =====\n");

    const destinations = await Destination.find()
      .sort({ placeName: 1 });

    console.log("Total destinations:", destinations.length);

    for (const destination of destinations) {
      const placeName = destination.placeName;

      const oldImages = Array.isArray(destination.images)
        ? destination.images.filter(
            image => typeof image === "string" && image.trim()
          )
        : [];

      let images = [...new Set(oldImages)];

      console.log(`\nPROCESSING: ${placeName}`);
      console.log("Existing images:", images.length);

      if (images.length >= MAX_IMAGES) {
        console.log("ALREADY COMPLETE");
        complete++;
        continue;
      }

      const foundImages = await searchCommons(placeName);

      for (const item of foundImages) {
        if (images.length >= MAX_IMAGES) break;

        if (!images.includes(item.url)) {
          images.push(item.url);
          console.log("ADDED:", item.title);
        }
      }

      if (images.length > oldImages.length) {
        destination.images = images;
        await destination.save();

        const added = images.length - oldImages.length;
        totalAdded += added;

        console.log(
          `SAVED: ${images.length} total images (${added} new)`
        );
      } else {
        console.log("No new matching images found");
      }

      if (images.length < MIN_IMAGES) {
        needsReview.push({
          name: placeName,
          count: images.length
        });

        console.log("NEEDS MORE PHOTOS:", images.length);
      }

      await delay(DELAY_MS);
    }

    console.log("\n========== FINAL SUMMARY ==========");
    console.log("Total destinations:", destinations.length);
    console.log("New images added:", totalAdded);
    console.log("Already complete:", complete);
    console.log("Destinations needing review:", needsReview.length);

    if (needsReview.length > 0) {
      console.log("\nDESTINATIONS NEEDING REVIEW:");

      needsReview.forEach(item => {
        console.log(`${item.name}: ${item.count} images`);
      });
    }

    console.log("\n===================================");

  } catch (error) {
    console.error("ERROR:", error.message);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

addGalleryImages();
