export interface Advisory {
  id: number;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  icon: string;
}

export const advisoryData: Advisory[] = [
  {
    id: 1,
    title: "Irrigation",
    description:
      "No irrigation is required today. Rain is expected in the evening.",
    priority: "High",
    icon: "💧",
  },
  {
    id: 2,
    title: "Crop Spraying",
    description:
      "Avoid pesticide spraying due to high wind speed during the afternoon.",
    priority: "High",
    icon: "🌿",
  },
  {
    id: 3,
    title: "Fertilizer",
    description:
      "Apply fertilizer tomorrow morning when the weather is dry.",
    priority: "Medium",
    icon: "🌾",
  },
  {
    id: 4,
    title: "Harvest",
    description:
      "Harvest mature crops before tomorrow's rainfall.",
    priority: "High",
    icon: "🚜",
  },
];