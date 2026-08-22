export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
  route: string;
}

export const features: Feature[] = [
  {
    id: 1,
    title: "Weather Forecast",
    description: "Live weather updates with rainfall prediction.",
    icon: "🌤️",
    route: "/weather",
  },
  {
    id: 2,
    title: "Mandi Prices",
    description: "Check today's mandi rates across India.",
    icon: "🌾",
    route: "/mandi",
  },
  {
    id: 3,
    title: "Soil Health",
    description: "Know your soil nutrients and recommendations.",
    icon: "🌱",
    route: "/soil",
  },
  {
    id: 4,
    title: "AI Crop Doctor",
    description: "Identify crop diseases using AI.",
    icon: "🤖",
    route: "/assistant",
  },
  {
    id: 5,
    title: "Govt Schemes",
    description: "Latest schemes and subsidies for farmers.",
    icon: "📜",
    route: "/schemes",
  },
  {
    id: 6,
    title: "Marketplace",
    description: "Buy & sell agricultural products.",
    icon: "🛒",
    route: "/marketplace",
  },
];