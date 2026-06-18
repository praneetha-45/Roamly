import destinations from "../data/places";

const MODEL_NAME = "gemini-1.5-flash";

/**
 * Call Google Gemini API to generate structured itinerary.
 */
export async function generateItinerary(tripData) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
  
  if (!apiKey) {
    console.warn("No Gemini API key found. Generating premium fallback itinerary.");
    return generateFallbackItinerary(tripData);
  }

  const promptText = `
    Generate a comprehensive, premium travel itinerary for a trip from "${tripData.from}" to "${tripData.to}" for "${tripData.travellers}".
    Trip duration: ${tripData.days} (From: ${tripData.startDate} to ${tripData.endDate}).
    Budget tier: "${tripData.budget}".
    Travel style preference: "${tripData.travelStyle || 'any'}".
    Transportation preference: "${tripData.transportPreference || 'any'}".
    User general preferences: "${tripData.preferences ? tripData.preferences.join(', ') : 'any'}".

    You must output a single valid JSON object. Do NOT wrap the JSON in markdown blocks like \`\`\`json or \`\`\`. The JSON structure must match the following schema:
    {
      "tripSummary": {
        "from": "string",
        "to": "string",
        "travellers": "string",
        "startDate": "string",
        "endDate": "string",
        "budget": "string",
        "days": "string"
      },
      "itinerary": [
        {
          "day": number,
          "title": "string",
          "activities": ["string"]
        }
      ],
      "attractions": [
        {
          "name": "string",
          "desc": "string"
        }
      ],
      "gems": [
        {
          "name": "string",
          "desc": "string"
        }
      ],
      "foods": [
        {
          "name": "string",
          "desc": "string"
        }
      ],
      "budgetBreakdown": {
        "accommodation": number,
        "travel": number,
        "food": number,
        "activities": number
      },
      "travelTips": ["string"],
      "etiquette": ["string"],
      "transportation": [
        {
          "mode": "string",
          "cost": "string",
          "time": "string",
          "speed": "string"
        }
      ],
      "packing": ["string"],
      "hotels": [
        {
          "name": "string",
          "rating": "string",
          "price": "string",
          "desc": "string"
        }
      ]
    }

    Please make all costs, estimates, and values suited to the chosen budget tier in Indian Rupees (₹). Make sure attractions, hidden gems, food recommendations, and hotels are highly relevant to "${tripData.to}". Make sure the itinerary has exactly the number of days specified: ${tripData.days}.
  `;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: promptText,
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API Error: Status ${response.status}`);
    }

    const result = await response.json();
    const textResponse = result.candidates[0].content.parts[0].text;
    
    // Parse response
    const parsedData = JSON.parse(textResponse.trim());
    return parsedData;
  } catch (error) {
    console.error("Gemini Generation failed:", error);
    // Fall back to robust generator on API failure
    return generateFallbackItinerary(tripData);
  }
}

/**
 * Generates a beautiful, highly customized, dynamic mock itinerary for any city.
 */
function generateFallbackItinerary(tripData) {
  const destination = tripData.to;
  const cityName = destination.split(",")[0].trim();
  const daysNum = parseInt(tripData.days) || 3;
  const isEconomy = tripData.budget.toLowerCase().includes("economy") || tripData.budget.toLowerCase().includes("budget");
  const isLuxury = tripData.budget.toLowerCase().includes("luxury");

  // Determine budget splits in INR
  const baseCost = isEconomy ? 5000 : isLuxury ? 40000 : 15000;
  const accommodation = baseCost * daysNum * 0.4;
  const travel = baseCost * daysNum * 0.3;
  const food = baseCost * daysNum * 0.15;
  const activities = baseCost * daysNum * 0.15;

  // Day-wise itinerary generator
  const itinerary = [];
  const dailyThemes = [
    "Exploring Historic Landmarks & Cultural Icons",
    "Scenic Nature Excursions & Hidden Outlooks",
    "Culinary Adventures & Art Walkways",
    "Local Markets Shopping & Leisure",
    "Thrilling Outdoor Adventures",
    "Coastal Walks & Panoramic Viewpoints",
    "Museum Explorations & Premium dining",
    "Neighboring Village/Countryside Tour",
    "Parks Wanderings & Evening Cruise",
    "Memorable Sunset Farewell Dinner"
  ];

  for (let d = 1; d <= daysNum; d++) {
    const theme = dailyThemes[(d - 1) % dailyThemes.length];
    itinerary.push({
      day: d,
      title: `${theme} in ${cityName}`,
      activities: [
        `Morning: Kickstart the day visiting the historic heart of ${cityName} and tasting local breakfast specialties.`,
        `Afternoon: Join a guided walking tour covering key architectural sites, gardens, and photo-spots.`,
        `Evening: Dine at a top-rated traditional restaurant in ${cityName} followed by a relaxing stroll around the city center.`
      ]
    });
  }

  // Find if we have static place assets
  const placeAsset = destinations.find(p => p.name.toLowerCase().includes(cityName.toLowerCase())) || {
    hero: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=80",
    description: `A stunning escape filled with local culture, beautiful streets, and incredible food.`
  };

  return {
    isDemo: true,
    tripSummary: {
      from: tripData.from,
      to: destination,
      travellers: tripData.travellers,
      startDate: tripData.startDate,
      endDate: tripData.endDate,
      budget: tripData.budget,
      days: tripData.days
    },
    itinerary,
    attractions: [
      { name: `${cityName} Grand Cathedral`, desc: `A breathtaking architectural landmark in ${cityName} offering rich history and stunning views.` },
      { name: `The Gardens of ${cityName}`, desc: `A tranquil park featuring native flora, water fountains, and peaceful walking pathways.` },
      { name: `${cityName} Cultural Square`, desc: `The vibrant heart of the city featuring local street performance, cafes, and historic statues.` }
    ],
    gems: [
      { name: `Secret Alleyways of ${cityName}`, desc: `A quiet labyrinth of vintage shops, cozy bookshops, and artisan coffee stands.` },
      { name: `${cityName} Skyline Lookout`, desc: `An elevated vista point away from the crowd, perfect for watching the sunset.` },
      { name: `The Riverside Trail`, desc: `A scenic, shaded walking path along the local river lined with quaint benches.` }
    ],
    foods: [
      { name: `${cityName} Savory Stew`, desc: `A rich broth cooked slowly with locally-sourced spices and tender ingredients.` },
      { name: `Fresh Baked ${cityName} Pastry`, desc: `A flaky, sweet local delicacy prepared fresh every morning by neighborhood bakers.` },
      { name: `Spiced Street Kebabs`, desc: `Popular grilled skewers glazed with traditional sauces, found in local markets.` }
    ],
    budgetBreakdown: {
      accommodation: Math.round(accommodation),
      travel: Math.round(travel),
      food: Math.round(food),
      activities: Math.round(activities)
    },
    travelTips: [
      `Pack comfortable walking shoes as ${cityName} is highly pedestrian-friendly.`,
      `Keep some small bills of local currency handy for street vendors and tips.`,
      `Travel during early mornings to beat the crowds at popular tourist spots.`
    ],
    etiquette: [
      `Greet locals politely using local gestures; a friendly smile goes a long way.`,
      `Dress modestly when visiting holy places or temples.`,
      `Always ask for permission before taking close-up pictures of local residents.`
    ],
    transportation: [
      { mode: "Flight / Train", cost: isEconomy ? "₹8,500" : isLuxury ? "₹45,000" : "₹18,000", time: "5 hrs", speed: "Fastest" },
      { mode: "Express Bus", cost: isEconomy ? "₹800" : isLuxury ? "₹3,500" : "₹1,500", time: "8 hrs", speed: "Economical" },
      { mode: "Local Cab / Auto", cost: isEconomy ? "₹600/day" : isLuxury ? "₹3,000/day" : "₹1,200/day", time: "Flexible", speed: "On-demand" }
    ],
    packing: [
      `Lightweight, breathable clothes.`,
      `A lightweight rain jacket or umbrella just in case.`,
      `Universal travel adapter and a fully charged power bank.`
    ],
    hotels: [
      { name: `${cityName} Grand Plaza`, rating: "4.8★", price: isEconomy ? "₹2,500/night" : isLuxury ? "₹18,500/night" : "₹6,000/night", desc: `Luxurious rooms overlooking the city square with complimentary breakfast.` },
      { name: `Riverside Heritage Inn`, rating: "4.5★", price: isEconomy ? "₹1,800/night" : isLuxury ? "₹12,000/night" : "₹4,200/night", desc: `A charming boutique hotel preserving old-world character, close to attractions.` },
      { name: `Green Oasis Hostel / Eco-Lodge`, rating: "4.2★", price: isEconomy ? "₹900/night" : isLuxury ? "₹8,000/night" : "₹2,500/night", desc: `Affordable, cozy, and sustainable lodging options with a friendly community vibe.` }
    ]
  };
}
