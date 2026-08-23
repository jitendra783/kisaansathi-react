export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "हर कदम किसान के साथ",
    subtitle: "खेती होगी आसान और लाभदायक",
    description:
      "Weather • Mandi Prices • AI Assistant • Soil Health • Government Schemes",
    image: "/images/home-hero-1.png",
  },
  {
    id: 2,
    title: "मौसम की सटीक जानकारी",
    subtitle: "समय पर सही निर्णय लें",
    description:
      "Get live weather forecast and rainfall prediction for your farm.",
    image: "/images/home-hero-2.png",
  },
  {
    id: 3,
    title: "ताज़ा मंडी भाव",
    subtitle: "बेहतर कीमत पर बेचें",
    description:
      "Compare nearby mandi prices and maximize your profits.",
    image: "/images/home-hero-3.png",
  },
  {
    id: 4,
    title: "AI खेती सलाह",
    subtitle: "विशेषज्ञ सलाह अब मोबाइल पर",
    description:
      "Detect crop diseases and receive AI-powered recommendations.",
    image: "/images/home-hero-4.png",
  },
];