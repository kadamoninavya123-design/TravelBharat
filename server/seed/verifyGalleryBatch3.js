
const destinations = [
  "Keibul Lamjao National Park Manipur",
  "Khajuraho Temples Madhya Pradesh",
  "Konark Sun Temple Odisha",
  "Kurukshetra Haryana"
];

async function searchImages(place) {
  console.log("\n====================================");
  console.log("DESTINATION:", place);
  console.log("====================================");

  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `filetype:bitmap ${place}`,
    gsrnamespace: "6",
    gsrlimit: "8",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "800",
    format: "json",
    origin: "*"
  });

  const apiUrl =
    "https://commons.wikimedia.org/w/api.php?" + params.toString();

  try {
    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent": "TravelBharatGalleryResearch/1.0"
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    if (pages.length === 0) {
      console.log("No images found.");
      return;
    }

    pages.forEach((page, index) => {
      const info = page.imageinfo?.[0];

      console.log(`\nImage ${index + 1}: ${page.title}`);
      console.log("Preview:", info?.thumburl || "Not available");
      console.log("Original:", info?.url || "Not available");
    });
  } catch (error) {
    console.log("Search error:", error.message);
  }
}

async function run() {
  for (const place of destinations) {
    await searchImages(place);
    await new Promise(resolve => setTimeout(resolve, 1200));
  }

  console.log("\nImage verification search completed.");
}

run();

