import { NexusCoreData } from './nexus-schema';

export const organicKiranaData: NexusCoreData = {
  business: {
    name: "PureEarth Organic Store",
    tagline: "Farm to Table, Digitized",
    type: "Premium Grocery & Lifestyle",
    domain: "RETAIL",
    location: "Indira Nagar, Bangalore",
    phone: "+91 80 4422 1100",
    whatsapp: "+91 99000 11222",
    email: "hello@pureearth.in",
    website: "https://pureearth.in",
    paymentMethods: "UPI, Cards, Cash On Delivery",
    certifications: ["FSSAI Certified", "Certified Organic Producer"],
    taxNote: "Prices inclusive of all taxes",
    ageGroup: "All ages",
    logoPlaceholder: "P",
    brandColors: {
      primary: "#1B263B",
      secondary: "#F1FAEE",
      accent: "#E63946"
    }
  },
  universalInclusions: [
    "Eco-friendly paper packaging",
    "Same-day delivery within 5km",
    "Quality assurance guarantee",
    "Easy returns & refunds"
  ],
  universalExclusions: [
    "Delivery charges for orders below ₹500",
    "International shipping"
  ],
  services: [
    {
      id: "organic_quinoa_1kg",
      name: "White Quinoa (Refill Pack)",
      type: "Product",
      shortDescription: "High-protein, pesticide-free white quinoa sourced from sustainable farms in South India.",
      durationLabel: "Shelf life: 12mo",
      difficulty: "Regular",
      price: 350,
      priceLabel: "per 1kg",
      currency: "INR",
      emiAvailable: false,
      startLocation: "In Stock",
      endLocation: "",
      maxAltitude: "Premium Grade",
      totalDistance: "Grains",
      bestTime: "Year-round",
      ageGroup: "All",
      startTime: "Delivery: 2 hrs",
      endTime: "",
      bookingUrl: "#",
      tags: ["Healthy", "Organic", "Protein", "Staple"],
      confidence: {},
      itinerary: [
        { day: 1, title: "Order Processed", detail: "Item picked and packed in eco-friendly bag." },
        { day: 2, title: "Out for Delivery", detail: "Handed over to local delivery partner." }
      ],
      inclusions: ["Recipe card included"],
      exclusions: [],
      carryList: { footwear: [], clothing: [], gear: [], hygiene: [], documents: [], misc: [] }
    }
  ]
};
