export interface Update {
  id: number;
  type: "news" | "blog" | "video";
  title: string;
  description: string;
  image: string;
  date: string;
}

export const updates: Update[] = [
  {
    id: 1,
    type: "news",
    title: "Heavy rainfall expected across central India",
    description:
      "Farmers are advised to postpone fertilizer application for the next 48 hours.",
    image: "/images/news/weather.jpg",
    date: "Today",
  },
  {
    id: 2,
    type: "blog",
    title: "5 Smart Irrigation Tips for Better Yield",
    description:
      "Learn water-saving irrigation methods to increase crop productivity.",
    image: "/images/blogs/irrigation.jpg",
    date: "2 Days Ago",
  },
  {
    id: 3,
    type: "video",
    title: "How to Identify Crop Diseases",
    description:
      "Watch our expert explain common crop diseases and preventive measures.",
    image: "/images/videos/crop-disease.jpg",
    date: "5 Min Video",
  },
  {
    id: 4,
    type: "news",
    title: "Soybean prices increase by 4%",
    description:
      "Mandi prices witnessed a positive trend across Madhya Pradesh.",
    image: "/images/news/soybean.jpg",
    date: "Yesterday",
  },
];