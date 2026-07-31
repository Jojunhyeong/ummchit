import type { FoodId } from "@/entities/food/model/types";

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
