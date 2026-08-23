export interface MandiPrice {
  id: number;
  crop: string;
  market: string;
  state: string;
  price: number;
  change: "up" | "down" | "same";
  unit: string;
}

export const mandiPrices: MandiPrice[] = [
  {
    id: 1,
    crop: "Wheat",
    market: "Indore",
    state: "MP",
    price: 2845,
    change: "up",
    unit: "₹/Quintal",
  },
  {
    id: 2,
    crop: "Soybean",
    market: "Ujjain",
    state: "MP",
    price: 4720,
    change: "down",
    unit: "₹/Quintal",
  },
  {
    id: 3,
    crop: "Maize",
    market: "Dewas",
    state: "MP",
    price: 2150,
    change: "up",
    unit: "₹/Quintal",
  },
  {
    id: 4,
    crop: "Cotton",
    market: "Nagpur",
    state: "MH",
    price: 7340,
    change: "same",
    unit: "₹/Quintal",
  },
];