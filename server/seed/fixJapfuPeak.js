require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Destination = require("../models/Destination");

async function run() {
  try {
    await connectDB();

    const destination = await Destination.findOne({
      placeName: "Japfu Peak"
    });

    if (!destination) {
      console.log("Japfu Peak not found");
      return;
    }

    const params = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: "Japfu Peak Nagaland India",
      gsrnamespace: "6",
      gsrlimit: "20",
      prop: "imageinfo",
      iiprop: "url",
      iiurlwidth: "1200",
      format: "json"
    });

    const response = await fetch(
      "https://commons.wikimedia.org/w/api.php?" + params
    );

    const data = await response.json();

    const candidates = Object.values(data.query?.pages || {})
      .filter(page => page.imageinfo?.[0]?.thumburl)
      .map(page => ({
        title: page.title,
        url: page.imageinfo[0].thumburl
      }));

    let added = 0;

    for (const image of candidates) {
      if (destination.images.length >= 3) break;

      if (!destination.images.includes(image.url)) {
        destination.images.push(image.url);
        console.log("Added:", image.title);
        added++;
      }
    }

    await destination.save();

    console.log("Japfu Peak images:", destination.images.length);
    console.log("New images added:", added);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

run();