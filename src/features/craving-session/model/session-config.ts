import { FOOD_NUTRITION } from "@/entities/food/model/nutrition";
import type { FoodId } from "@/entities/food/model/types";
import type { Outcome, SessionRecord } from "@/entities/session/model/types";

export const FOOD_CARD_COLORS = [
  "bg-[#2b2623]",
  "bg-[#302824]",
  "bg-[#272a27]",
  "bg-[#29272d]",
  "bg-[#302a25]",
  "bg-[#2e272a]",
  "bg-[#252a2d]",
  "bg-[#2c292f]",
];

export const INTERRUPTION_MISSIONS = [
  {
    id: "pushups",
    emoji: "💪",
    title: "팔굽혀펴기 10개",
    body: "천천히 할 수 있는 만큼만 해보세요. 손목이나 어깨가 불편하면 바로 건너뛰어도 돼요.",
    completionLabel: "움직였어요",
    color: "border-[#d9d2ef] bg-[#eee9ff] shadow-[0_7px_0_#ddd5f4]",
  },
  {
    id: "water",
    emoji: "💧",
    title: "물 한 컵 마시기",
    body: "차갑거나 미지근한 물을 몇 모금 천천히 마셔보세요.",
    completionLabel: "물 마셨어요",
    color: "border-[#cbded2] bg-[var(--mint)] shadow-[0_7px_0_#d1e6d9]",
  },
  {
    id: "brush",
    emoji: "🪥",
    title: "양치 먼저 하기",
    body: "입안을 상쾌하게 바꾸고, 끝난 뒤 먹고 싶은 마음을 다시 살펴보세요.",
    completionLabel: "양치했어요",
    color: "border-[#cddde8] bg-[#e7f2f8] shadow-[0_7px_0_#d3e5ee]",
  },
  {
    id: "walk",
    emoji: "🚶‍♀️",
    title: "3분만 걸어보기",
    body: "집 안이나 가까운 곳을 가볍게 걸으며 음식 생각에서 잠깐 시선을 옮겨보세요.",
    completionLabel: "걸었어요",
    color: "border-[#d6dfc9] bg-[#eef4e5] shadow-[0_7px_0_#dce8cf]",
  },
  {
    id: "stairs",
    emoji: "🪜",
    title: "계단 한 번 오르기",
    body: "안전한 계단이 있을 때만 한 층 정도 다녀오세요. 불편하면 건너뛰어도 돼요.",
    completionLabel: "다녀왔어요",
    color: "border-[#ead9bf] bg-[#fff0d9] shadow-[0_7px_0_#efdfc7]",
  },
  {
    id: "stretch",
    emoji: "🙆‍♀️",
    title: "온몸 스트레칭",
    body: "어깨를 돌리고 팔과 옆구리를 천천히 늘리며 세 번 깊게 호흡해보세요.",
    completionLabel: "스트레칭했어요",
    color: "border-[#ead2db] bg-[#fae9ef] shadow-[0_7px_0_#efd7e0]",
  },
] as const;

export interface DistortionPreset {
  name: string;
  description: string;
  filter: string;
  scale: number;
  background: string;
  x: string;
  y: string;
  rotate: number;
  mirror: boolean;
  tint: string;
  tintOpacity: number;
}

export const BLUE_DISTORTION: DistortionPreset = {
  name: "쨍한 파랑",
  description: "비비드 블루 모노톤",
  filter: "grayscale(1) contrast(1.12) brightness(.96)",
  scale: 1.2,
  background: "#1261ff",
  x: "0%",
  y: "0%",
  rotate: 0,
  mirror: false,
  tint: "#0057ff",
  tintOpacity: 0.96,
};

export type Tab = "today" | "fake" | "history" | "settings";
export type SessionStep =
  | "food"
  | "pause"
  | "deconstruct"
  | "xray"
  | "money"
  | "energy"
  | "challenge"
  | "action"
  | "amount"
  | "result";
export type InterventionStep = Exclude<SessionStep, "food" | "amount" | "result">;

export function shuffledInterventionSteps(
  includeEnergy: boolean,
): InterventionStep[] {
  const steps: InterventionStep[] = includeEnergy
    ? [
        "pause",
        "deconstruct",
        "xray",
        "money",
        "energy",
        "challenge",
        "action",
      ]
    : [
        "pause",
        "deconstruct",
        "xray",
        "money",
        "challenge",
        "action",
      ];

  for (let index = steps.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [steps[index], steps[swapIndex]] = [steps[swapIndex], steps[index]];
  }

  return steps;
}

export interface Draft {
  foodId: FoodId | null;
  foodLabel: string;
  hungerBefore: number;
  cravingBefore: number;
  hungerAfter: number;
  cravingAfter: number;
  context: string;
  hasSymptoms: boolean;
  outcome: Outcome | null;
}

export const EMPTY_DRAFT: Draft = {
  foodId: null,
  foodLabel: "",
  hungerBefore: 0,
  cravingBefore: 0,
  hungerAfter: 0,
  cravingAfter: 0,
  context: "",
  hasSymptoms: false,
  outcome: null,
};

export function formatToday() {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(new Date());
}

export function currentMonthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function isCurrentMonth(date: string) {
  const target = new Date(date);
  const now = new Date();
  return (
    target.getFullYear() === now.getFullYear() &&
    target.getMonth() === now.getMonth()
  );
}

export function formatCountdown(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

export function isToday(date: string) {
  const target = new Date(date);
  const now = new Date();
  return (
    target.getFullYear() === now.getFullYear() &&
    target.getMonth() === now.getMonth() &&
    target.getDate() === now.getDate()
  );
}

export function isThisWeek(date: string) {
  const target = new Date(date);
  const start = new Date();
  const daysFromMonday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - daysFromMonday);
  start.setHours(0, 0, 0, 0);
  return target >= start;
}

export function estimatedEnergy(records: SessionRecord[]) {
  const estimates = records.flatMap((record) => {
    if (record.outcome !== "passed") return [];
    const nutrition = FOOD_NUTRITION[record.foodId];
    if (!nutrition) return [];
    return [Math.round((nutrition.calories[0] + nutrition.calories[1]) / 2)];
  });

  return {
    total: estimates.reduce((sum, value) => sum + value, 0),
    count: estimates.length,
  };
}

export function tapHaptic(enabled: boolean) {
  if (enabled && typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(12);
  }
}
