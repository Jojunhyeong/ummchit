import type { FoodId } from "./types";

export interface FoodXrayEstimate {
  fat: [number, number];
  sugars: [number, number];
  sodium: [number, number];
}

export const FOOD_XRAY: Partial<Record<FoodId, FoodXrayEstimate>> = {
  chicken: { fat: [35, 60], sugars: [2, 12], sodium: [900, 1800] },
  tteokbokki: { fat: [5, 15], sugars: [15, 30], sodium: [900, 1800] },
  pizza: { fat: [20, 35], sugars: [5, 12], sodium: [900, 1600] },
  ramyeon: { fat: [15, 25], sugars: [3, 8], sodium: [1500, 2200] },
  burger: { fat: [20, 40], sugars: [6, 15], sodium: [800, 1500] },
  dessert: { fat: [15, 30], sugars: [25, 45], sodium: [150, 450] },
  snack: { fat: [15, 35], sugars: [5, 25], sodium: [300, 900] },
  icecream: { fat: [10, 25], sugars: [20, 40], sodium: [80, 250] },
  jokbal: { fat: [25, 45], sugars: [5, 15], sodium: [1000, 2000] },
  bossam: { fat: [25, 45], sugars: [0, 5], sodium: [500, 1200] },
  gopchang: { fat: [35, 60], sugars: [0, 5], sodium: [500, 1300] },
  samgyeopsal: { fat: [45, 75], sugars: [0, 3], sodium: [200, 800] },
  kimbap: { fat: [8, 18], sugars: [4, 10], sodium: [700, 1400] },
  bingsu: { fat: [8, 25], sugars: [45, 90], sodium: [100, 350] },
  sushi: { fat: [8, 20], sugars: [8, 18], sodium: [700, 1500] },
  donkatsu: { fat: [30, 50], sugars: [5, 15], sodium: [800, 1600] },
  jjajangmyeon: { fat: [15, 30], sugars: [10, 25], sodium: [1200, 2400] },
  malatang: { fat: [25, 55], sugars: [3, 12], sodium: [1800, 3500] },
  dumplings: { fat: [12, 25], sugars: [2, 8], sodium: [700, 1400] },
  pasta: { fat: [15, 35], sugars: [5, 15], sodium: [600, 1500] },
  steak: { fat: [25, 45], sugars: [0, 4], sodium: [300, 1000] },
  donut: { fat: [12, 25], sugars: [15, 30], sodium: [150, 400] },
  chocolate: { fat: [15, 25], sugars: [20, 35], sodium: [20, 120] },
  bakery: { fat: [15, 35], sugars: [10, 30], sodium: [300, 800] },
};

export const DEFAULT_XRAY: FoodXrayEstimate = {
  fat: [10, 35],
  sugars: [5, 25],
  sodium: [400, 1500],
};
