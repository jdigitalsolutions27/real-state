export type ListingStatus = "buy" | "rent";

export type Amenity =
  | "Pool"
  | "Gym"
  | "Smart Home"
  | "Parking"
  | "Balcony"
  | "Garden"
  | "Security"
  | "Elevator"
  | "Pet Friendly"
  | "Waterfront";

export type Property = {
  id: string;
  slug: string;
  title: string;
  status: ListingStatus;
  type: "Apartment" | "Villa" | "Penthouse" | "Townhouse" | "Loft" | "Studio";
  city: string;
  areaName: string;
  address: string;
  price: number;
  currency: "USD";
  beds: number;
  baths: number;
  areaSqft: number;
  yearBuilt: number;
  featured?: boolean;
  verified?: boolean;
  isNew?: boolean;
  soldOrRented?: boolean;
  coordinates: { lat: number; lng: number };
  amenities: Amenity[];
  gallery: string[];
  description: string;
  nearby: Array<{ label: string; value: string }>;
  agentId: string;
};

export type Agent = {
  id: string;
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
  whatsapp: string;
  experienceYears: number;
  languages: string[];
  specialties: string[];
  bio: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
};

export type Neighborhood = {
  id: string;
  name: string;
  description: string;
  avgPrice: string;
  walkScore: number;
  image: string;
  highlights: string[];
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: "Buying Guide" | "Renting Tips" | "Documents" | "Market Insights";
  readTime: string;
  publishedAt: string;
  author: string;
  content: string[];
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
};

