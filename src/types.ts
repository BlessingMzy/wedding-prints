export interface Product {
  id: string;
  name: string;
  category: "templates" | "samples" | "packages";
  price: number;
  description: string;
  features: string[];
  image: string;
  hasCustomizer: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  couple: string;
  style: "Classical Elegance" | "Modern Minimalist" | "Opulent Glamour" | "Enchanted Forest" | "Contemporary Gold";
  type: "Paper Good" | "Acrylics" | "Dancefloor" | "Wallpaper Backdrop" | "Full Ensemble";
  colorPalette: string[]; // hex/css representation
  colorNames: string[]; // human readable names
  venue: string;
  description: string;
  productsUsed: string[];
  heroImage: string;
  detailImages: string[];
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "Design Tips" | "Display Ideas" | "Inspiration" | "Guides";
  readTime: string;
  publishedDate: string;
  image: string;
  shopLookProducts?: string[]; // IDs of products/items used in this look
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface PackagePreset {
  id: string;
  name: string;
  subtitle: string;
  startingPrice: number;
  highlight: boolean;
  includes: string[];
  description: string;
}

export interface ConsultationSlot {
  id: string;
  time: string;
  available: boolean;
}
