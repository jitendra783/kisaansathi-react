export interface CTAAction {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  route: string;
}

export const actions: CTAAction[] = [
  {
    id: 1,
    title: "एआई सहायक से पूछें",
    subtitle: "तुरंत कृषि सलाह पाएं",
    icon: "🤖",
    route: "/assistant",
  },
  {
    id: 2,
    title: "विशेषज्ञ से बात करें",
    subtitle: "कृषि विशेषज्ञों से जुड़ें",
    icon: "👨‍🌾",
    route: "/expert",
  },
  {
    id: 3,
    title: "सहायता कॉल",
    subtitle: "हम 24×7 उपलब्ध हैं",
    icon: "📞",
    route: "/contact",
  },
  {
    id: 4,
    title: "समुदाय में शामिल हों",
    subtitle: "किसानों से जुड़ें",
    icon: "🌾",
    route: "/community",
  },
];