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
    title: "मौसम पूर्वानुमान",
    description: "ताज़ा मौसम अपडेट और बारिश की भविष्यवाणी।",
    icon: "🌤️",
    route: "/weather",
  },
  {
    id: 2,
    title: "मंडी भाव",
    description: "आज के मंडी रेट पूरे भारत में देखें।",
    icon: "🌾",
    route: "/mandi",
  },
  {
    id: 3,
    title: "मिट्टी स्वास्थ्य",
    description: "अपनी मिट्टी की पोषक तत्वों की जानकारी और सुझाव देखें।",
    icon: "🌱",
    route: "/soil",
  },
  {
    id: 4,
    title: "एआई फसल डॉक्टर",
    description: "एआई से फसल रोगों की पहचान करें।",
    icon: "🤖",
    route: "/assistant",
  },
  {
    id: 5,
    title: "सरकारी योजनाएं",
    description: "किसानों के लिए नवीनतम योजनाएं और सब्सिडी।",
    icon: "📜",
    route: "/schemes",
  },
  {
    id: 6,
    title: "मार्केटप्लेस",
    description: "कृषि उत्पाद खरीदें और बेचें।",
    icon: "🛒",
    route: "/marketplace",
  },
];