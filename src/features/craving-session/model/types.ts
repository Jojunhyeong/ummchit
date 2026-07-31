export type FoodId = string;

export type FoodCategory = "korean" | "asian" | "western" | "sweet";

export type Outcome = "eat" | "passed" | "unsure";

export interface SessionRecord {
  id: string;
  foodId: FoodId;
  foodLabel: string;
  hungerBefore: number;
  cravingBefore: number;
  hungerAfter?: number;
  cravingAfter?: number;
  context?: string;
  interventionSeconds?: number;
  missionRounds?: number;
  orderAmount?: number;
  avoidedAmount?: number;
  outcome: Outcome;
  createdAt: string;
}

export interface FoodOption {
  id: FoodId;
  label: string;
  emoji: string;
  category: FoodCategory;
  image: string;
  aliases: string[];
}

export interface FakeDeliveryOrder {
  id: string;
  storeId: string;
  storeName: string;
  foodId: FoodId;
  foodLabel: string;
  price: number;
  etaMinutes: number;
  createdAt: string;
  reviewWritten: boolean;
}
