export interface Scheme {
  id: number;
  title: string;
  description: string;
  benefit: string;
  icon: string;
  color: string;
  route: string;
}

export const schemes: Scheme[] = [
  {
    id: 1,
    title: "PM Kisan Samman Nidhi",
    description: "Income support of ₹6,000 per year.",
    benefit: "₹6,000 / Year",
    icon: "💰",
    color: "#E8F5E9",
    route: "/schemes/pm-kisan",
  },
  {
    id: 2,
    title: "PM Fasal Bima Yojana",
    description: "Crop insurance against natural calamities.",
    benefit: "Crop Insurance",
    icon: "🌾",
    color: "#FFF8E1",
    route: "/schemes/fasal-bima",
  },
  {
    id: 3,
    title: "Kisan Credit Card",
    description: "Easy agricultural loans with low interest.",
    benefit: "Low Interest Loan",
    icon: "💳",
    color: "#E3F2FD",
    route: "/schemes/kcc",
  },
  {
    id: 4,
    title: "Soil Health Card",
    description: "Free soil testing and fertilizer guidance.",
    benefit: "Free Soil Test",
    icon: "🌱",
    color: "#F1F8E9",
    route: "/schemes/soil-card",
  },
];