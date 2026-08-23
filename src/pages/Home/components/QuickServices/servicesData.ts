export interface Service {
  id: number;
  title: string;
  description: string;
  button: string;
  icon: string;
  image: string;
  route: string;
  color: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: "ताज़ा मंडी भाव",
    description: "अपने नजदीकी मंडी के ताज़ा भाव जानें",
    button: "अभी देखें",
    icon: "🌾",
    image: "/images/services/mandi.png",
    route: "/mandi",
    color: "#E8F5E9",
  },
  {
    id: 2,
    title: "मौसम की जानकारी",
    description: "अपने क्षेत्र का मौसम पूर्वानुमान देखें",
    button: "अभी देखें",
    icon: "🌦️",
    image: "/images/services/weather.png",
    route: "/weather",
    color: "#FFF8E1",
  },
  {
    id: 3,
    title: "खेती की जानकारी",
    description: "फसल, बीज, उर्वरक एवं रोग नियंत्रण",
    button: "अभी जानें",
    icon: "🌱",
    image: "/images/services/crop.png",
    route: "/crop",
    color: "#F1F8E9",
  },
  {
    id: 4,
    title: "विशेषज्ञ सलाह",
    description: "कृषि विशेषज्ञों से सीधे सलाह प्राप्त करें",
    button: "पूछें",
    icon: "👨‍🌾",
    image: "/images/services/expert.png",
    route: "/expert",
    color: "#FFFDE7",
  },
];