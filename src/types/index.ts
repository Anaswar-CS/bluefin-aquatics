export type ProductSize = "S" | "M" | "L";

export interface CareInfo {
  difficulty: "Beginner" | "Intermediate" | "Expert";
  minTankSize: string;
  waterTemp: string;
  phRange: string;
  diet: string;
  temperament: string;
  compatibility: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  scientificName: string;
  categorySlug: string;
  categoryName: string;
  price: number;
  oldPrice: number | null;
  isDealOfTheDay: boolean;
  isFeatured: boolean;
  featuredLabel: string | null;
  isNewArrival: boolean;
  sizeOptions: ProductSize[];
  defaultSize: ProductSize;
  sizeLabel: string;
  inStock: boolean;
  stockCount: number;
  images: string[];
  shortDescription: string;
  description: string;
  care: CareInfo;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  badge: string;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  fishPurchased: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface CareGuideSection {
  heading: string;
  body: string;
}

export interface CareGuide {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  difficulty: string;
  summary: string;
  image: string;
  sections: CareGuideSection[];
}

export interface SiteConfig {
  storeName: string;
  tagline: string;
  location: string;
  currencySymbol: string;
  freeDeliveryThreshold: number;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
  openingHours: { days: string; hours: string }[];
  dailyBanner: {
    enabled: boolean;
    badge: string;
    text: string;
    linkText: string;
    linkHref: string;
  };
  social: {
    instagram: string;
    facebook: string;
  };
  mapEmbedUrl: string;
}

export interface CartItem {
  key: string; // `${productId}-${size}`
  productId: string;
  slug: string;
  name: string;
  categoryName: string;
  price: number;
  image: string;
  size: ProductSize;
  quantity: number;
}
