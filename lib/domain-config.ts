import { LucideIcon, Mountain, ShoppingCart, Utensils, Zap, Package, MapPin, Clock, ShieldCheck } from 'lucide-react';

export type BusinessDomain = 'ADVENTURE' | 'RETAIL' | 'FOOD' | 'TECH' | 'SERVICES' | 'GENERAL';

export interface DomainTheme {
  primaryCTA: string;
  patternType: 'mountain' | 'grid' | 'dots' | 'waves' | 'nodes';
  statLabels: string[];
  metaIcons: LucideIcon[];
  metaLabels: string[];
  colors: {
    primary: string;
    accent: string;
    background: string;
  };
}

export const DOMAIN_CONFIG: Record<BusinessDomain, DomainTheme> = {
  ADVENTURE: {
    primaryCTA: "Book Adventure",
    patternType: 'mountain',
    statLabels: ["Active Routes", "Max Alt", "Price Starts", "Guides"],
    metaIcons: [Clock, Mountain, MapPin],
    metaLabels: ["Duration", "Elevation", "Route"],
    colors: {
      primary: "hsl(158, 53%, 13%)",
      accent: "hsl(45, 90%, 45%)",
      background: "hsl(30, 29%, 96%)"
    }
  },
  RETAIL: {
    primaryCTA: "Shop Collection",
    patternType: 'grid',
    statLabels: ["Total Products", "Category", "Starting From", "Trust Score"],
    metaIcons: [Package, Zap, ShoppingCart],
    metaLabels: ["Weight", "Stock", "Category"],
    colors: {
      primary: "hsl(210, 40%, 15%)",
      accent: "hsl(350, 70%, 55%)",
      background: "hsl(210, 20%, 98%)"
    }
  },
  GENERAL: {
    primaryCTA: "Consult Now",
    patternType: 'grid',
    statLabels: ["Deliverables", "Success Rate", "Consultants", "Exp. Output"],
    metaIcons: [Clock, ShieldCheck, Zap],
    metaLabels: ["Timeline", "SLA", "Outcome"],
    colors: {
      primary: "hsl(215, 30%, 12%)",
      accent: "hsl(221, 83%, 53%)",
      background: "hsl(215, 20%, 98%)"
    }
  },
  FOOD: {
    primaryCTA: "Order Now",
    patternType: 'dots',
    statLabels: ["Cuisines", "Chef Specials", "Avg Prep", "Reviews"],
    metaIcons: [Clock, Utensils, MapPin],
    metaLabels: ["Prep Time", "Portion", "Distance"],
    colors: {
      primary: "hsl(10, 50%, 15%)",
      accent: "hsl(35, 90%, 45%)",
      background: "hsl(20, 30%, 98%)"
    }
  },
  TECH: {
    primaryCTA: "Get Started",
    patternType: 'grid',
    statLabels: ["Uptime", "Latency", "Price Tier", "Support"],
    metaIcons: [Zap, ShieldCheck, Clock],
    metaLabels: ["Speed", "Security", "Uptime"],
    colors: {
      primary: "hsl(240, 60%, 10%)",
      accent: "hsl(190, 90%, 50%)",
      background: "hsl(240, 20%, 98%)"
    }
  },
  SERVICES: {
    primaryCTA: "Book Consultant",
    patternType: 'waves',
    statLabels: ["Experts", "Service Areas", "Avg Rating", "Available"],
    metaIcons: [Clock, MapPin, Zap],
    metaLabels: ["Response", "Radius", "Experience"],
    colors: {
      primary: "hsl(260, 40%, 20%)",
      accent: "hsl(280, 70%, 50%)",
      background: "hsl(260, 20%, 99%)"
    }
  }
};
