
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");

const State = require("../models/State");
const Destination = require("../models/Destination");

const destinationsData = [
  {
    placeName: "Tirupati Temple",
    stateSlug: "andhra-pradesh",
    city: "Tirupati",
    category: "Religious",
    description: "Tirupati Temple is one of India's most famous Hindu pilgrimage destinations. It is located on the Tirumala hills and attracts millions of devotees every year.",
    historicalSignificance: "The Sri Venkateswara Temple has a long history and is an important centre of Vaishnavite worship.",
    bestTimeToVisit: "September to February",
    entryFee: "Darshan tickets and special services may have charges.",
    timings: "Check official TTD timings before visiting.",
    nearbyAttractions: ["Sri Padmavathi Ammavari Temple", "Kapila Theertham", "Sri Venkateswara Zoological Park"]
  },
  {
    placeName: "Tawang Monastery",
    stateSlug: "arunachal-pradesh",
    city: "Tawang",
    category: "Religious",
    description: "Tawang Monastery is a famous Buddhist monastery surrounded by the beautiful Himalayan mountains. It is known for its peaceful atmosphere and Buddhist architecture.",
    historicalSignificance: "Founded in the seventeenth century, it is an important centre of Tibetan Buddhist learning and culture.",
    bestTimeToVisit: "March to October",
    entryFee: "Check locally for current visitor information.",
    timings: "Check local visiting timings.",
    nearbyAttractions: ["Sela Pass", "Tawang War Memorial", "Madhuri Lake"]
  },
  {
    placeName: "Kaziranga National Park",
    stateSlug: "assam",
    city: "Golaghat",
    category: "Nature",
    description: "Kaziranga National Park is famous for its wildlife, grasslands and one-horned rhinoceroses. Visitors can experience its rich biodiversity through permitted safari activities.",
    historicalSignificance: "Kaziranga is a UNESCO World Heritage Site and an important protected area for wildlife conservation.",
    bestTimeToVisit: "November to April",
    entryFee: "Safari and entry charges may apply.",
    timings: "Check official park schedules and seasonal closures.",
    nearbyAttractions: ["Majuli Island", "Orang National Park", "Tea Gardens"]
  },
  {
    placeName: "Mahabodhi Temple",
    stateSlug: "bihar",
    city: "Bodh Gaya",
    category: "Religious",
    description: "Mahabodhi Temple is an important Buddhist pilgrimage destination associated with the enlightenment of Gautama Buddha.",
    historicalSignificance: "The temple complex is a UNESCO World Heritage Site and marks the place where Buddha attained enlightenment.",
    bestTimeToVisit: "October to March",
    entryFee: "Check current visitor rules.",
    timings: "Check temple visiting timings.",
    nearbyAttractions: ["Great Buddha Statue", "Bodhi Tree", "Thai Monastery"]
  },
  {
    placeName: "Chitrakote Falls",
    stateSlug: "chhattisgarh",
    city: "Jagdalpur",
    category: "Nature",
    description: "Chitrakote Falls is a spectacular waterfall on the Indravati River. Its wide horseshoe-shaped appearance makes it a popular natural attraction.",
    historicalSignificance: "The waterfall is an important natural landmark and tourism destination in the Bastar region.",
    bestTimeToVisit: "July to October",
    entryFee: "Check local visitor information.",
    timings: "Visit during daylight hours.",
    nearbyAttractions: ["Tirathgarh Falls", "Kanger Valley National Park", "Bastar Palace"]
  },
  {
    placeName: "Baga Beach",
    stateSlug: "goa",
    city: "North Goa",
    category: "Adventure",
    description: "Baga Beach is a popular coastal destination known for its sandy shoreline, water sports, restaurants and lively beach atmosphere.",
    historicalSignificance: "The beach forms part of Goa's long-established coastal tourism and fishing heritage.",
    bestTimeToVisit: "November to February",
    entryFee: "Beach access is generally free; activities may have charges.",
    timings: "Open beach area; individual businesses have their own timings.",
    nearbyAttractions: ["Calangute Beach", "Anjuna Beach", "Fort Aguada"]
  },
  {
    placeName: "Statue of Unity",
    stateSlug: "gujarat",
    city: "Kevadia",
    category: "Heritage",
    description: "The Statue of Unity is a monumental statue dedicated to Sardar Vallabhbhai Patel. It is surrounded by visitor attractions and scenic landscapes.",
    historicalSignificance: "The statue honours Sardar Vallabhbhai Patel and his contribution to India's unity and independence.",
    bestTimeToVisit: "October to February",
    entryFee: "Ticket charges depend on the attractions selected.",
    timings: "Check the official website for current timings.",
    nearbyAttractions: ["Valley of Flowers", "Sardar Sarovar Dam", "Jungle Safari"]
  },
  {
    placeName: "Sultanpur National Park",
    stateSlug: "haryana",
    city: "Gurugram",
    category: "Nature",
    description: "Sultanpur National Park is a popular bird sanctuary known for its wetlands and seasonal migratory birds.",
    historicalSignificance: "It is an important protected wetland and bird habitat in Haryana.",
    bestTimeToVisit: "November to February",
    entryFee: "Check current park entry charges.",
    timings: "Check official park timings and weekly closure."
    ,nearbyAttractions: ["Damdama Lake", "Kingdom of Dreams area", "Leisure Valley Park"]
  },
  {
    placeName: "Rohtang Pass",
    stateSlug: "himachal-pradesh",
    city: "Manali",
    category: "Adventure",
    description: "Rohtang Pass is a high mountain pass known for snow-covered landscapes, mountain scenery and adventure tourism.",
    historicalSignificance: "The pass has historically connected the Kullu Valley with the Lahaul and Spiti regions.",
    bestTimeToVisit: "May to October, subject to road conditions",
    entryFee: "Permits and vehicle charges may apply.",
    timings: "Access depends on weather and government permissions.",
    nearbyAttractions: ["Solang Valley", "Manali", "Atal Tunnel"]
  },
  {
    placeName: "Hundru Falls",
    stateSlug: "jharkhand",
    city: "Ranchi",
    category: "Nature",
    description: "Hundru Falls is a scenic waterfall formed by the Subarnarekha River. It is surrounded by rocky landscapes and greenery.",
    historicalSignificance: "The waterfall is one of the well-known natural attractions of the Ranchi region.",
    bestTimeToVisit: "July to February",
    entryFee: "Local entry charges may apply.",
    timings: "Visit during daylight hours.",
    nearbyAttractions: ["Jonha Falls", "Dassam Falls", "Rock Garden Ranchi"]
  },
  {
    placeName: "Mysore Palace",
    stateSlug: "karnataka",
    city: "Mysuru",
    category: "Heritage",
    description: "Mysore Palace is a grand royal palace famous for its architecture, decorated halls and illuminated appearance during special occasions.",
    historicalSignificance: "The palace was the royal residence of the Wadiyar dynasty and represents the history of the Kingdom of Mysore.",
    bestTimeToVisit: "October to February",
    entryFee: "Entry fee may apply.",
    timings: "Check official palace visiting timings.",
    nearbyAttractions: ["Chamundi Hills", "Brindavan Gardens", "St. Philomena's Church"]
  },
  {
    placeName: "Alleppey Backwaters",
    stateSlug: "kerala",
    city: "Alappuzha",
    category: "Nature",
    description: "The Alleppey Backwaters are famous for their network of canals, lagoons and waterways. Houseboat journeys offer visitors views of Kerala's village life and landscapes.",
    historicalSignificance: "The waterways have long supported local transport, fishing and trade.",
    bestTimeToVisit: "September to March",
    entryFee: "Houseboat and cruise charges vary.",
    timings: "Depends on the selected boat service.",
    nearbyAttractions: ["Alappuzha Beach", "Kumarakom", "Pathiramanal Island"]
  },
  {
    placeName: "Khajuraho Temples",
    stateSlug: "madhya-pradesh",
    city: "Khajuraho",
    category: "Heritage",
    description: "The Khajuraho Temples are famous for their detailed stone carvings and remarkable temple architecture.",
    historicalSignificance: "Built mainly by the Chandela dynasty, the temple group is a UNESCO World Heritage Site.",
    bestTimeToVisit: "October to March",
    entryFee: "Entry charges may apply to monument groups.",
    timings: "Check Archaeological Survey of India visitor timings.",
    nearbyAttractions: ["Raneh Falls", "Panna National Park", "Javari Temple"]
  },
  {
    placeName: "Gateway of India",
    stateSlug: "maharashtra",
    city: "Mumbai",
    category: "Heritage",
    description: "The Gateway of India is a famous waterfront monument overlooking the Arabian Sea in Mumbai.",
    historicalSignificance: "It was completed in the early twentieth century and became an important landmark of colonial-era Mumbai.",
    bestTimeToVisit: "November to February",
    entryFee: "Viewing the monument is generally free.",
    timings: "Open public area; check boat service timings separately.",
    nearbyAttractions: ["Taj Mahal Palace", "Elephanta Caves", "Colaba Causeway"]
  },
  {
    placeName: "Loktak Lake",
    stateSlug: "manipur",
    city: "Moirang",
    category: "Nature",
    description: "Loktak Lake is known for its floating vegetation masses called phumdis and its beautiful natural surroundings.",
    historicalSignificance: "The lake is an important ecological and cultural landmark of Manipur.",
    bestTimeToVisit: "October to March",
    entryFee: "Boating and other activities may have charges.",
    timings: "Check local boating schedules.",
    nearbyAttractions: ["Keibul Lamjao National Park", "INA Memorial", "Sendra Island"]
  },
  {
    placeName: "Living Root Bridges",
    stateSlug: "meghalaya",
    city: "Cherrapunji",
    category: "Adventure",
    description: "The living root bridges of Meghalaya are unique structures created by guiding the roots of rubber fig trees across streams.",
    historicalSignificance: "These bridges demonstrate traditional indigenous knowledge and sustainable living practices.",
    bestTimeToVisit: "October to April",
    entryFee: "Local village or guide charges may apply.",
    timings: "Visit during daylight hours.",
    nearbyAttractions: ["Nohkalikai Falls", "Mawsmai Cave", "Seven Sisters Falls"]
  },
  {
    placeName: "Vantawng Falls",
    stateSlug: "mizoram",
    city: "Serchhip",
    category: "Nature",
    description: "Vantawng Falls is one of Mizoram's best-known waterfalls, surrounded by green hills and forest landscapes.",
    historicalSignificance: "It is an important natural attraction representing the scenic beauty of Mizoram.",
    bestTimeToVisit: "September to January",
    entryFee: "Check local visitor information.",
    timings: "Visit during daylight hours.",
    nearbyAttractions: ["Thenzawl", "Aizawl", "Reiek"]
  },
  {
    placeName: "Dzukou Valley",
    stateSlug: "nagaland",
    city: "Kohima",
    category: "Adventure",
    description: "Dzukou Valley is famous for rolling green hills, seasonal flowers and trekking trails along the Nagaland-Manipur border region.",
    historicalSignificance: "The valley is an important natural landscape associated with the region's local communities and traditions.",
    bestTimeToVisit: "June to September for seasonal flowers; October to April for clearer trekking weather",
    entryFee: "Local entry and guide charges may apply.",
    timings: "Trekking access depends on weather and local rules.",
    nearbyAttractions: ["Kisama Heritage Village", "Kohima War Cemetery", "Japfu Peak"]
  },
  {
    placeName: "Konark Sun Temple",
    stateSlug: "odisha",
    city: "Konark",
    category: "Heritage",
    description: "Konark Sun Temple is a magnificent temple designed in the form of a giant stone chariot with detailed carvings.",
    historicalSignificance: "Built in the thirteenth century, it is a UNESCO World Heritage Site dedicated to the Sun God.",
    bestTimeToVisit: "October to February",
    entryFee: "Entry charges may apply.",
    timings: "Check official monument visiting timings.",
    nearbyAttractions: ["Chandrabhaga Beach", "Puri Jagannath Temple", "Pipili"]
  },
  {
    placeName: "Golden Temple",
    stateSlug: "punjab",
    city: "Amritsar",
    category: "Religious",
    description: "The Golden Temple, also known as Sri Harmandir Sahib, is a sacred Sikh shrine famous for its golden architecture and peaceful atmosphere.",
    historicalSignificance: "The shrine is a central place of worship in Sikhism and represents equality, service and community.",
    bestTimeToVisit: "October to March",
    entryFee: "Free entry; donations are voluntary.",
    timings: "Open to visitors throughout the day; check official guidance.",
    nearbyAttractions: ["Jallianwala Bagh", "Partition Museum", "Wagah Border"]
  },
  {
    placeName: "Hawa Mahal",
    stateSlug: "rajasthan",
    city: "Jaipur",
    category: "Heritage",
    description: "Hawa Mahal is a famous pink sandstone palace known for its many small windows and distinctive honeycomb-like facade.",
    historicalSignificance: "Built in 1799 by Maharaja Sawai Pratap Singh, it formed part of the royal city palace complex.",
    bestTimeToVisit: "October to March",
    entryFee: "Entry fee may apply.",
    timings: "Check current monument timings.",
    nearbyAttractions: ["City Palace Jaipur", "Jantar Mantar", "Amber Fort"]
  },
  {
    placeName: "Tsomgo Lake",
    stateSlug: "sikkim",
    city: "Gangtok",
    category: "Nature",
    description: "Tsomgo Lake is a beautiful high-altitude glacial lake surrounded by mountain scenery in Sikkim.",
    historicalSignificance: "The lake holds cultural importance for local communities and is a popular Himalayan destination.",
    bestTimeToVisit: "March to May and October to December",
    entryFee: "Permits and transport charges may apply.",
    timings: "Access depends on permits and weather.",
    nearbyAttractions: ["Nathula Pass", "Baba Harbhajan Singh Temple", "Gangtok"]
  },
  {
    placeName: "Meenakshi Amman Temple",
    stateSlug: "tamil-nadu",
    city: "Madurai",
    category: "Religious",
    description: "Meenakshi Amman Temple is famous for its colourful tower structures, sculptures and detailed Dravidian architecture.",
    historicalSignificance: "The temple is an important historic and religious landmark associated with the cultural heritage of Madurai.",
    bestTimeToVisit: "October to March",
    entryFee: "General entry and special access rules may vary.",
    timings: "Check official temple timings and visitor rules.",
    nearbyAttractions: ["Thirumalai Nayakkar Palace", "Gandhi Memorial Museum", "Alagar Kovil"]
  },
  {
    placeName: "Bhongir Fort",
    stateSlug: "telangana",
    city: "Bhongir",
    category: "Heritage",
    description: "Bhongir Fort is a historic hilltop fort built on a large rocky formation. It is known for its strategic location and panoramic views.",
    historicalSignificance: "The fort is traditionally associated with the Western Chalukya period and later regional rulers.",
    bestTimeToVisit: "October to February",
    entryFee: "Check current local entry information.",
    timings: "Visit during daylight hours.",
    nearbyAttractions: ["Yadadri Temple", "Kolanu Bharathi", "Hyderabad"]
  },
  {
    placeName: "Neermahal Palace",
    stateSlug: "tripura",
    city: "Melaghar",
    category: "Heritage",
    description: "Neermahal is a beautiful water palace located in the middle of Rudrasagar Lake. It combines Hindu and Mughal architectural influences.",
    historicalSignificance: "The palace was built as a summer residence for the royal family of Tripura.",
    bestTimeToVisit: "October to March",
    entryFee: "Entry and boat charges may apply.",
    timings: "Check current palace and boat timings.",
    nearbyAttractions: ["Rudrasagar Lake", "Ujjayanta Palace", "Sepahijala Wildlife Sanctuary"]
  },
  {
    placeName: "Taj Mahal",
    stateSlug: "uttar-pradesh",
    city: "Agra",
    category: "Heritage",
    description: "The Taj Mahal is a world-famous white marble monument known for its beautiful architecture and gardens.",
    historicalSignificance: "Built by Mughal emperor Shah Jahan in memory of Mumtaz Mahal, it is a UNESCO World Heritage Site.",
    bestTimeToVisit: "October to March",
    entryFee: "Ticket charges vary for domestic and international visitors.",
    timings: "Check official ticket information and weekly closure.",
    nearbyAttractions: ["Agra Fort", "Mehtab Bagh", "Fatehpur Sikri"]
  },
  {
    placeName: "Valley of Flowers",
    stateSlug: "uttarakhand",
    city: "Chamoli",
    category: "Nature",
    description: "Valley of Flowers is a Himalayan national park famous for its alpine flowers, mountain scenery and biodiversity.",
    historicalSignificance: "It is a UNESCO World Heritage Site recognised for its exceptional Himalayan natural environment.",
    bestTimeToVisit: "July to September",
    entryFee: "Park entry charges may apply.",
    timings: "Seasonal access; check official park and trekking information.",
    nearbyAttractions: ["Hemkund Sahib", "Joshimath", "Badrinath"]
  },
  {
    placeName: "Victoria Memorial",
    stateSlug: "west-bengal",
    city: "Kolkata",
    category: "Heritage",
    description: "Victoria Memorial is a grand marble monument surrounded by gardens and known for its museum collections and architecture.",
    historicalSignificance: "It was built in memory of Queen Victoria and is an important landmark of Kolkata's colonial-era history.",
    bestTimeToVisit: "October to March",
    entryFee: "Museum and garden entry charges may apply.",
    timings: "Check official museum timings and weekly closure.",
    nearbyAttractions: ["Indian Museum", "St. Paul's Cathedral", "Maidan"]
  },
  {
    placeName: "Radhanagar Beach",
    stateSlug: "andaman-and-nicobar-islands",
    city: "Swaraj Dweep",
    category: "Nature",
    description: "Radhanagar Beach is famous for its soft white sand, clear water and beautiful tropical surroundings.",
    historicalSignificance: "The beach is an internationally recognised natural attraction in the Andaman Islands.",
    bestTimeToVisit: "October to May",
    entryFee: "Check local visitor and activity rules.",
    timings: "Follow local beach access and safety instructions.",
    nearbyAttractions: ["Elephant Beach", "Kalapathar Beach", "Swaraj Dweep"]
  },
  {
    placeName: "Rock Garden",
    stateSlug: "chandigarh",
    city: "Chandigarh",
    category: "Heritage",
    description: "Rock Garden is a unique sculpture garden created using recycled materials and artistic installations.",
    historicalSignificance: "It was created by Nek Chand and is a celebrated example of creative reuse and public art.",
    bestTimeToVisit: "October to March",
    entryFee: "Entry fee may apply.",
    timings: "Check current visitor timings.",
    nearbyAttractions: ["Sukhna Lake", "Capitol Complex", "Rose Garden"]
  },
  {
    placeName: "Jampore Beach",
    stateSlug: "dadra-and-nagar-haveli-and-daman-and-diu",
    city: "Daman",
    category: "Nature",
    description: "Jampore Beach is a popular coastal attraction in Daman known for its shoreline and relaxed beach atmosphere.",
    historicalSignificance: "The beach is part of the coastal heritage and tourism landscape of the former Portuguese-administered Daman region.",
    bestTimeToVisit: "October to March",
    entryFee: "Beach access is generally free; activities may have charges.",
    timings: "Follow local beach safety guidance.",
    nearbyAttractions: ["Devka Beach", "Moti Daman Fort", "St. Jerome Fort"]
  },
  {
    placeName: "Red Fort",
    stateSlug: "delhi",
    city: "New Delhi",
    category: "Heritage",
    description: "Red Fort is a famous Mughal-era fort built from red sandstone. It is an important historical monument and national landmark.",
    historicalSignificance: "Built by Mughal emperor Shah Jahan, the fort is a UNESCO World Heritage Site and a major symbol of India's history.",
    bestTimeToVisit: "October to March",
    entryFee: "Entry charges may apply.",
    timings: "Check official monument timings and weekly closure.",
    nearbyAttractions: ["Jama Masjid", "Chandni Chowk", "Raj Ghat"]
  },
  {
    placeName: "Dal Lake",
    stateSlug: "jammu-and-kashmir",
    city: "Srinagar",
    category: "Nature",
    description: "Dal Lake is a beautiful lake in Srinagar famous for houseboats, shikara rides and mountain views.",
    historicalSignificance: "The lake is an important part of Kashmir's cultural life, tourism and traditional water-based activities.",
    bestTimeToVisit: "April to October",
    entryFee: "Shikara rides and houseboat stays have separate charges.",
    timings: "Activities depend on local operators and weather.",
    nearbyAttractions: ["Mughal Gardens", "Shankaracharya Temple", "Hazratbal Shrine"]
  },
  {
    placeName: "Pangong Lake",
    stateSlug: "ladakh",
    city: "Leh",
    category: "Nature",
    description: "Pangong Lake is a high-altitude lake famous for its changing shades of blue and dramatic mountain surroundings.",
    historicalSignificance: "The lake is a major natural landmark in the eastern Ladakh region.",
    bestTimeToVisit: "May to September",
    entryFee: "Permits and travel charges may apply.",
    timings: "Access depends on weather, permits and local regulations.",
    nearbyAttractions: ["Chang La Pass", "Thiksey Monastery", "Shey Palace"]
  },
  {
    placeName: "Agatti Island",
    stateSlug: "lakshadweep",
    city: "Agatti",
    category: "Nature",
    description: "Agatti Island is known for its clear waters, coral reefs, beaches and tropical island scenery.",
    historicalSignificance: "The island is part of the Lakshadweep archipelago and reflects the region's island culture and marine heritage.",
    bestTimeToVisit: "October to March",
    entryFee: "Entry permits and travel charges apply as per current rules.",
    timings: "Travel and activities depend on transport schedules and permits.",
    nearbyAttractions: ["Bangaram Island", "Kavaratti Island", "Kalpitti Island"]
  },
  {
    placeName: "Promenade Beach",
    stateSlug: "puducherry",
    city: "Puducherry",
    category: "Nature",
    description: "Promenade Beach is a popular seaside attraction in Puducherry, known for its rocky shoreline, walking paths and coastal views.",
    historicalSignificance: "The promenade forms part of Puducherry's historic French colonial waterfront area.",
    bestTimeToVisit: "October to March",
    entryFee: "Public beach promenade access is generally free.",
    timings: "Follow local traffic and pedestrian access rules.",
    nearbyAttractions: ["French Quarter", "Aurobindo Ashram", "Bharathi Park"]
  }
];

const seedAllDestinations = async () => {
  try {
    await connectDB();

    let insertedOrUpdated = 0;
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
            historicalSignificance: destination.historicalSignificance,
            bestTimeToVisit: destination.bestTimeToVisit,
            entryFee: destination.entryFee,
            timings: destination.timings,
            nearbyAttractions: destination.nearbyAttractions,
            state: state._id
          },
          $setOnInsert: {
            images: [],
            isVerified: false,
            location: {
              address: `${destination.placeName}, ${destination.city}, India`,
              mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${destination.placeName} ${destination.city} India`
              )}`
            }
          }
        },
        { upsert: true }
      );

      console.log(`${destination.placeName} saved successfully.`);
      insertedOrUpdated++;
    }

    const totalDestinations = await Destination.countDocuments();

    console.log("\nAll destination data seeded successfully!");
    console.log("Destinations processed:", insertedOrUpdated);
    console.log("Skipped:", skipped);
    console.log("Total destinations in database:", totalDestinations);
  } catch (error) {
    console.error("Destination seeding failed:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedAllDestinations();
