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
    title: "Ask AI Assistant",
    subtitle: "Get instant farming advice",
    icon: "🤖",
    route: "/assistant",
  },
  {
    id: 2,
    title: "Talk to Expert",
    subtitle: "Connect with agriculture experts",
    icon: "👨‍🌾",
    route: "/expert",
  },
  {
    id: 3,
    title: "Call Support",
    subtitle: "We're available 24×7",
    icon: "📞",
    route: "/contact",
  },
  {
    id: 4,
    title: "Join Community",
    subtitle: "Connect with farmers",
    icon: "🌾",
    route: "/community",
  },
];