import type { FoodId } from "@/entities/food/model/types";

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
