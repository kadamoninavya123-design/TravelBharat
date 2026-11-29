
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");

const State = require("../models/State");
const Destination = require("../models/Destination");

const destinationsData = [
  {
    placeName: "Charminar",
    city: "Hyderabad",
    stateSlug: "telangana",
    category: "Heritage",
    description:
      "Charminar is one of the most famous historical monuments in Hyderabad. It is known for its four grand minarets, beautiful architecture and historical importance. It is located in the heart of Hyderabad's Old City.",
    historicalSignificance:
      "Charminar was constructed in 1591 by Muhammad Quli Qutb Shah. It represents the historical and cultural heritage of Hyderabad.",
    bestTimeToVisit: "October to February",
    entryFee: "Entry fee may apply; check current ticket information.",
    timings: "Check current visiting timings before your visit.",
    nearbyAttractions: [
      "Mecca Masjid",
      "Laad Bazaar",
      "Chowmahalla Palace",
      "Salar Jung Museum"
    ],
    location: {
      address: "Charminar, Hyderabad, Telangana, India",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Charminar+Hyderabad"
    }
  },
  {
    placeName: "Golconda Fort",
    city: "Hyderabad",
    stateSlug: "telangana",
    category: "Heritage",
    description:
      "Golconda Fort is a magnificent historical fort in Hyderabad. It is famous for its massive walls, impressive gateways, royal structures and unique acoustic system. Visitors can explore its architecture and enjoy panoramic views of the surrounding area.",
    historicalSignificance:
      "Golconda Fort was an important centre of the Qutb Shahi dynasty. It became famous for its diamond trade and played a significant role in the history of the Deccan region.",
    bestTimeToVisit: "October to February",
    entryFee: "Entry fee may apply; check current ticket information.",
    timings: "Check current visiting timings before your visit.",
    nearbyAttractions: [
      "Qutb Shahi Tombs",
      "Taramati Baradari",
      "Hussain Sagar Lake",
      "Charminar"
    ],
    location: {
      address: "Golconda Fort, Hyderabad, Telangana, India",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Golconda+Fort+Hyderabad"
    }
  },
  {
    placeName: "Hussain Sagar Lake",
    city: "Hyderabad",
    stateSlug: "telangana",
    category: "Nature",
    description:
      "Hussain Sagar is a large artificial lake located between Hyderabad and Secunderabad. It is famous for the large Buddha statue situated on an island in the middle of the lake. Visitors enjoy boating, evening views and nearby recreational attractions.",
    historicalSignificance:
      "Hussain Sagar Lake was constructed in 1563 during the reign of Ibrahim Quli Qutb Shah. It was designed to provide water to the region.",
    bestTimeToVisit: "October to February",
    entryFee: "Boating and other activities may have separate charges.",
    timings: "Check current boating and attraction timings.",
    nearbyAttractions: [
      "Buddha Statue",
      "Lumbini Park",
      "Necklace Road",
      "Birla Mandir"
    ],
    location: {
      address: "Hussain Sagar Lake, Hyderabad, Telangana, India",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Hussain+Sagar+Lake+Hyderabad"
    }
  },
  {
    placeName: "Chowmahalla Palace",
    city: "Hyderabad",
    stateSlug: "telangana",
    category: "Heritage",
    description:
      "Chowmahalla Palace is a beautiful royal palace in Hyderabad. It is known for its elegant halls, courtyards, fountains, gardens and impressive architecture. The palace offers visitors a glimpse into the lifestyle of the Nizams.",
    historicalSignificance:
      "Chowmahalla Palace was the official residence of the Nizams of Hyderabad. Its construction began in the eighteenth century and it became an important centre for royal ceremonies.",
    bestTimeToVisit: "October to February",
    entryFee: "Entry fee may apply; check current ticket information.",
    timings: "Check the official palace website for current timings.",
    nearbyAttractions: [
      "Charminar",
      "Mecca Masjid",
      "Laad Bazaar",
      "Salar Jung Museum"
    ],
    location: {
      address: "Chowmahalla Palace, Hyderabad, Telangana, India",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Chowmahalla+Palace+Hyderabad"
    }
  },
  {
    placeName: "Ramappa Temple",
    city: "Palampet",
    stateSlug: "telangana",
    category: "Religious",
    description:
      "Ramappa Temple is an ancient temple located in Palampet, Telangana. It is famous for its detailed stone carvings, impressive sculptures and beautiful Kakatiya-style architecture. It is an important destination for history and architecture lovers.",
    historicalSignificance:
      "Ramappa Temple was built during the Kakatiya dynasty in the thirteenth century. It was inscribed as a UNESCO World Heritage Site in 2021.",
    bestTimeToVisit: "October to February",
    entryFee: "Check current entry information before visiting.",
    timings: "Check current temple visiting timings.",
    nearbyAttractions: [
      "Ramappa Lake",
      "Warangal Fort",
      "Thousand Pillar Temple",
      "Laknavaram Lake"
    ],
    location: {
      address: "Ramappa Temple, Palampet, Telangana, India",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Ramappa+Temple+Telangana"
    }
  }
];

const seedDestinations = async () => {
  try {
    await connectDB();

    const telangana = await State.findOne({
      slug: "telangana"
    });

    if (!telangana) {
      throw new Error(
        "Telangana state not found. Run node seed/seed.js first."
      );
    }

    for (const item of destinationsData) {
      const { stateSlug, ...destination } = item;

      await Destination.updateOne(
        {
          placeName: destination.placeName,
          state: telangana._id
        },
        {
          $set: {
            city: destination.city,
            category: destination.category,
            description: destination.description,
            historicalSignificance: destination.historicalSignificance,
            bestTimeToVisit: destination.bestTimeToVisit,
            entryFee: destination.entryFee,
            timings: destination.timings,
            nearbyAttractions: destination.nearbyAttractions,
            location: destination.location,
            state: telangana._id
          },
          $setOnInsert: {
            images: [],
            isVerified: false
          }
        },
        { upsert: true }
      );

      console.log(`${destination.placeName} saved successfully.`);
    }

    console.log("\nTelangana destination data seeded successfully!");
    console.log("Destinations processed:", destinationsData.length);
  } catch (error) {
    console.error("Destination seeding failed:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedDestinations();
