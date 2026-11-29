
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");

const State = require("../models/State");
const Destination = require("../models/Destination");

const destinationsData = [
  // ANDAMAN AND NICOBAR ISLANDS
  {
    placeName: "Elephant Beach",
    stateSlug: "andaman-and-nicobar-islands",
    city: "Swaraj Dweep",
    category: "Adventure",
    description: "Elephant Beach is a popular island destination known for clear waters, coral reefs, snorkelling and water sports."
  },
  {
    placeName: "Cellular Jail",
    stateSlug: "andaman-and-nicobar-islands",
    city: "Sri Vijaya Puram",
    category: "Heritage",
    description: "Cellular Jail is a historic prison that played an important role in India's freedom struggle and is now a national memorial."
  },

  // ANDHRA PRADESH
  {
    placeName: "Araku Valley",
    stateSlug: "andhra-pradesh",
    city: "Alluri Sitharama Raju",
    category: "Nature",
    description: "Araku Valley is a scenic hill destination known for coffee plantations, waterfalls, tribal culture and green landscapes."
  },
  {
    placeName: "Borra Caves",
    stateSlug: "andhra-pradesh",
    city: "Ananthagiri",
    category: "Nature",
    description: "Borra Caves are famous limestone caves featuring impressive natural formations, stalactites and stalagmites."
  },

  // ARUNACHAL PRADESH
  {
    placeName: "Sela Pass",
    stateSlug: "arunachal-pradesh",
    city: "Tawang",
    category: "Adventure",
    description: "Sela Pass is a high-altitude mountain pass surrounded by Himalayan scenery and beautiful alpine landscapes."
  },
  {
    placeName: "Ziro Valley",
    stateSlug: "arunachal-pradesh",
    city: "Ziro",
    category: "Nature",
    description: "Ziro Valley is known for its green hills, rice fields, traditional Apatani villages and cultural festivals."
  },

  // ASSAM
  {
    placeName: "Kamakhya Temple",
    stateSlug: "assam",
    city: "Guwahati",
    category: "Religious",
    description: "Kamakhya Temple is an important Hindu pilgrimage site situated on Nilachal Hill and known for its religious traditions."
  },
  {
    placeName: "Majuli Island",
    stateSlug: "assam",
    city: "Majuli",
    category: "Nature",
    description: "Majuli is a river island on the Brahmaputra known for its natural landscapes, Assamese culture and Vaishnavite monasteries."
  },

  // BIHAR
  {
    placeName: "Nalanda University Ruins",
    stateSlug: "bihar",
    city: "Nalanda",
    category: "Heritage",
    description: "The ruins of ancient Nalanda University represent one of the world's earliest major residential centres of higher learning."
  },
  {
    placeName: "Vikramshila University",
    stateSlug: "bihar",
    city: "Antichak",
    category: "Heritage",
    description: "Vikramshila was an important ancient Buddhist learning centre known for its contribution to education and Buddhist scholarship."
  },

  // CHHATTISGARH
  {
    placeName: "Kanger Valley National Park",
    stateSlug: "chhattisgarh",
    city: "Jagdalpur",
    category: "Nature",
    description: "Kanger Valley National Park is known for dense forests, caves, waterfalls and rich wildlife."
  },
  {
    placeName: "Sirpur",
    stateSlug: "chhattisgarh",
    city: "Mahasamund",
    category: "Heritage",
    description: "Sirpur is an archaeological and historical site known for ancient Buddhist, Hindu and Jain monuments."
  },

  // GOA
  {
    placeName: "Basilica of Bom Jesus",
    stateSlug: "goa",
    city: "Old Goa",
    category: "Religious",
    description: "The Basilica of Bom Jesus is a historic church famous for its Baroque architecture and religious significance."
  },
  {
    placeName: "Dudhsagar Falls",
    stateSlug: "goa",
    city: "Sanguem",
    category: "Nature",
    description: "Dudhsagar Falls is a spectacular multi-tiered waterfall surrounded by forest landscapes in the Western Ghats."
  },

  // GUJARAT
  {
    placeName: "Rani ki Vav",
    stateSlug: "gujarat",
    city: "Patan",
    category: "Heritage",
    description: "Rani ki Vav is a beautifully designed stepwell famous for detailed stone carvings and traditional architecture."
  },
  {
    placeName: "Somnath Temple",
    stateSlug: "gujarat",
    city: "Prabhas Patan",
    category: "Religious",
    description: "Somnath Temple is a major Hindu pilgrimage destination located on the Arabian Sea coast."
  },

  // HARYANA
  {
    placeName: "Kurukshetra",
    stateSlug: "haryana",
    city: "Kurukshetra",
    category: "Religious",
    description: "Kurukshetra is a historic and religious destination traditionally associated with the Mahabharata and Bhagavad Gita."
  },
  {
    placeName: "Pinjore Gardens",
    stateSlug: "haryana",
    city: "Pinjore",
    category: "Nature",
    description: "Pinjore Gardens is a historic Mughal-style garden featuring fountains, terraces and landscaped greenery."
  },

  // HIMACHAL PRADESH
  {
    placeName: "The Ridge",
    stateSlug: "himachal-pradesh",
    city: "Shimla",
    category: "Nature",
    description: "The Ridge is a popular open area in Shimla offering views of the surrounding mountains and access to historic landmarks."
  },
  {
    placeName: "Spiti Valley",
    stateSlug: "himachal-pradesh",
    city: "Kaza",
    category: "Adventure",
    description: "Spiti Valley is a high-altitude Himalayan destination known for dramatic landscapes, ancient monasteries and mountain villages."
  },

  // JHARKHAND
  {
    placeName: "Betla National Park",
    stateSlug: "jharkhand",
    city: "Latehar",
    category: "Nature",
    description: "Betla National Park is a protected forest area known for wildlife, natural landscapes and biodiversity."
  },
  {
    placeName: "Baidyanath Temple",
    stateSlug: "jharkhand",
    city: "Deoghar",
    category: "Religious",
    description: "Baidyanath Temple is an important Hindu pilgrimage destination and one of the twelve traditional Jyotirlinga shrines."
  },

  // KARNATAKA
  {
    placeName: "Hampi",
    stateSlug: "karnataka",
    city: "Vijayanagara",
    category: "Heritage",
    description: "Hampi is a UNESCO World Heritage Site famous for the ruins, temples and monuments of the Vijayanagara Empire."
  },
  {
    placeName: "Coorg",
    stateSlug: "karnataka",
    city: "Kodagu",
    category: "Nature",
    description: "Coorg is a scenic hill region known for coffee plantations, waterfalls, forests and beautiful mountain views."
  },

  // KERALA
  {
    placeName: "Munnar",
    stateSlug: "kerala",
    city: "Idukki",
    category: "Nature",
    description: "Munnar is a beautiful hill station famous for tea plantations, misty mountains and scenic valleys."
  },
  {
    placeName: "Fort Kochi",
    stateSlug: "kerala",
    city: "Kochi",
    category: "Heritage",
    description: "Fort Kochi is known for its colonial architecture, historic streets, Chinese fishing nets and cultural attractions."
  },

  // MADHYA PRADESH
  {
    placeName: "Sanchi Stupa",
    stateSlug: "madhya-pradesh",
    city: "Sanchi",
    category: "Heritage",
    description: "Sanchi Stupa is an important Buddhist monument famous for its ancient architecture and carved gateways."
  },
  {
    placeName: "Bandhavgarh National Park",
    stateSlug: "madhya-pradesh",
    city: "Umaria",
    category: "Nature",
    description: "Bandhavgarh National Park is a well-known wildlife destination famous for its tiger population and forest ecosystem."
  },

  // MAHARASHTRA
  {
    placeName: "Ajanta Caves",
    stateSlug: "maharashtra",
    city: "Chhatrapati Sambhajinagar",
    category: "Heritage",
    description: "Ajanta Caves are ancient rock-cut Buddhist monuments famous for paintings, sculptures and architectural heritage."
  },
  {
    placeName: "Lonavala",
    stateSlug: "maharashtra",
    city: "Pune",
    category: "Nature",
    description: "Lonavala is a popular hill station known for green valleys, waterfalls, caves and scenic viewpoints."
  },

  // MANIPUR
  {
    placeName: "Kangla Fort",
    stateSlug: "manipur",
    city: "Imphal",
    category: "Heritage",
    description: "Kangla Fort is a historic site associated with the royal history and cultural heritage of Manipur."
  },
  {
    placeName: "Keibul Lamjao National Park",
    stateSlug: "manipur",
    city: "Bishnupur",
    category: "Nature",
    description: "Keibul Lamjao is a unique floating national park on Loktak Lake and an important habitat for the endangered Sangai deer."
  },

  // MEGHALAYA
  {
    placeName: "Dawki",
    stateSlug: "meghalaya",
    city: "West Jaintia Hills",
    category: "Nature",
    description: "Dawki is known for the clear waters of the Umngot River and scenic views near the India-Bangladesh border."
  },
  {
    placeName: "Nohkalikai Falls",
    stateSlug: "meghalaya",
    city: "Cherrapunji",
    category: "Nature",
    description: "Nohkalikai Falls is a spectacular waterfall surrounded by green cliffs and the natural landscapes of Meghalaya."
  },

  // MIZORAM
  {
    placeName: "Reiek",
    stateSlug: "mizoram",
    city: "Aizawl",
    category: "Nature",
    description: "Reiek is a scenic hill destination known for panoramic views, traditional Mizo culture and trekking opportunities."
  },
  {
    placeName: "Phawngpui",
    stateSlug: "mizoram",
    city: "Lawngtlai",
    category: "Adventure",
    description: "Phawngpui, also called the Blue Mountain, is the highest mountain in Mizoram and is known for its biodiversity and mountain scenery."
  },

  // NAGALAND
  {
    placeName: "Kisama Heritage Village",
    stateSlug: "nagaland",
    city: "Kohima",
    category: "Heritage",
    description: "Kisama Heritage Village showcases the traditional architecture, customs and cultural heritage of Nagaland's tribes."
  },
  {
    placeName: "Japfu Peak",
    stateSlug: "nagaland",
    city: "Kohima",
    category: "Adventure",
    description: "Japfu Peak is a popular trekking destination known for mountain views, forests and natural beauty."
  },

  // ODISHA
  {
    placeName: "Jagannath Temple",
    stateSlug: "odisha",
    city: "Puri",
    category: "Religious",
    description: "Jagannath Temple is a major Hindu pilgrimage destination famous for its religious traditions and annual Rath Yatra."
  },
  {
    placeName: "Chilika Lake",
    stateSlug: "odisha",
    city: "Puri",
    category: "Nature",
    description: "Chilika Lake is a large brackish-water lagoon known for migratory birds, aquatic life and scenic islands."
  },

  // PUNJAB
  {
    placeName: "Jallianwala Bagh",
    stateSlug: "punjab",
    city: "Amritsar",
    category: "Heritage",
    description: "Jallianwala Bagh is a memorial site that commemorates the people killed in the 1919 massacre."
  },
  {
    placeName: "Wagah Border",
    stateSlug: "punjab",
    city: "Amritsar",
    category: "Heritage",
    description: "Wagah Border is known for the daily ceremonial border-closing event conducted by Indian and Pakistani security forces."
  },

  // RAJASTHAN
  {
    placeName: "Amber Fort",
    stateSlug: "rajasthan",
    city: "Jaipur",
    category: "Heritage",
    description: "Amber Fort is a historic hilltop fort known for its grand courtyards, palace structures and artistic architecture."
  },
  {
    placeName: "Jaisalmer Fort",
    stateSlug: "rajasthan",
    city: "Jaisalmer",
    category: "Heritage",
    description: "Jaisalmer Fort is a historic golden sandstone fort featuring narrow lanes, temples and traditional houses."
  },

  // SIKKIM
  {
    placeName: "Nathula Pass",
    stateSlug: "sikkim",
    city: "Gangtok",
    category: "Adventure",
    description: "Nathula Pass is a high-altitude mountain pass on the historic trade route between India and Tibet."
  },
  {
    placeName: "Yumthang Valley",
    stateSlug: "sikkim",
    city: "North Sikkim",
    category: "Nature",
    description: "Yumthang Valley is famous for alpine flowers, mountain scenery, rivers and natural hot springs."
  },

  // TAMIL NADU
  {
    placeName: "Ooty",
    stateSlug: "tamil-nadu",
    city: "Nilgiris",
    category: "Nature",
    description: "Ooty is a popular hill station known for tea gardens, botanical gardens, lakes and pleasant mountain scenery."
  },
  {
    placeName: "Brihadeeswarar Temple",
    stateSlug: "tamil-nadu",
    city: "Thanjavur",
    category: "Religious",
    description: "Brihadeeswarar Temple is a magnificent Chola-era temple known for its architecture and historical importance."
  },

  // TELANGANA
  {
    placeName: "Yadadri Temple",
    stateSlug: "telangana",
    city: "Yadadri Bhuvanagiri",
    category: "Religious",
    description: "Yadadri Temple is an important Hindu pilgrimage destination dedicated to Lord Narasimha and known for its hilltop location."
  },
  {
    placeName: "Thousand Pillar Temple",
    stateSlug: "telangana",
    city: "Hanamkonda",
    category: "Heritage",
    description: "Thousand Pillar Temple is a historic Kakatiya-era temple known for its detailed stone carvings and distinctive architecture."
  },

  // TRIPURA
  {
    placeName: "Ujjayanta Palace",
    stateSlug: "tripura",
    city: "Agartala",
    category: "Heritage",
    description: "Ujjayanta Palace is a royal palace known for its impressive architecture, gardens and historical collections."
  },
  {
    placeName: "Unakoti",
    stateSlug: "tripura",
    city: "Kailashahar",
    category: "Heritage",
    description: "Unakoti is an archaeological and religious site famous for enormous rock-cut sculptures and ancient carvings."
  },

  // UTTAR PRADESH
  {
    placeName: "Varanasi Ghats",
    stateSlug: "uttar-pradesh",
    city: "Varanasi",
    category: "Religious",
    description: "Varanasi Ghats are famous riverfront steps along the Ganges and are central to the city's religious and cultural traditions."
  },
  {
    placeName: "Fatehpur Sikri",
    stateSlug: "uttar-pradesh",
    city: "Agra",
    category: "Heritage",
    description: "Fatehpur Sikri is a historic Mughal city known for its palaces, courtyards and impressive red sandstone architecture."
  },

  // UTTARAKHAND
  {
    placeName: "Nainital Lake",
    stateSlug: "uttarakhand",
    city: "Nainital",
    category: "Nature",
    description: "Nainital Lake is a beautiful mountain lake surrounded by hills and popular for boating and scenic views."
  },
  {
    placeName: "Kedarnath Temple",
    stateSlug: "uttarakhand",
    city: "Kedarnath",
    category: "Religious",
    description: "Kedarnath Temple is an important Himalayan pilgrimage site dedicated to Lord Shiva and situated in the Garhwal Himalayas."
  },

  // WEST BENGAL
  {
    placeName: "Darjeeling",
    stateSlug: "west-bengal",
    city: "Darjeeling",
    category: "Nature",
    description: "Darjeeling is a famous hill station known for tea gardens, mountain views and the heritage Darjeeling Himalayan Railway."
  },
  {
    placeName: "Sundarbans National Park",
    stateSlug: "west-bengal",
    city: "South 24 Parganas",
    category: "Nature",
    description: "Sundarbans National Park is a mangrove forest ecosystem famous for its biodiversity and Bengal tiger habitat."
  },

  // CHANDIGARH
  {
    placeName: "Sukhna Lake",
    stateSlug: "chandigarh",
    city: "Chandigarh",
    category: "Nature",
    description: "Sukhna Lake is a popular artificial lake known for walking paths, boating and peaceful views."
  },
  {
    placeName: "Capitol Complex",
    stateSlug: "chandigarh",
    city: "Chandigarh",
    category: "Heritage",
    description: "The Capitol Complex is an architectural landmark designed by Le Corbusier and recognised as part of a UNESCO World Heritage Site."
  },

  // DADRA AND NAGAR HAVELI AND DAMAN AND DIU
  {
    placeName: "Vanganga Lake Garden",
    stateSlug: "dadra-and-nagar-haveli-and-daman-and-diu",
    city: "Silvassa",
    category: "Nature",
    description: "Vanganga Lake Garden is a landscaped garden known for its lake, greenery, bridges and peaceful surroundings."
  },
  {
    placeName: "Dudhni Lake",
    stateSlug: "dadra-and-nagar-haveli-and-daman-and-diu",
    city: "Dadra and Nagar Haveli",
    category: "Nature",
    description: "Dudhni Lake is a scenic water destination surrounded by hills and known for boating and outdoor activities."
  },

  // DELHI
  {
    placeName: "Qutub Minar",
    stateSlug: "delhi",
    city: "New Delhi",
    category: "Heritage",
    description: "Qutub Minar is a historic stone tower known for its Indo-Islamic architecture and detailed inscriptions."
  },
  {
    placeName: "India Gate",
    stateSlug: "delhi",
    city: "New Delhi",
    category: "Heritage",
    description: "India Gate is a famous war memorial in New Delhi dedicated to soldiers who died during the First World War and related conflicts."
  },

  // JAMMU AND KASHMIR
  {
    placeName: "Vaishno Devi Temple",
    stateSlug: "jammu-and-kashmir",
    city: "Katra",
    category: "Religious",
    description: "Vaishno Devi Temple is a major Hindu pilgrimage destination located in the Trikuta Mountains."
  },
  {
    placeName: "Gulmarg",
    stateSlug: "jammu-and-kashmir",
    city: "Baramulla",
    category: "Adventure",
    description: "Gulmarg is a scenic mountain destination known for meadows, skiing and spectacular Himalayan views."
  },

  // LADAKH
  {
    placeName: "Thiksey Monastery",
    stateSlug: "ladakh",
    city: "Thiksey",
    category: "Religious",
    description: "Thiksey Monastery is a prominent Buddhist monastery known for its hilltop location, traditional architecture and religious collections."
  },
  {
    placeName: "Magnetic Hill",
    stateSlug: "ladakh",
    city: "Leh",
    category: "Nature",
    description: "Magnetic Hill is a popular roadside attraction known for an optical illusion that makes vehicles appear to move uphill."
  },

  // LAKSHADWEEP
  {
    placeName: "Bangaram Island",
    stateSlug: "lakshadweep",
    city: "Bangaram",
    category: "Nature",
    description: "Bangaram Island is known for clear blue waters, coral reefs, beaches and tropical island scenery."
  },
  {
    placeName: "Kavaratti Island",
    stateSlug: "lakshadweep",
    city: "Kavaratti",
    category: "Nature",
    description: "Kavaratti Island is the capital of Lakshadweep and is famous for lagoons, beaches and marine activities."
  },

  // PUDUCHERRY
  {
    placeName: "Auroville",
    stateSlug: "puducherry",
    city: "Auroville",
    category: "Nature",
    description: "Auroville is an international township known for its community living, sustainable development and Matrimandir."
  },
  {
    placeName: "Paradise Beach",
    stateSlug: "puducherry",
    city: "Puducherry",
    category: "Nature",
    description: "Paradise Beach is a popular sandy beach known for its scenic coastline and peaceful surroundings."
  }
];

