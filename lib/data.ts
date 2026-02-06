export interface Package {
  slug: string
  title: string
  days: number
  priceFrom: number
  locations: string[]
  highlights: string[]
  shortDescription: string
  itinerary: { day: number; title: string; details: string }[]
  images: string[]
  style: "adventure" | "cultural" | "wellness" | "wildlife" | "beach"
  featured: boolean
}

export interface Destination {
  slug: string
  name: string
  shortDescription: string
  highlights: string[]
  images: string[]
}

export interface Testimonial {
  id: number
  name: string
  location: string
  quote: string
  rating: number
  package: string
}

export interface Experience {
  id: number
  title: string
  description: string
  image: string
}

export const packages: Package[] = [
  {
    slug: "essence-of-sri-lanka",
    title: "Essence of Sri Lanka",
    days: 10,
    priceFrom: 2450,
    locations: ["Colombo", "Sigiriya", "Kandy", "Ella", "Yala", "Galle"],
    highlights: [
      "Climb the ancient Sigiriya Rock Fortress",
      "Private tea tasting in the highlands",
      "Luxury safari in Yala National Park",
      "Colonial heritage walk in Galle Fort",
    ],
    shortDescription:
      "A comprehensive journey through Sri Lanka's cultural triangle, misty highlands, and pristine southern coast.",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Colombo",
        details:
          "Welcome to Sri Lanka. Private transfer to your luxury boutique hotel. Evening at leisure to recover from your journey with a welcome dinner.",
      },
      {
        day: 2,
        title: "Colombo to Sigiriya",
        details:
          "Morning drive to the Cultural Triangle. Visit the Dambulla Cave Temple en route. Afternoon at leisure at your eco-luxury resort.",
      },
      {
        day: 3,
        title: "Sigiriya Exploration",
        details:
          "Early morning climb of the iconic Sigiriya Rock Fortress. Afternoon visit to ancient Polonnaruwa ruins with a private guide.",
      },
      {
        day: 4,
        title: "Sigiriya to Kandy",
        details:
          "Drive through spice gardens to the hill capital of Kandy. Evening visit to the Temple of the Sacred Tooth Relic.",
      },
      {
        day: 5,
        title: "Kandy & Tea Country",
        details:
          "Morning botanical gardens visit. Scenic train journey through tea plantations to Nuwara Eliya. Private tea factory tour.",
      },
      {
        day: 6,
        title: "Nuwara Eliya to Ella",
        details:
          "Visit a working tea estate. Drive through breathtaking mountain scenery to the charming town of Ella.",
      },
      {
        day: 7,
        title: "Ella Adventures",
        details:
          "Hike to Little Adam's Peak at sunrise. Visit the iconic Nine Arch Bridge. Afternoon cooking class with a local family.",
      },
      {
        day: 8,
        title: "Ella to Yala",
        details:
          "Morning drive to Yala. Afternoon luxury safari in search of leopards, elephants, and exotic birdlife.",
      },
      {
        day: 9,
        title: "Yala to Galle",
        details:
          "Morning safari drive. Continue to the colonial gem of Galle. Walking tour of the UNESCO World Heritage Fort.",
      },
      {
        day: 10,
        title: "Departure",
        details:
          "Leisure morning in Galle. Transfer to Colombo airport for your departure flight.",
      },
    ],
    images: [
      "/images/packages/essence-1.jpg",
      "/images/packages/essence-2.jpg",
      "/images/packages/essence-3.jpg",
    ],
    style: "cultural",
    featured: true,
  },
  {
    slug: "wildlife-wonders",
    title: "Wildlife Wonders",
    days: 7,
    priceFrom: 1850,
    locations: ["Wilpattu", "Minneriya", "Yala"],
    highlights: [
      "Big 5 safari experience",
      "Elephant gathering at Minneriya",
      "Leopard tracking in Yala",
      "Bird watching in Bundala",
    ],
    shortDescription:
      "An immersive wildlife adventure through Sri Lanka's most renowned national parks and sanctuaries.",
    itinerary: [
      {
        day: 1,
        title: "Arrival & Wilpattu",
        details:
          "Airport pickup and transfer to Wilpattu. Evening safari in Sri Lanka's largest national park.",
      },
      {
        day: 2,
        title: "Wilpattu Safari",
        details:
          "Full day exploring Wilpattu's dense forests in search of leopards, sloth bears, and elephants.",
      },
      {
        day: 3,
        title: "Minneriya National Park",
        details:
          "Transfer to Minneriya. Witness the famous elephant gathering - one of nature's greatest spectacles.",
      },
      {
        day: 4,
        title: "Kaudulla & Eco-Lodge",
        details:
          "Morning safari at Kaudulla. Relax at your treehouse eco-lodge surrounded by nature.",
      },
      {
        day: 5,
        title: "Journey to Yala",
        details:
          "Scenic drive to Yala, home to the world's highest density of leopards. Evening safari.",
      },
      {
        day: 6,
        title: "Yala Safari Experience",
        details:
          "Early morning and afternoon safaris. Visit Bundala wetlands for flamingos and migratory birds.",
      },
      {
        day: 7,
        title: "Departure",
        details:
          "Final morning game drive. Transfer to Colombo airport for your departure.",
      },
    ],
    images: [
      "/images/packages/wildlife-1.jpg",
      "/images/packages/wildlife-2.jpg",
      "/images/packages/wildlife-3.jpg",
    ],
    style: "wildlife",
    featured: true,
  },
  {
    slug: "coastal-retreat",
    title: "Coastal Retreat",
    days: 8,
    priceFrom: 2200,
    locations: ["Negombo", "Mirissa", "Tangalle", "Galle"],
    highlights: [
      "Whale watching in Mirissa",
      "Private beach dinners",
      "Snorkeling & diving",
      "Galle Fort exploration",
    ],
    shortDescription:
      "A luxurious beach-hopping journey along Sri Lanka's stunning southern coastline.",
    itinerary: [
      {
        day: 1,
        title: "Welcome to Negombo",
        details:
          "Arrive in Colombo. Short transfer to the fishing town of Negombo. Sunset catamaran cruise.",
      },
      {
        day: 2,
        title: "Negombo to Bentota",
        details:
          "Explore Negombo's fish market. Drive south to Bentota. Water sports and river safari.",
      },
      {
        day: 3,
        title: "Bentota Leisure",
        details:
          "Full day at your beachfront resort. Optional spa treatments and cooking classes.",
      },
      {
        day: 4,
        title: "Mirissa Magic",
        details:
          "Continue to Mirissa. Afternoon at leisure on one of Sri Lanka's most beautiful beaches.",
      },
      {
        day: 5,
        title: "Whale Watching",
        details:
          "Early morning whale watching excursion. Afternoon snorkeling. Evening beach dinner.",
      },
      {
        day: 6,
        title: "Tangalle Tranquility",
        details:
          "Drive to the unspoiled beaches of Tangalle. Visit a sea turtle conservation center.",
      },
      {
        day: 7,
        title: "Galle Heritage",
        details:
          "Transfer to Galle. Explore the UNESCO Fort, boutique shops, and colonial architecture.",
      },
      {
        day: 8,
        title: "Departure",
        details:
          "Morning at leisure. Transfer to Colombo airport for your flight home.",
      },
    ],
    images: [
      "/images/packages/coastal-1.jpg",
      "/images/packages/coastal-2.jpg",
      "/images/packages/coastal-3.jpg",
    ],
    style: "beach",
    featured: true,
  },
  {
    slug: "ayurveda-wellness",
    title: "Ayurveda & Wellness",
    days: 12,
    priceFrom: 3200,
    locations: ["Negombo", "Sigiriya", "Kandy", "Bentota"],
    highlights: [
      "Authentic Ayurvedic treatments",
      "Yoga & meditation retreats",
      "Herbal gardens tour",
      "Wellness cuisine experiences",
    ],
    shortDescription:
      "A transformative wellness journey combining ancient Ayurvedic healing with Sri Lanka's natural beauty.",
    itinerary: [
      {
        day: 1,
        title: "Arrival & Consultation",
        details:
          "Welcome to Sri Lanka. Transfer to your Ayurvedic resort. Initial consultation with resident physician.",
      },
      {
        day: 2,
        title: "Begin Treatments",
        details:
          "Start your personalized Ayurvedic program with morning yoga, treatments, and wellness cuisine.",
      },
      {
        day: 3,
        title: "Detox & Healing",
        details:
          "Continue treatments focusing on detoxification. Meditation sessions and herbal therapy.",
      },
      {
        day: 4,
        title: "Cultural Wellness",
        details:
          "Transfer to Sigiriya. Visit ancient temples and experience Buddhist meditation practices.",
      },
      {
        day: 5,
        title: "Sigiriya Mindfulness",
        details:
          "Sunrise yoga at Sigiriya. Explore the rock fortress with mindful walking meditation.",
      },
      {
        day: 6,
        title: "Journey to Kandy",
        details:
          "Drive to Kandy through healing herb gardens. Evening temple ceremony.",
      },
      {
        day: 7,
        title: "Kandy Retreat",
        details:
          "Morning yoga overlooking the lake. Visit botanical gardens. Afternoon spa treatments.",
      },
      {
        day: 8,
        title: "Tea Country Wellness",
        details:
          "Scenic journey to hill country. Forest bathing and nature walks.",
      },
      {
        day: 9,
        title: "Beach Wellness",
        details:
          "Transfer to Bentota beach resort. Begin beach-based wellness program.",
      },
      {
        day: 10,
        title: "Ocean Therapy",
        details:
          "Beach yoga and swimming. Ayurvedic treatments with ocean views.",
      },
      {
        day: 11,
        title: "Integration Day",
        details:
          "Final treatments and consultations. Learn practices to continue at home.",
      },
      {
        day: 12,
        title: "Departure",
        details:
          "Morning meditation. Transfer to airport with a renewed sense of wellbeing.",
      },
    ],
    images: [
      "/images/packages/wellness-1.jpg",
      "/images/packages/wellness-2.jpg",
      "/images/packages/wellness-3.jpg",
    ],
    style: "wellness",
    featured: true,
  },
  {
    slug: "adventure-explorer",
    title: "Adventure Explorer",
    days: 9,
    priceFrom: 1950,
    locations: ["Kitulgala", "Ella", "Knuckles", "Sinharaja"],
    highlights: [
      "White water rafting",
      "Mountain trekking",
      "Rainforest expedition",
      "Rock climbing & abseiling",
    ],
    shortDescription:
      "An adrenaline-fueled adventure through Sri Lanka's most thrilling landscapes and activities.",
    itinerary: [
      {
        day: 1,
        title: "Arrival & Kitulgala",
        details:
          "Welcome to Sri Lanka. Transfer to Kitulgala, the adventure capital.",
      },
      {
        day: 2,
        title: "River Adventures",
        details:
          "Full day white water rafting on the Kelani River. Waterfall abseiling.",
      },
      {
        day: 3,
        title: "Jungle Trekking",
        details:
          "Trek through the rainforest. Visit the filming location of Bridge on the River Kwai.",
      },
      {
        day: 4,
        title: "Knuckles Mountains",
        details:
          "Transfer to the Knuckles Range. Begin multi-day mountain trek.",
      },
      {
        day: 5,
        title: "Summit Trek",
        details:
          "Trek to the summit. Camp under the stars in the wilderness.",
      },
      {
        day: 6,
        title: "Descent to Ella",
        details:
          "Complete the trek. Transfer to Ella for rock climbing introduction.",
      },
      {
        day: 7,
        title: "Ella Adventures",
        details:
          "Rock climbing and zip-lining. Hike to Ella Rock for sunset views.",
      },
      {
        day: 8,
        title: "Sinharaja Rainforest",
        details:
          "Journey to Sinharaja, a UNESCO World Heritage rainforest. Guided nature walk.",
      },
      {
        day: 9,
        title: "Departure",
        details:
          "Morning birdwatching. Transfer to Colombo airport for departure.",
      },
    ],
    images: [
      "/images/packages/adventure-1.jpg",
      "/images/packages/adventure-2.jpg",
      "/images/packages/adventure-3.jpg",
    ],
    style: "adventure",
    featured: true,
  },
  {
    slug: "heritage-trail",
    title: "Heritage Trail",
    days: 6,
    priceFrom: 1650,
    locations: ["Anuradhapura", "Polonnaruwa", "Sigiriya", "Kandy"],
    highlights: [
      "Ancient city explorations",
      "UNESCO World Heritage sites",
      "Temple ceremonies",
      "Traditional craft workshops",
    ],
    shortDescription:
      "A journey through Sri Lanka's ancient kingdoms and sacred heritage sites.",
    itinerary: [
      {
        day: 1,
        title: "Arrival & Anuradhapura",
        details:
          "Welcome transfer. Drive to the ancient capital of Anuradhapura.",
      },
      {
        day: 2,
        title: "Sacred City",
        details:
          "Full day exploring Anuradhapura's stupas, monasteries, and the sacred Bodhi Tree.",
      },
      {
        day: 3,
        title: "Polonnaruwa",
        details:
          "Transfer to Polonnaruwa. Explore the medieval capital by bicycle with expert guide.",
      },
      {
        day: 4,
        title: "Sigiriya Wonder",
        details:
          "Climb the magnificent Sigiriya Rock Fortress. Visit the Dambulla Cave Temple.",
      },
      {
        day: 5,
        title: "Royal Kandy",
        details:
          "Drive to Kandy. Visit the Temple of the Tooth. Evening cultural performance.",
      },
      {
        day: 6,
        title: "Departure",
        details:
          "Morning at Peradeniya Gardens. Transfer to Colombo airport.",
      },
    ],
    images: [
      "/images/packages/heritage-1.jpg",
      "/images/packages/heritage-2.jpg",
      "/images/packages/heritage-3.jpg",
    ],
    style: "cultural",
    featured: true,
  },
]

