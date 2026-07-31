import type { FoodId } from "./types";

export interface FoodNutrition {
  serving: string;
  calories: [number, number];
  carbs: [number, number];
}

export const FOOD_NUTRITION: Partial<Record<FoodId, FoodNutrition>> = {
  chicken: { serving: "치킨 1인분", calories: [600, 900], carbs: [25, 55] },
  tteokbokki: {
    serving: "떡볶이 1인분",
    calories: [400, 650],
    carbs: [75, 120],
  },
  pizza: { serving: "피자 2조각", calories: [500, 700], carbs: [55, 85] },
  ramyeon: { serving: "라면 1봉", calories: [450, 550], carbs: [70, 85] },
  burger: { serving: "햄버거 1개", calories: [450, 750], carbs: [35, 60] },
  dessert: {
    serving: "케이크 1조각",
    calories: [300, 500],
    carbs: [35, 65],
  },
  snack: { serving: "과자 1봉", calories: [300, 600], carbs: [40, 80] },
  icecream: {
    serving: "아이스크림 1회",
    calories: [200, 400],
    carbs: [25, 50],
  },
  jokbal: { serving: "족발 1인분", calories: [500, 800], carbs: [5, 20] },
  bossam: { serving: "보쌈 1인분", calories: [450, 700], carbs: [5, 20] },
  gopchang: { serving: "곱창 1인분", calories: [600, 900], carbs: [10, 30] },
  samgyeopsal: {
    serving: "삼겹살 약 200g",
    calories: [650, 900],
    carbs: [0, 10],
  },
  kimbap: { serving: "김밥 1줄", calories: [400, 550], carbs: [65, 85] },
  bingsu: { serving: "빙수 1그릇", calories: [500, 900], carbs: [90, 160] },
  sushi: { serving: "초밥 약 10개", calories: [450, 700], carbs: [65, 100] },
  donkatsu: {
    serving: "돈까스 1인분",
    calories: [700, 1000],
    carbs: [70, 110],
  },
  jjajangmyeon: {
    serving: "짜장면 1그릇",
    calories: [650, 900],
    carbs: [100, 140],
  },
  malatang: {
    serving: "마라탕 1그릇",
    calories: [600, 1000],
    carbs: [50, 100],
  },
  dumplings: {
    serving: "만두 약 8개",
    calories: [400, 650],
    carbs: [50, 80],
  },
  pasta: { serving: "파스타 1접시", calories: [550, 800], carbs: [75, 110] },
  steak: {
    serving: "스테이크 약 200g",
    calories: [450, 700],
    carbs: [0, 15],
  },
  donut: { serving: "도넛 1개", calories: [250, 400], carbs: [30, 50] },
  chocolate: {
    serving: "초콜릿 약 50g",
    calories: [250, 300],
    carbs: [20, 30],
  },
  bakery: { serving: "빵 약 2개", calories: [400, 700], carbs: [50, 90] },
};

const ACTIVITY_KCAL_PER_HOUR_AT_70KG = {
  walk: 280,
  jog: 590,
} as const;

function roundToFive(value: number) {
  return Math.max(5, Math.round(value / 5) * 5);
}

export function estimateActivityMinutes(
  calories: [number, number],
  weightKg: number,
  activity: keyof typeof ACTIVITY_KCAL_PER_HOUR_AT_70KG,
): [number, number] {
  const hourlyBurn =
    ACTIVITY_KCAL_PER_HOUR_AT_70KG[activity] * (weightKg / 70);

  return [
    roundToFive((calories[0] / hourlyBurn) * 60),
    roundToFive((calories[1] / hourlyBurn) * 60),
  ];
}
