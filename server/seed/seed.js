
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const State = require("../models/State");

const statesData = [
  {
    name: "Andhra Pradesh",
    slug: "andhra-pradesh",
    type: "State",
    capital: "Amaravati",
    description: "Andhra Pradesh is known for its beautiful beaches, temples, historical places and rich Telugu culture."
  },
  {
    name: "Arunachal Pradesh",
    slug: "arunachal-pradesh",
    type: "State",
    capital: "Itanagar",
    description: "Arunachal Pradesh is famous for its mountains, monasteries, valleys and natural beauty."
  },
  {
    name: "Assam",
    slug: "assam",
    type: "State",
    capital: "Dispur",
    description: "Assam is famous for tea gardens, wildlife, the Brahmaputra River and its rich cultural heritage."
  },
  {
    name: "Bihar",
    slug: "bihar",
    type: "State",
    capital: "Patna",
    description: "Bihar is known for its ancient universities, Buddhist heritage and historical importance."
  },
  {
    name: "Chhattisgarh",
    slug: "chhattisgarh",
    type: "State",
    capital: "Raipur",
    description: "Chhattisgarh is known for waterfalls, forests, ancient temples and tribal culture."
  },
  {
    name: "Goa",
    slug: "goa",
    type: "State",
    capital: "Panaji",
    description: "Goa is famous for its beaches, Portuguese heritage, churches and tourism."
  },
  {
    name: "Gujarat",
    slug: "gujarat",
    type: "State",
    capital: "Gandhinagar",
    description: "Gujarat is known for its historical monuments, temples, wildlife and vibrant traditions."
  },
  {
    name: "Haryana",
    slug: "haryana",
    type: "State",
    capital: "Chandigarh",
    description: "Haryana is known for its historical places, agriculture, traditional culture and modern cities."
  },
  {
    name: "Himachal Pradesh",
    slug: "himachal-pradesh",
    type: "State",
    capital: "Shimla",
    description: "Himachal Pradesh is famous for Himalayan mountains, hill stations, valleys and adventure tourism."
  },
  {
    name: "Jharkhand",
    slug: "jharkhand",
    type: "State",
    capital: "Ranchi",
    description: "Jharkhand is known for its forests, waterfalls, minerals and tribal heritage."
  },
  {
    name: "Karnataka",
    slug: "karnataka",
    type: "State",
    capital: "Bengaluru",
    description: "Karnataka is famous for its palaces, temples, technology hubs, beaches and natural attractions."
  },
  {
    name: "Kerala",
    slug: "kerala",
    type: "State",
    capital: "Thiruvananthapuram",
    description: "Kerala is known for its backwaters, beaches, hill stations, Ayurveda and beautiful landscapes."
  },
  {
    name: "Madhya Pradesh",
    slug: "madhya-pradesh",
    type: "State",
    capital: "Bhopal",
    description: "Madhya Pradesh is famous for ancient monuments, wildlife sanctuaries, forts and temples."
  },
  {
    name: "Maharashtra",
    slug: "maharashtra",
    type: "State",
    capital: "Mumbai",
    description: "Maharashtra is known for its forts, caves, beaches, cultural heritage and major cities."
  },
  {
    name: "Manipur",
    slug: "manipur",
    type: "State",
    capital: "Imphal",
    description: "Manipur is famous for Loktak Lake, traditional dance, green hills and rich culture."
  },
  {
    name: "Meghalaya",
    slug: "meghalaya",
    type: "State",
    capital: "Shillong",
    description: "Meghalaya is known for waterfalls, living root bridges, caves and beautiful green landscapes."
  },
  {
    name: "Mizoram",
    slug: "mizoram",
    type: "State",
    capital: "Aizawl",
    description: "Mizoram is famous for its hills, forests, scenic valleys and traditional culture."
  },
  {
    name: "Nagaland",
    slug: "nagaland",
    type: "State",
    capital: "Kohima",
    description: "Nagaland is known for its tribal traditions, colourful festivals, mountains and natural beauty."
  },
  {
    name: "Odisha",
    slug: "odisha",
    type: "State",
    capital: "Bhubaneswar",
    description: "Odisha is famous for Jagannath Temple, Konark Sun Temple, beaches and classical dance."
  },
  {
    name: "Punjab",
    slug: "punjab",
    type: "State",
    capital: "Chandigarh",
    description: "Punjab is known for the Golden Temple, agricultural traditions, Punjabi food and vibrant culture."
  },
  {
    name: "Rajasthan",
    slug: "rajasthan",
    type: "State",
    capital: "Jaipur",
    description: "Rajasthan is famous for its royal palaces, desert landscapes, forts and colourful traditions."
  },
  {
    name: "Sikkim",
    slug: "sikkim",
    type: "State",
    capital: "Gangtok",
    description: "Sikkim is known for Himalayan scenery, monasteries, lakes and beautiful mountain destinations."
  },
  {
    name: "Tamil Nadu",
    slug: "tamil-nadu",
    type: "State",
    capital: "Chennai",
    description: "Tamil Nadu is famous for ancient temples, classical arts, beaches and Dravidian architecture."
  },
  {
    name: "Telangana",
    slug: "telangana",
    type: "State",
    capital: "Hyderabad",
    description: "Telangana is known for Charminar, Golconda Fort, historical monuments and rich cultural heritage."
  },
  {
    name: "Tripura",
    slug: "tripura",
    type: "State",
    capital: "Agartala",
    description: "Tripura is famous for royal palaces, temples, lakes and traditional tribal culture."
  },
  {
    name: "Uttar Pradesh",
    slug: "uttar-pradesh",
    type: "State",
    capital: "Lucknow",
    description: "Uttar Pradesh is known for the Taj Mahal, Varanasi, ancient cities and religious heritage."
  },
  {
    name: "Uttarakhand",
    slug: "uttarakhand",
    type: "State",
    capital: "Dehradun",
    description: "Uttarakhand is famous for Himalayan mountains, pilgrimage destinations, rivers and hill stations."
  },
  {
    name: "West Bengal",
    slug: "west-bengal",
    type: "State",
    capital: "Kolkata",
    description: "West Bengal is known for its cultural heritage, historical buildings, festivals and natural beauty."
  },

  // UNION TERRITORIES

  {
    name: "Andaman and Nicobar Islands",
    slug: "andaman-and-nicobar-islands",
    type: "Union Territory",
    capital: "Sri Vijaya Puram",
    description: "Andaman and Nicobar Islands are famous for beautiful beaches, coral reefs, marine life and island tourism."
  },
  {
    name: "Chandigarh",
    slug: "chandigarh",
    type: "Union Territory",
    capital: "Chandigarh",
    description: "Chandigarh is known for its planned architecture, Rock Garden, gardens and modern city design."
  },
  {
    name: "Dadra and Nagar Haveli and Daman and Diu",
    slug: "dadra-and-nagar-haveli-and-daman-and-diu",
    type: "Union Territory",
    capital: "Daman",
    description: "This Union Territory is known for its beaches, lakes, Portuguese heritage and natural attractions."
  },
  {
    name: "Delhi",
    slug: "delhi",
    type: "Union Territory",
    capital: "New Delhi",
    description: "Delhi is famous for India Gate, Red Fort, Qutub Minar, historical monuments and modern attractions."
  },
  {
    name: "Jammu and Kashmir",
    slug: "jammu-and-kashmir",
    type: "Union Territory",
    capital: "Srinagar (Summer), Jammu (Winter)",
    description: "Jammu and Kashmir is known for its mountains, lakes, gardens, temples and scenic valleys."
  },
  {
    name: "Ladakh",
    slug: "ladakh",
    type: "Union Territory",
    capital: "Leh",
    description: "Ladakh is famous for its high mountain passes, monasteries, lakes and breathtaking landscapes."
  },
  {
    name: "Lakshadweep",
    slug: "lakshadweep",
    type: "Union Territory",
    capital: "Kavaratti",
    description: "Lakshadweep is known for tropical islands, coral reefs, clear waters and beautiful beaches."
  },
  {
    name: "Puducherry",
    slug: "puducherry",
    type: "Union Territory",
    capital: "Puducherry",
    description: "Puducherry is famous for its French colonial architecture, beaches, peaceful streets and cultural heritage."
  }
];

const seedStates = async () => {
  try {
    await connectDB();

    for (const state of statesData) {
      await State.updateOne(
        { slug: state.slug },
        {
          $set: {
            name: state.name,
            type: state.type,
            capital: state.capital,
            description: state.description
          },
          $setOnInsert: {
            slug: state.slug,
            image: `/images/states/${state.slug}.jpg`,
            cities: []
          }
        },
        { upsert: true }
      );
    }

    const totalStates = await State.countDocuments();

    console.log("TravelBharat State Data Seeded Successfully!");
    console.log("States and Union Territories:", statesData.length);
    console.log("Total state records in database:", totalStates);
  } catch (error) {
    console.error("State seeding failed:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedStates();
