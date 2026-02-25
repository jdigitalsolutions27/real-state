import { Agent } from "@/lib/types";

export const agents: Agent[] = [
  {
    id: "a-001",
    name: "Sophia Bennett",
    role: "Senior Luxury Advisor",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    phone: "+1 (305) 555-0124",
    email: "sophia@apexrealestate.com",
    whatsapp: "+13055550124",
    experienceYears: 12,
    languages: ["English", "Spanish"],
    specialties: ["Waterfront Homes", "Penthouses", "Relocation"],
    bio: "Sophia leads high-value transactions with a data-driven approach and white-glove client management.",
  },
  {
    id: "a-002",
    name: "Daniel Ross",
    role: "Listing Strategist",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
    phone: "+1 (305) 555-0111",
    email: "daniel@apexrealestate.com",
    whatsapp: "+13055550111",
    experienceYears: 10,
    languages: ["English", "Portuguese"],
    specialties: ["Seller Representation", "Market Pricing", "Negotiation"],
    bio: "Daniel optimizes pricing and launch strategy so sellers attract stronger offers in less time.",
  },
  {
    id: "a-003",
    name: "Maya Chen",
    role: "Rental Portfolio Lead",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    phone: "+1 (305) 555-0108",
    email: "maya@apexrealestate.com",
    whatsapp: "+13055550108",
    experienceYears: 8,
    languages: ["English", "Mandarin"],
    specialties: ["Executive Rentals", "Investor Leasing", "Tenant Screening"],
    bio: "Maya helps renters and investors secure premium rental outcomes with efficient execution.",
  },
  {
    id: "a-004",
    name: "Ethan Morales",
    role: "Neighborhood Specialist",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
    phone: "+1 (305) 555-0156",
    email: "ethan@apexrealestate.com",
    whatsapp: "+13055550156",
    experienceYears: 9,
    languages: ["English", "Spanish"],
    specialties: ["Design District", "Downtown", "Investment Analysis"],
    bio: "Ethan pairs local intelligence with practical investment insights for confident buying decisions.",
  },
  {
    id: "a-005",
    name: "Olivia Hart",
    role: "Client Success Manager",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80",
    phone: "+1 (305) 555-0179",
    email: "olivia@apexrealestate.com",
    whatsapp: "+13055550179",
    experienceYears: 7,
    languages: ["English", "French"],
    specialties: ["First-Time Buyers", "Process Advisory", "Financing Guidance"],
    bio: "Olivia keeps each transaction on track with clear communication and detail-oriented coordination.",
  },
];

export function getAgentById(id: string) {
  return agents.find((agent) => agent.id === id);
}

