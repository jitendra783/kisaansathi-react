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
      "मौसम • मंडी भाव • AI सहायक • मिट्टी स्वास्थ्य • सरकारी योजनाएँ",
    image: "/images/home-hero-1.png",
  },
  {
    id: 2,
    title: "मौसम की सटीक जानकारी",
    subtitle: "समय पर सही निर्णय लें",
    description:
      "अपने खेत के लिए लाइव मौसम और बारिश की भविष्यवाणी देखें।",
    image: "/images/home-hero-2.png",
  },
  {
    id: 3,
    title: "ताज़ा मंडी भाव",
    subtitle: "बेहतर कीमत पर बेचें",
    description:
      "पास की मंडियों की कीमतों की तुलना करके अधिक लाभ कमाएं।",
    image: "/images/home-hero-3.png",
  },
  {
    id: 4,
    title: "एआई खेती सलाह",
    subtitle: "विशेषज्ञ सलाह अब मोबाइल पर",
    description:
      "फसल रोग पहचान करें और एआई आधारित सुझाव प्राप्त करें।",
    image: "/images/home-hero-4.png",
  },
];