import { NexusCoreData } from './nexus-schema';

export const trekoTripData: NexusCoreData = {
  business: {
    name: "TrekoTrip",
    tagline: "Explore New Horizons",
    type: "Himalayan Trekking Company",
    domain: "ADVENTURE",
    location: "India — Uttarakhand & Himachal Pradesh",
    phone: "+91 95411 22222",
    whatsapp: "+91 95411 22222",
    email: "info@trekotrip.com",
    website: "https://trekotrip.com",
    paymentMethods: "Full payment | EMI available on select treks",
    certifications: ["Expert and certified hiking guides"],
    taxNote: "All prices exclusive of 5% GST",
    ageGroup: "16–45 years (no age bars for champions)",
    logoPlaceholder: "T",
    brandColors: {
      primary: "#0F3123",
      secondary: "#F9F5F1",
      accent: "#DAA520"
    }
  },
  universalInclusions: [
    "All meals (Day 1 dinner → last day breakfast)",
    "Tents, sleeping bags & sleeping mats",
    "Expert certified hiking guide",
    "Micro-spikes, gaiters & ropes (snow conditions)",
    "All forest & camping permits",
    "Basic first aid & medical kit"
  ],
  universalExclusions: [
    "5% GST (additional)",
    "Emergency evacuation charges",
    "Personal expenses",
    "Insurance policy",
    "Porter charges (max 10 kg, charges vary)",
    "Buffer day usage (₹2,500/day)",
    "Fees/permits for non-Indian nationals",
    "Dining during transit"
  ],
  services: [
    {
      id: "bhrigu_lake_2n3d",
      name: "Bhrigu Lake Trek",
      type: "Trek",
      shortDescription: "An accessible yet stunning alpine trek from Gulaba village to the enchanting Bhrigu Lake.",
      durationLabel: "2N / 3D",
      difficulty: "Easy",
      price: 4000,
      priceLabel: "Ex-Manali",
      currency: "INR",
      emiAvailable: true,
      startLocation: "Manali",
      endLocation: "Manali",
      maxAltitude: "14,000 ft (4,267 m)",
      totalDistance: "~24 km",
      bestTime: "April – October",
      ageGroup: "16–45 years",
      startTime: "9:00 AM Day 1",
      endTime: "4:00 PM Day 3",
      bookingUrl: "https://trekotrip.com/trek/bhrigu-lake-2n-3d-677507",
      tags: ["Manali", "Alpine Lake", "Weekend Trek", "Easy"],
      confidence: {},
      itinerary: [
        { day: 1, title: "Manali → Gulaba/Kulang → Rauli Kholi", detail: "Drive to Gulaba. Trek 6.5 km to Rauli Kholi campsite." },
        { day: 2, title: "Rauli Kholi → Bhrigu Lake → Rauli Kholi", detail: "Full day trek to Bhrigu Lake. Explore the lake at 14,000 ft." },
        { day: 3, title: "Rauli Kholi → Gulaba/Kulang → Manali", detail: "Descend 6.5 km and drive back to Manali." }
      ],
      inclusions: ["All meals D1 lunch → D3 breakfast"],
      exclusions: [],
      carryList: {
        footwear: ["High-ankle trekking shoes"],
        clothing: ["Trekking pants", "Thermal base layer"],
        gear: ["Rucksack", "Head torch"],
        hygiene: ["Sunscreen", "Lip balm"],
        documents: ["Govt ID"],
        misc: ["Power bank"]
      }
    },
    {
      id: "buran_ghati_6n7d",
      name: "Buran Ghati + Chandernahan Trek",
      type: "Trek",
      shortDescription: "A complete Himalayan odyssey through lush meadows and glacial lakes.",
      durationLabel: "6N / 7D",
      difficulty: "Moderate",
      price: 14500,
      priceLabel: "Ex-Shimla",
      currency: "INR",
      emiAvailable: true,
      startLocation: "Shimla",
      endLocation: "Shimla",
      maxAltitude: "4,575 m (Buran Pass)",
      totalDistance: "55 km",
      bestTime: "May–July, Sept–Oct",
      ageGroup: "16–45 years",
      startTime: "7:30 AM Day 1",
      endTime: "9:00 PM Day 7",
      bookingUrl: "https://trekotrip.com/trek/buran-ghati-with-chandernahan-trek-282540",
      tags: ["Shimla", "Glacial Lake", "High Pass", "Moderate"],
      confidence: {},
      itinerary: [
        { day: 1, title: "Shimla → Janglik", detail: "Drive 150 km to Janglik base camp." },
        { day: 2, title: "Janglik → Dayara meadow", detail: "Trek through forest into Dayara meadow." }
      ],
      inclusions: ["All meals D1 dinner → D7 breakfast"],
      exclusions: [],
      carryList: { footwear: [], clothing: [], gear: [], hygiene: [], documents: [], misc: [] }
    },
    {
      id: "bali_pass_6n7d",
      name: "Bali Pass Trek",
      type: "Trek",
      shortDescription: "A serious Himalayan high-pass crossing connecting Har Ki Dun and Yamunotri.",
      durationLabel: "6N / 7D",
      difficulty: "Moderate–Difficult",
      price: 17000,
      priceLabel: "Ex-Dehradun",
      currency: "INR",
      emiAvailable: false,
      startLocation: "Dehradun",
      endLocation: "Dehradun",
      maxAltitude: "4,950 m (Bali Pass)",
      totalDistance: "55 km",
      bestTime: "September – October",
      ageGroup: "16–45 years",
      startTime: "6:00 AM Day 1",
      endTime: "8:00 PM Day 7",
      bookingUrl: "https://trekotrip.com/trek/bali-pass-trek-6n-7d-990981",
      tags: ["Dehradun", "High Pass", "Challenging", "Snow Trek"],
      confidence: {},
      itinerary: [
        { day: 1, title: "Dehradun → Sankri", detail: "Drive 190 km to Sankri village." },
        { day: 5, title: "Odari → Bali Pass Summit", detail: "Challenging summit day at 4,950 m." }
      ],
      inclusions: ["All meals D1 dinner → D7 breakfast"],
      exclusions: [],
      carryList: { footwear: [], clothing: [], gear: [], hygiene: [], documents: [], misc: [] }
    }
  ]
};
