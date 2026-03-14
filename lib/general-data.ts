import { NexusCoreData } from "./nexus-schema";

export const generalBusinessData: NexusCoreData = {
  business: {
    name: "Nexus Consulting Group",
    tagline: "Strategy. Transformation. Impact.",
    type: "Professional Services",
    domain: "GENERAL",
    location: "Global Presence",
    phone: "+1 (555) 012-3456",
    whatsapp: "+1 (555) 999-8888",
    email: "partner@nexusconsulting.com",
    website: "https://nexus-consulting.example.com",
    paymentMethods: "Bank Transfer, Credit Card",
    certifications: ["ISO 9001 Certified", "Global Excellence Award 2024"],
    taxNote: "Standard VAT/GST rates apply",
    ageGroup: "Corporate/Enterprise",
    logoPlaceholder: "N",
    brandColors: {
      primary: "#1A202C",
      secondary: "#F7FAFC",
      accent: "#3182CE"
    }
  },
  services: [
    {
      id: "strat-01",
      name: "Digital Transformation Strategy",
      type: "Professional Services",
      shortDescription: "End-to-end roadmap for digitizing core business operations and customer touchpoints.",
      durationLabel: "3 Months",
      difficulty: "Enterprise",
      price: 15000,
      priceLabel: "One-time",
      currency: "USD",
      emiAvailable: true,
      startLocation: "Remote/On-site",
      endLocation: "Live Operations",
      maxAltitude: "Business Level",
      totalDistance: "Consulting",
      bestTime: "Year-round",
      ageGroup: "Corporate",
      startTime: "Mon-Fri 9:00 AM",
      endTime: "Mon-Fri 5:00 PM",
      bookingUrl: "#",
      tags: ["Strategy", "Digital", "Consulting"],
      confidence: {},
      itinerary: [
        { day: 1, title: "Discovery", detail: "Deep dive into current operations." },
        { day: 2, title: "Blueprint", detail: "Designing the target state architecture." }
      ],
      inclusions: ["Weekly Stakeholder Calls", "Technical Documentation"],
      exclusions: ["Software License Fees"],
      carryList: { footwear: [], clothing: [], gear: [], hygiene: [], documents: [], misc: [] }
    },
    {
      id: "ai-02",
      name: "Agentic AI Integration",
      type: "Emerging Tech",
      shortDescription: "Deploying autonomous AI agents to automate high-frequency decision workflows.",
      durationLabel: "4 Months",
      difficulty: "Advanced",
      price: 25000,
      priceLabel: "Project Based",
      currency: "USD",
      emiAvailable: false,
      startLocation: "Cloud Infrastructure",
      endLocation: "Production",
      maxAltitude: "Advanced",
      totalDistance: "Intelligence",
      bestTime: "Anytime",
      ageGroup: "All Professional",
      startTime: "Flexible",
      endTime: "",
      bookingUrl: "#",
      tags: ["AI", "Automation", "Agents"],
      confidence: {},
      itinerary: [
        { day: 1, title: "Capability Mapping", detail: "Identifying high-impact LLM use cases." }
      ],
      inclusions: ["Custom Agent Framework", "Security Audit"],
      exclusions: [],
      carryList: { footwear: [], clothing: [], gear: [], hygiene: [], documents: [], misc: [] }
    }
  ],
  universalInclusions: [
    "Dedicated Project Manager",
    "24/7 Technical Support",
    "Quarterly Strategy Audits"
  ],
  universalExclusions: [
    "External hardware costs",
    "Third-party API fees"
  ]
};
