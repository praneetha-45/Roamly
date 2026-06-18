import { Plane, Train, Car, Ship } from "lucide-react";

// Alias Lucide Ship icon as ShipIcon
const ShipIcon = Ship;

const itineraryDetails = {
  "bali": {
    temp: "29°C",
    cond: "Tropical & Sunny",
    humidity: "82%",
    wind: "12 km/h",
    attractions: [
      { name: "Uluwatu Cliff Temple", desc: "Stunning cliffside Hindu temple famous for sunset views and traditional Kecak dance." },
      { name: "Sacred Monkey Forest", desc: "A sanctuary populated by friendly macaques amidst ancient temple ruins in Ubud." },
      { name: "Tegalalang Rice Terraces", desc: "Scenic terraced hillside rice paddies offering iconic Bali swing experiences." }
    ],
    gems: [
      { name: "Sidemen Valley", desc: "Untouched, pristine valley showcasing Bali's traditional countryside." },
      { name: "Sekumpul Waterfalls", desc: "A cluster of seven towering waterfalls hidden inside dense rainforest gorges." },
      { name: "Nusa Ceningan Blue Lagoon", desc: "Stunning turquoise lagoon with dramatic cliffs, perfect for cliff jumping." }
    ],
    foods: [
      { name: "Nasi Goreng", desc: "Traditional aromatic fried rice served with a fried egg and satay skewers." },
      { name: "Babi Guling", desc: "Succulent spit-roasted suckling pig seasoned with local spices." },
      { name: "Sate Lilit", desc: "Minced seafood satay wrapped around lemongrass sticks." }
    ],
    transport: [
      { mode: "Flight", cost: "₹35,000", time: "8 hrs", speed: "Fastest", icon: Plane },
      { mode: "Fast Boat", cost: "₹3,200", time: "2 hrs", speed: "Scenic", icon: ShipIcon },
      { mode: "Private Driver / Scooter", cost: "₹1,200/day", time: "Flexible", speed: "Adventurous", icon: Car }
    ]
  },
  "tokyo": {
    temp: "18°C",
    cond: "Partly Cloudy",
    humidity: "55%",
    wind: "8 km/h",
    attractions: [
      { name: "Senso-ji Temple", desc: "Tokyo's oldest and most iconic Buddhist temple located in Asakusa." },
      { name: "Shibuya Crossing", desc: "The world's busiest pedestrian intersection surrounded by vibrant neon lights." },
      { name: "Tokyo Skytree", desc: "Modern tower offering panoramic views of Mount Fuji on clear days." }
    ],
    gems: [
      { name: "Todoroki Valley", desc: "A wooded walking path along a stream hidden right inside Tokyo's urban sprawl." },
      { name: "Yanaka District", desc: "One of the few neighborhoods that survived WWII, retaining old-school Tokyo vibes." },
      { name: "Golden Gai Alleys", desc: "A maze of six narrow alleys packed with over 200 micro-bars." }
    ],
    foods: [
      { name: "Fresh Sushi", desc: "Edomae sushi prepared by master chefs using premium cuts." },
      { name: "Tonkotsu Ramen", desc: "Rich pork bone broth served with tender chashu and noodles." },
      { name: "Yakitori", desc: "Grilled chicken skewers glazed with sweet soy tare sauce." }
    ],
    transport: [
      { mode: "Flight", cost: "₹75,000", time: "12 hrs", speed: "Standard", icon: Plane },
      { mode: "Bullet Train (Shinkansen)", cost: "₹10,500", time: "2.5 hrs", speed: "High Speed", icon: Train },
      { mode: "Subway (Metro)", cost: "₹800/day", time: "Instant", speed: "Efficient", icon: Train }
    ]
  },
  "paris": {
    temp: "15°C",
    cond: "Light Drizzle",
    humidity: "75%",
    wind: "14 km/h",
    attractions: [
      { name: "Eiffel Tower", desc: "The defining wrought-iron symbol of France, glowing beautifully at night." },
      { name: "Louvre Museum", desc: "World's largest art museum, home to the Mona Lisa and Venus de Milo." },
      { name: "Arc de Triomphe", desc: "Monumental arch overlooking the world-famous Champs-Élysées." }
    ],
    gems: [
      { name: "Promenade Plantée", desc: "An elevated linear parkway built on a historic railway viaduct." },
      { name: "La Petite Ceinture", desc: "An abandoned circular railway line reclaimed by lush wildflowers." },
      { name: "Saint-Serge de Radonège", desc: "A hidden, quaint wooden Russian Orthodox church in the 19th district." }
    ],
    foods: [
      { name: "French Croissant", desc: "Flaky, buttery pastries baked fresh every morning." },
      { name: "Coq au Vin", desc: "Chicken braised slowly in red Burgundy wine, mushrooms, and lardons." },
      { name: "Artisanal Macarons", desc: "Delicate meringue-based cookie shells filled with rich ganache." }
    ],
    transport: [
      { mode: "Flight", cost: "₹65,000", time: "10 hrs", speed: "Standard", icon: Plane },
      { mode: "TGV High-Speed Train", cost: "₹7,200", time: "3 hrs", speed: "Convenient", icon: Train },
      { mode: "Metro / RER", cost: "₹650/day", time: "Regular", speed: "Accessible", icon: Train }
    ]
  },
  "dubai": {
    temp: "36°C",
    cond: "Hot & Sunny",
    humidity: "40%",
    wind: "16 km/h",
    attractions: [
      { name: "Burj Khalifa", desc: "The tallest building in the world, featuring observation decks at 148 floors." },
      { name: "The Dubai Mall", desc: "A massive retail city with an indoor aquarium, ice rink, and fountains." },
      { name: "Palm Jumeirah", desc: "Man-made island archipelago shaped like a palm tree, featuring luxury resorts." }
    ],
    gems: [
      { name: "Al Bastakiya Quarter", desc: "Historic district with traditional gypsum wind towers and art galleries." },
      { name: "Love Lake Al Qudra", desc: "Two intertwined heart-shaped lakes set in the tranquil desert." },
      { name: "Coffee Museum", desc: "A quaint museum showing the rich global and Arabic history of coffee." }
    ],
    foods: [
      { name: "Chicken Shawarma", desc: "Spiced meat wrapped in flatbread with garlic toum and pickles." },
      { name: "Mandi", desc: "Fragrant rice and slow-cooked meat seasoned with hawaij spice mix." },
      { name: "Luqaimat", desc: "Deep-fried sweet dough balls drizzled with sweet date syrup." }
    ],
    transport: [
      { mode: "Flight", cost: "₹25,000", time: "5 hrs", speed: "Fastest", icon: Plane },
      { mode: "Dubai Metro", cost: "₹400/day", time: "Regular", speed: "Futuristic", icon: Train },
      { mode: "Private Cab / Uber", cost: "₹2,500/day", time: "On-demand", speed: "Comfortable", icon: Car }
    ]
  },
  "london": {
    temp: "14°C",
    cond: "Overcast",
    humidity: "78%",
    wind: "18 km/h",
    attractions: [
      { name: "Big Ben & Parliament", desc: "Iconic neo-Gothic clock tower standing majestically beside the River Thames." },
      { name: "Tower Bridge", desc: "Stunning suspension bridge featuring glass-floored high-level walkways." },
      { name: "The British Museum", desc: "World heritage museum housing the Rosetta Stone and Parthenon sculptures." }
    ],
    gems: [
      { name: "St Dunstan in the East", desc: "A gorgeous public garden inside the ruins of a medieval church." },
      { name: "Neal's Yard", desc: "A vibrant, colorful hidden courtyard tucked away in Covent Garden." },
      { name: "Little Venice", desc: "A scenic canal-junction district lined with narrowboats and waterside cafes." }
    ],
    foods: [
      { name: "Fish and Chips", desc: "Crispy beer-battered cod served with thick-cut chips and mushy peas." },
      { name: "Sunday Roast", desc: "Roasted beef served with Yorkshire puddings, vegetables, and gravy." },
      { name: "Shepherd's Pie", desc: "Minced lamb cooked with vegetables, topped with baked mashed potatoes." }
    ],
    transport: [
      { mode: "Flight", cost: "₹60,000", time: "9 hrs", speed: "Standard", icon: Plane },
      { mode: "Eurostar Train", cost: "₹8,800", time: "2 hrs", speed: "Rapid", icon: Train },
      { mode: "London Tube", cost: "₹950/day", time: "Frequent", speed: "Omnipresent", icon: Train }
    ]
  },
  "new york": {
    temp: "22°C",
    cond: "Clear Skies",
    humidity: "48%",
    wind: "10 km/h",
    attractions: [
      { name: "Statue of Liberty", desc: "Colossal neoclassical sculpture standing tall on Liberty Island." },
      { name: "Times Square", desc: "The bustling center of the theater district, illuminated by massive video screens." },
      { name: "Central Park", desc: "Huge green oasis with lakes, trees, and trails in Manhattan." }
    ],
    gems: [
      { name: "The Elevated Acre", desc: "A quiet, green meadow garden hidden on top of a downtown building." },
      { name: "Green-Wood Cemetery", desc: "Historic Gothic-style parkland boasting views of Manhattan." },
      { name: "Grand Central Whispering Gallery", desc: "Acoustical archway where whispers travel clearly across the ceiling." }
    ],
    foods: [
      { name: "New York Pizza Slice", desc: "Large, thin-crust fold-over slices topped with premium mozzarella." },
      { name: "Lox & Bagels", desc: "Chewy boiled bagels topped with cream cheese, capers, and smoked salmon." },
      { name: "NY Cheesecake", desc: "Rich, dense, and creamy cake on a buttery graham cracker crust." }
    ],
    transport: [
      { mode: "Flight", cost: "₹80,000", time: "7 hrs", speed: "Fastest", icon: Plane },
      { mode: "Amtrak Train", cost: "₹9,600", time: "3.5 hrs", speed: "Smooth", icon: Train },
      { mode: "NYC Subway", cost: "₹700/day", time: "24/7", speed: "Gritty & Fast", icon: Train }
    ]
  },
  "rome": {
    temp: "24°C",
    cond: "Warm & Sunny",
    humidity: "60%",
    wind: "9 km/h",
    attractions: [
      { name: "Colosseum", desc: "The largest ancient amphitheater ever built, situated in the heart of Rome." },
      { name: "Trevi Fountain", desc: "Magnificent Baroque stone fountain where travelers toss coins for good luck." },
      { name: "Vatican Museums", desc: "Vast papal collections containing Michelangelo's Sistine Chapel ceiling." }
    ],
    gems: [
      { name: "Quartiere Coppedè", desc: "A whimsical neighborhood showcasing an eclectic mix of Art Nouveau architecture." },
      { name: "Villa Celimontana Gardens", desc: "Quiet gardens with ancient obelisks and marble ruins." },
      { name: "The Appian Way", desc: "Ancient Roman military road flanked by catacombs and historic pine trees." }
    ],
    foods: [
      { name: "Pasta Carbonara", desc: "Rigatoni tossed with eggs, pecorino cheese, and crispy guanciale." },
      { name: "Gelato", desc: "Creamy, dense frozen dessert crafted with authentic natural ingredients." },
      { name: "Suppli", desc: "Deep-fried rice croquettes filled with marinara sauce and gooey mozzarella." }
    ],
    transport: [
      { mode: "Flight", cost: "₹68,000", time: "11 hrs", speed: "Standard", icon: Plane },
      { mode: "Frecciarossa Train", cost: "₹6,400", time: "2 hrs", speed: "High Speed", icon: Train },
      { mode: "Rome Transit Bus/Tram", cost: "₹500/day", time: "Regular", speed: "Scenic", icon: Car }
    ]
  },
  "santorini": {
    temp: "26°C",
    cond: "Sunny & Breezy",
    humidity: "62%",
    wind: "22 km/h",
    attractions: [
      { name: "Oia Caldera Cliffside", desc: "Whitewashed stone villages perched on volcanic cliffs offering iconic sunsets." },
      { name: "Akrotiri Archaeological Site", desc: "Minoan Bronze Age settlement preserved beneath volcanic ash." },
      { name: "Red Beach", desc: "Famous volcanic beach featuring towering iron-red cliff formations." }
    ],
    gems: [
      { name: "Megalochori Village", desc: "Lesser-visited traditional village with quiet alleys and blue-domed churches." },
      { name: "Heart of Santorini", desc: "A unique heart-shaped natural hole carved into a cliff face." },
      { name: "Amoudi Bay", desc: "Quiet fishing harbor directly beneath Oia, offering exceptional seafood." }
    ],
    foods: [
      { name: "Souvlaki & Gyros", desc: "Grilled meat wraps stuffed with tomatoes, onions, fries, and tzatziki." },
      { name: "Tomato Gefthedes", desc: "Crispy Santorini tomato fritters flavored with mint and onions." },
      { name: "Fava Dip", desc: "Warm puréed yellow split peas garnished with capers and olive oil." }
    ],
    transport: [
      { mode: "Flight", cost: "₹76,000", time: "13 hrs", speed: "Standard", icon: Plane },
      { mode: "Ferry", cost: "₹4,800", time: "5 hrs", speed: "Relaxed", icon: ShipIcon },
      { mode: "ATV / Buggy Rental", cost: "₹2,800/day", time: "Flexible", speed: "Fun", icon: Car }
    ]
  },
  "sydney": {
    temp: "20°C",
    cond: "Clear & Sunny",
    humidity: "50%",
    wind: "15 km/h",
    attractions: [
      { name: "Sydney Opera House", desc: "A multi-venue performing arts centre designed like sails in the harbor." },
      { name: "Bondi Beach", desc: "A world-renowned crescent-shaped beach offering iconic surfing waves." },
      { name: "Sydney Harbour Bridge", desc: "Steel arch bridge spanning the harbor, offering climbing tours." }
    ],
    gems: [
      { name: "Wendy's Secret Garden", desc: "A lush, artistic garden hidden away on Lavender Bay." },
      { name: "Paddington Reservoir Gardens", desc: "Subterranean Roman-style chambers transformed into a sunken garden." },
      { name: "Maccallum Pool", desc: "Historic wooden harbor pool offering views of the Sydney skyline." }
    ],
    foods: [
      { name: "Aussie Meat Pies", desc: "Shortcrust pies filled with minced meat and rich gravy." },
      { name: "Grilled Barramundi", desc: "Native Australian white fish grilled with lemon and garlic." },
      { name: "Lamingtons", desc: "Spongy cake squares dipped in chocolate icing and rolled in coconut flakes." }
    ],
    transport: [
      { mode: "Flight", cost: "₹90,000", time: "18 hrs", speed: "Long haul", icon: Plane },
      { mode: "Sydney Ferry Network", cost: "₹650/day", time: "Regular", speed: "Beautiful", icon: ShipIcon },
      { mode: "Sydney Trains & Light Rail", cost: "₹800/day", time: "Fast", speed: "Reliable", icon: Train }
    ]
  },
  "maldives": {
    temp: "30°C",
    cond: "Sunny & Tropical",
    humidity: "75%",
    wind: "11 km/h",
    attractions: [
      { name: "Male City Fish Market", desc: "Bustling market showcasing fresh catches and daily Maldivian culture." },
      { name: "Banana Reef", desc: "One of the oldest coral reef spots in the Maldives, populated by marine life." },
      { name: "Hulhumale Island Beach", desc: "Protected, peaceful white sand beach with turquoise waters." }
    ],
    gems: [
      { name: "Vaadhoo Island Beach", desc: "Famous beach showing sea glow bioluminescent light effects at night." },
      { name: "Addu Atoll", desc: "Quiet southern islands with rich history and bike trails." },
      { name: "Dhigurah Island", desc: "Lush, narrow island famous for swimming alongside giant whale sharks." }
    ],
    foods: [
      { name: "Mas Huni", desc: "Tuna salad shredded with grated coconut, chili, and red onion." },
      { name: "Garudhiya", desc: "Traditional hot clear fish broth served with steamed rice and lime." },
      { name: "Bis Keemiya", desc: "Pastry pastry rolls stuffed with sauteed cabbage, boiled egg, and onion." }
    ],
    transport: [
      { mode: "Flight", cost: "₹18,000", time: "4 hrs", speed: "Standard", icon: Plane },
      { mode: "Public Speedboat", cost: "₹4,000", time: "1 hr", speed: "Rapid", icon: ShipIcon },
      { mode: "Local Dhoni / Seaplane", cost: "₹28,000", time: "40 mins", speed: "Spectacular", icon: Plane }
    ]
  }
};

export { itineraryDetails, ShipIcon };
