export interface Testimonial {
  id: number;
  name: string;
  village: string;
  state: string;
  crop: string;
  image: string;
  rating: number;
  review: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ramesh Patel",
    village: "Indore",
    state: "Madhya Pradesh",
    crop: "Soybean Farmer",
    image: "/images/testimonials/farmer1.jpg",
    rating: 5,
    review:
      "KisaanSathi helped me track mandi prices and weather. I sold my crop at a better price and increased my income.",
  },
  {
    id: 2,
    name: "Suresh Yadav",
    village: "Nagpur",
    state: "Maharashtra",
    crop: "Cotton Farmer",
    image: "/images/testimonials/farmer2.jpg",
    rating: 5,
    review:
      "The AI Crop Doctor identified a pest problem early and saved my crop from heavy losses.",
  },
  {
    id: 3,
    name: "Mahesh Verma",
    village: "Jaipur",
    state: "Rajasthan",
    crop: "Wheat Farmer",
    image: "/images/testimonials/farmer3.jpg",
    rating: 4,
    review:
      "Government Schemes and Weather Forecast features are very useful. Everything I need is available in one app.",
  },
];