const seedMoreDestinations = async () => {
  try {
    await connectDB();

    let processed = 0;
    let skipped = 0;

    for (const item of destinationsData) {
      const state = await State.findOne({
        slug: item.stateSlug
      });

      if (!state) {
        console.log(`State not found. Skipping: ${item.stateSlug}`);
        skipped++;
        continue;
      }

      const { stateSlug, ...destination } = item;

      await Destination.updateOne(
        {
          placeName: destination.placeName,
          state: state._id
        },
        {
          $set: {
            city: destination.city,
            category: destination.category,
            description: destination.description,
            state: state._id,
            bestTimeToVisit: "October to March",
            entryFee: "Check current entry information before visiting.",
            timings: "Check official visiting timings before visiting.",
            historicalSignificance:
              `${destination.placeName} is an important tourist attraction in ${destination.city}.`,
            nearbyAttractions: [],
            location: {
              address: `${destination.placeName}, ${destination.city}, India`,
              mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${destination.placeName} ${destination.city} India`
              )}`
            }
          },
          $setOnInsert: {
            images: [],
            isVerified: false
          }
        },
        { upsert: true }
      );

      console.log(`${destination.placeName} saved successfully.`);
      processed++;
    }

    const totalDestinations = await Destination.countDocuments();

    console.log("\nAdditional destination data seeded successfully!");
    console.log("Destinations processed:", processed);
    console.log("Skipped:", skipped);
    console.log("Total destinations in database:", totalDestinations);
  } catch (error) {
    console.error("Additional destination seeding failed:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedMoreDestinations();