export const destinations: Destination[] = [
  {
    slug: "sigiriya",
    name: "Sigiriya",
    shortDescription:
      "The ancient rock fortress rising dramatically from the central plains, a UNESCO World Heritage marvel.",
    highlights: [
      "Climb the 1,200 steps to the summit",
      "Marvel at the ancient frescoes",
      "Explore the water gardens below",
      "Witness breathtaking sunrise views",
    ],
    images: ["/images/destinations/sigiriya-1.jpg", "/images/destinations/sigiriya-2.jpg"],
  },
  {
    slug: "kandy",
    name: "Kandy",
    shortDescription:
      "The cultural capital nestled in the hills, home to the sacred Temple of the Tooth Relic.",
    highlights: [
      "Visit the Temple of the Sacred Tooth",
      "Explore the Royal Botanical Gardens",
      "Experience traditional Kandyan dance",
      "Stroll around the scenic lake",
    ],
    images: ["/images/destinations/kandy-1.jpg", "/images/destinations/kandy-2.jpg"],
  },
  {
    slug: "ella",
    name: "Ella",
    shortDescription:
      "A charming hill town surrounded by tea plantations, waterfalls, and misty mountains.",
    highlights: [
      "Hike to Little Adam's Peak",
      "See the iconic Nine Arch Bridge",
      "Visit tea plantations and factories",
      "Enjoy the scenic train journey",
    ],
    images: ["/images/destinations/ella-1.jpg", "/images/destinations/ella-2.jpg"],
  },
  {
    slug: "galle",
    name: "Galle",
    shortDescription:
      "A colonial gem on the southern coast, featuring a UNESCO-listed fort and vibrant culture.",
    highlights: [
      "Walk the historic fort ramparts",
      "Explore boutique shops and cafes",
      "Visit the lighthouse at sunset",
      "Discover Dutch colonial architecture",
    ],
    images: ["/images/destinations/galle-1.jpg", "/images/destinations/galle-2.jpg"],
  },
  {
    slug: "yala",
    name: "Yala",
    shortDescription:
      "Sri Lanka's premier wildlife sanctuary, home to the world's highest density of leopards.",
    highlights: [
      "Spot elusive leopards on safari",
      "See elephants, crocodiles, and bears",
      "Enjoy expert naturalist guides",
      "Experience luxury tented camps",
    ],
    images: ["/images/destinations/yala-1.jpg", "/images/destinations/yala-2.jpg"],
  },
  {
    slug: "mirissa",
    name: "Mirissa",
    shortDescription:
      "A pristine beach paradise known for whale watching, surfing, and golden sunsets.",
    highlights: [
      "Go whale and dolphin watching",
      "Relax on palm-fringed beaches",
      "Enjoy fresh seafood by the ocean",
      "Try surfing or snorkeling",
    ],
    images: ["/images/destinations/mirissa-1.jpg", "/images/destinations/mirissa-2.jpg"],
  },
]

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah & James Mitchell",
    location: "London, UK",
    quote:
      "Ceylon Gate crafted the most incredible honeymoon for us. Every detail was perfect, from the private transfers to the handpicked boutique hotels. The sunrise at Sigiriya will stay with us forever.",
    rating: 5,
    package: "Essence of Sri Lanka",
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "Singapore",
    quote:
      "As a wildlife photographer, I've traveled extensively, but the safari experience with Ceylon Gate was exceptional. Our guide's knowledge of leopard behavior led to incredible encounters.",
    rating: 5,
    package: "Wildlife Wonders",
  },
  {
    id: 3,
    name: "Emma van der Berg",
    location: "Amsterdam, Netherlands",
    quote:
      "The Ayurveda retreat exceeded all expectations. The treatments were authentic, the food was healing, and I returned home feeling completely renewed. Highly recommend!",
    rating: 5,
    package: "Ayurveda & Wellness",
  },
  {
    id: 4,
    name: "Robert & Lisa Taylor",
    location: "Sydney, Australia",
    quote:
      "We've done many luxury trips, but Ceylon Gate's attention to detail and personal service was outstanding. The private chauffeur and 24/7 support made everything seamless.",
    rating: 5,
    package: "Coastal Retreat",
  },
  {
    id: 5,
    name: "Hiroshi Tanaka",
    location: "Tokyo, Japan",
    quote:
      "The Heritage Trail was a journey through time. Our guide's passion for Sri Lankan history brought every ancient site to life. A truly educational and inspiring experience.",
    rating: 5,
    package: "Heritage Trail",
  },
  {
    id: 6,
    name: "Anna Schmidt",
    location: "Munich, Germany",
    quote:
      "From the moment we landed until our departure, everything was taken care of. The customized itinerary perfectly balanced adventure with relaxation. Simply perfect!",
    rating: 5,
    package: "Adventure Explorer",
  },
]

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Private Safari Adventures",
    description:
      "Exclusive wildlife encounters in Sri Lanka's pristine national parks with expert naturalist guides.",
    image: "/images/experiences/safari.jpg",
  },
  {
    id: 2,
    title: "Luxury Train Journeys",
    description:
      "Travel through misty tea country aboard scenic trains, upgraded with private comfort and gourmet meals.",
    image: "/images/experiences/train.jpg",
  },
  {
    id: 3,
    title: "Ancient Temple Ceremonies",
    description:
      "Witness sacred rituals and blessing ceremonies at Sri Lanka's most revered Buddhist temples.",
    image: "/images/experiences/temple.jpg",
  },
  {
    id: 4,
    title: "Tea Estate Experiences",
    description:
      "Visit working tea plantations for private tastings and learn the art of Ceylon tea production.",
    image: "/images/experiences/tea.jpg",
  },
  {
    id: 5,
    title: "Ocean & Beach Escapes",
    description:
      "From whale watching to private beach dinners, discover Sri Lanka's stunning coastline in style.",
    image: "/images/experiences/beach.jpg",
  },
  {
    id: 6,
    title: "Culinary Journeys",
    description:
      "Embark on food trails, cooking classes, and fine dining experiences celebrating Sri Lankan cuisine.",
    image: "/images/experiences/culinary.jpg",
  },
]

export const trustFeatures = [
  {
    title: "Private Chauffeur",
    description: "Luxury vehicles with professional English-speaking drivers",
  },
  {
    title: "Handpicked Stays",
    description: "Curated selection of boutique hotels and luxury resorts",
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock assistance throughout your journey",
  },
  {
    title: "Tailor-Made Routes",
    description: "Fully customized itineraries crafted to your preferences",
  },
]
