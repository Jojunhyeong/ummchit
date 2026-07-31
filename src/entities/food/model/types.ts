export type FoodId = string;

export type FoodCategory = "korean" | "asian" | "western" | "sweet";

export interface FoodOption {
  id: FoodId;
  label: string;
  emoji: string;
  category: FoodCategory;
  image: string;
  aliases: string[];
}
