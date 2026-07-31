"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Heart } from "lucide-react";
import { useState } from "react";

import { Button } from "@/shared/ui/button";
import { FOODS } from "@/entities/food/model/catalog";
import { DEFAULT_EXAMPLE_PRICE, FOOD_EXAMPLE_PRICES } from "@/entities/food/model/prices";
import { estimateActivityMinutes, type FoodNutrition } from "@/entities/food/model/nutrition";
import type { FoodId } from "@/entities/food/model/types";
import type { Outcome } from "@/entities/session/model/types";
import { formatCountdown, INTERRUPTION_MISSIONS } from "../model/session-config";
import { cn } from "@/shared/lib/cn";

export function MoneyBurnStep({
  foodId,
  foodLabel,
  reduceMotion,
  onOkay,
  onContinue,
}: {
  foodId: FoodId | null;
  foodLabel: string;
  reduceMotion: boolean;
  onOkay: () => void;
  onContinue: () => void;
}) {
  const [frequency, setFrequency] = useState<"weekly" | "thrice" | "daily">(
    "daily",
  );
  const price =
    (foodId ? FOOD_EXAMPLE_PRICES[foodId] : undefined) ??
    DEFAULT_EXAMPLE_PRICE;
  const foodEmoji = FOODS.find((food) => food.id === foodId)?.emoji ?? "🍽️";
  const frequencies = [
    { id: "weekly" as const, label: "주 1회", count: 4 },
    { id: "thrice" as const, label: "주 3회", count: 12 },
    { id: "daily" as const, label: "매일", count: 30 },
  ];
  const selectedFrequency = frequencies.find((item) => item.id === frequency)!;
  const monthlyTotal = price * selectedFrequency.count;
  const monthlyLabel =
    monthlyTotal >= 10000 && monthlyTotal % 10000 === 0
      ? `${monthlyTotal / 10000}만 원`
      : `${monthlyTotal.toLocaleString("ko-KR")}원`;

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[radial-gradient(circle_at_20%_0%,#713827_0%,transparent_30%),linear-gradient(165deg,#2c1712_0%,#100b09_78%)] px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-white">
      {!reduceMotion && (
        <motion.div
          aria-hidden
          animate={{ y: [20, -40], opacity: [0, 0.5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeOut" }}
          className="absolute right-10 top-64 text-5xl blur-[1px]"
        >
          🔥
        </motion.div>
      )}

      <p className="text-xs font-bold tracking-[0.18em] text-[#efad86]">
        MONEY BURN · SCENARIO
      </p>
      <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
        한 번의 주문을
        <br />
        한 달로 늘려보면
      </h1>

      <div className="relative mt-8 overflow-hidden rounded-[34px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_rgba(0,0,0,.28)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white/8 text-3xl">
              {foodEmoji}
            </span>
            <div>
              <p className="text-sm font-extrabold">{foodLabel}</p>
              <p className="mt-1 text-xs text-white/35">앱 내 예시 주문가</p>
            </div>
          </div>
          <p className="text-2xl font-extrabold tabular-nums">
            {price.toLocaleString("ko-KR")}원
          </p>
        </div>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xl text-[#efad86]" aria-hidden>
            ↓
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <p className="text-center text-xs font-bold tracking-[0.14em] text-white/35">
          30일 반복 시나리오
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={frequency}
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            className="mt-3 text-center text-[48px] leading-none font-black tracking-[-0.065em] text-[#ffb184] tabular-nums"
          >
            {monthlyLabel}
          </motion.p>
        </AnimatePresence>
        <p className="mt-3 text-center text-sm text-white/45">
          {price.toLocaleString("ko-KR")}원 × {selectedFrequency.count}회
        </p>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {frequencies.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFrequency(item.id)}
            aria-pressed={frequency === item.id}
            className={cn(
              "min-h-12 rounded-full border text-sm font-bold transition",
              frequency === item.id
                ? "border-[#ffb184] bg-[#ffb184] text-[#33180f]"
                : "border-white/10 bg-white/5 text-white/55",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="mt-5 text-center text-xs leading-5 text-white/40">
        실제 지출이나 절약액이 아니며, 같은 주문을 반복한다고 가정한 비교
        장면이에요. 매장·옵션·배달비에 따라 달라져요.
      </p>

      <div className="mt-7">
        <button
          type="button"
          onClick={onContinue}
          className="min-h-14 w-full rounded-full bg-[#ffb184] px-5 text-sm font-extrabold text-[#33180f]"
        >
          확인했어요 · 다음 장면
        </button>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOkay}
            className="min-h-12 rounded-full bg-white/90 px-3 text-sm font-extrabold text-[#33180f]"
          >
            이제 괜찮아요
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="min-h-12 rounded-full border border-white/10 bg-white/5 px-3 text-sm font-bold text-white/65"
          >
            건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
}

export function EnergyCheckStep({
  foodLabel,
  nutrition,
  reduceMotion,
  onContinue,
}: {
  foodLabel: string;
  nutrition: FoodNutrition;
  reduceMotion: boolean;
  onContinue: () => void;
}) {
  const midpoint = Math.round(
    (nutrition.calories[0] + nutrition.calories[1]) / 2,
  );
  const femaleWalk = estimateActivityMinutes(
    nutrition.calories,
    60,
    "walk",
  );
  const calorieChoices = [
    midpoint + 200,
    midpoint,
    Math.max(100, midpoint - 200),
  ];
  const walkChoices: [number, number][] = [
    [Math.max(5, femaleWalk[0] - 35), Math.max(10, femaleWalk[1] - 35)],
    [femaleWalk[0] + 35, femaleWalk[1] + 35],
    femaleWalk,
  ];
  const [calorieAnswer, setCalorieAnswer] = useState<number | null>(null);
  const [walkAnswer, setWalkAnswer] = useState<number | null>(null);
  const calorieCorrect = calorieAnswer === midpoint;
  const walkCorrect =
    walkAnswer !== null && walkChoices[walkAnswer] === femaleWalk;
  const allCorrect = calorieCorrect && walkCorrect;

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[radial-gradient(circle_at_90%_10%,#6599e8_0%,transparent_32%),linear-gradient(155deg,#102c58_0%,#214d85_48%,#dceaff_140%)] px-5 pb-[max(28px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-white">
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 24, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 top-44 size-72 rounded-full border-[46px] border-white/5"
      />
      <p className="text-xs font-bold tracking-[0.18em] text-[#bcd5fa]">
        ENERGY TRANSLATION
      </p>
      <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
        잠깐 미룬 선택을
        <br />
        숫자로 살펴볼게요
      </h1>
      <p className="mt-3 text-[15px] leading-6 text-white/65">
        아래 수치는 음식의 에너지 크기를 이해하기 위한 참고예요.
      </p>

      <MissionEnergyCard foodLabel={foodLabel} nutrition={nutrition} />

      <section className="relative mt-5 rounded-[28px] border border-white/25 bg-white/95 p-5 text-[#26354b] shadow-[0_24px_70px_rgba(2,18,46,.25)] backdrop-blur-xl">
        <p className="text-xs font-extrabold text-[var(--primary)]">
          읽었는지 짧게 확인해요
        </p>
        <h2 className="mt-1.5 text-lg font-extrabold">
          방금 본 숫자를 기억하나요?
        </h2>

        <QuizQuestion
          number={1}
          question={`${foodLabel}은 약 몇 kcal일까요?`}
          choices={calorieChoices.map(
            (calories) => `${calories.toLocaleString("ko-KR")} kcal`,
          )}
          selectedIndex={
            calorieAnswer === null
              ? null
              : calorieChoices.indexOf(calorieAnswer)
          }
          correctIndex={calorieChoices.indexOf(midpoint)}
          onSelect={(index) => setCalorieAnswer(calorieChoices[index])}
        />

        <QuizQuestion
          number={2}
          question="성인 여성(60kg)이 빠르게 걷는다면 몇 분 정도일까요?"
          choices={walkChoices.map(
            ([from, to]) => `${from}~${to}분`,
          )}
          selectedIndex={walkAnswer}
          correctIndex={walkChoices.indexOf(femaleWalk)}
          onSelect={setWalkAnswer}
        />

        <Button
          className="mt-6"
          disabled={!allCorrect}
          onClick={onContinue}
        >
          {allCorrect ? "확인했어요, 다음으로" : "두 문제를 맞히면 다음으로"}
          <ArrowRight size={18} />
        </Button>
      </section>
    </div>
  );
}

function QuizQuestion({
  number,
  question,
  choices,
  selectedIndex,
  correctIndex,
  onSelect,
}: {
  number: number;
  question: string;
  choices: string[];
  selectedIndex: number | null;
  correctIndex: number;
  onSelect: (index: number) => void;
}) {
  const isCorrect = selectedIndex === correctIndex;

  return (
    <fieldset className="mt-5">
      <legend className="text-sm leading-6 font-bold">
        <span className="mr-2 text-[var(--primary)]">Q{number}.</span>
        {question}
      </legend>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {choices.map((choice, index) => {
          const selected = selectedIndex === index;

          return (
            <button
              key={choice}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(index)}
              className={cn(
                "min-h-12 rounded-2xl border px-2 py-2.5 text-xs font-bold transition",
                selected && index === correctIndex
                  ? "border-[#82b194] bg-[#eef8f1] text-[#3f7051]"
                  : selected
                    ? "border-[#e49b91] bg-[#fff1ef] text-[#a94d43]"
                    : "border-[var(--border)] bg-[#faf7f3] text-[var(--muted)]",
              )}
            >
              {choice}
            </button>
          );
        })}
      </div>
      {selectedIndex !== null && (
        <p
          role="status"
          className={cn(
            "mt-2 text-xs font-semibold",
            isCorrect ? "text-[#4f7d5f]" : "text-[#b2564c]",
          )}
        >
          {isCorrect
            ? "맞아요!"
            : "안내 카드의 숫자를 한 번 더 확인해보세요."}
        </p>
      )}
    </fieldset>
  );
}

function MissionEnergyCard({
  foodLabel,
  nutrition,
}: {
  foodLabel: string;
  nutrition: FoodNutrition;
}) {
  const midpoint = Math.round(
    (nutrition.calories[0] + nutrition.calories[1]) / 2,
  );
  const references = [
    { label: "성인 여성 예시", weight: 60 },
    { label: "성인 남성 예시", weight: 70 },
  ];

  return (
    <section className="paper-noise mt-4 rounded-[26px_26px_10px_26px] border border-[#cbd9ed] bg-[#edf4ff] p-4 text-[#26354b] shadow-[0_4px_0_#d7e2f1]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold text-[#4b70a0]">
            이 주문을 잠깐 미루면
          </p>
          <p className="mt-1 text-sm font-extrabold text-[#26354b]">
            {foodLabel} 약 {midpoint.toLocaleString("ko-KR")} kcal
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#4b70a0]">
          1인분 추정
        </span>
      </div>

      <div className="mt-3 space-y-1.5">
        {references.map((reference) => {
          const walk = estimateActivityMinutes(
            nutrition.calories,
            reference.weight,
            "walk",
          );
          const jog = estimateActivityMinutes(
            nutrition.calories,
            reference.weight,
            "jog",
          );

          return (
            <div
              key={reference.label}
              className="rounded-xl bg-white/85 px-3 py-2.5 text-xs"
            >
              <p className="font-bold text-[#26354b]">
                {reference.label} · {reference.weight}kg
              </p>
              <p className="mt-1 leading-5 text-[var(--muted)]">
                빠르게 걷기 {walk[0]}~{walk[1]}분 · 조깅 {jog[0]}~
                {jog[1]}분 정도의 에너지
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-2.5 text-[10px] leading-4 text-[#788493]">
        음식과 운동을 반드시 교환해야 한다는 뜻이 아닌 에너지 크기
        참고치예요. 조리법과 활동 강도에 따라 달라질 수 있어요.
      </p>
    </section>
  );
}

export function ChallengeStep({
  secondsLeft,
  reduceMotion,
  onOkay,
  onSkip,
}: {
  secondsLeft: number;
  reduceMotion: boolean;
  onOkay: () => void;
  onSkip: () => void;
}) {
  const progress = (300 - secondsLeft) / 300;

  return (
    <div className="immersive-scene relative flex flex-col overflow-hidden bg-[linear-gradient(160deg,#d9f0ec_0%,#a9d8d2_48%,#5d9794_130%)] px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-[#173e40]">
      <motion.span
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [0.8, 1.15, 0.8], opacity: [0.2, 0.45, 0.2] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 top-20 size-80 rounded-full bg-white/40 blur-2xl"
      />
      <div className="relative flex flex-1 flex-col">
        <p className="text-xs font-bold tracking-[0.18em] text-[#477b79]">
          RANDOM SCENE · FIVE MINUTES
        </p>
        <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
          지금 결정하지 않고
          <br />
          5분만 두어볼게요
        </h1>
        <p className="mt-3 text-[15px] leading-6 text-[#47706f]">
          참는 시험이 아니라, 충동과 행동 사이에 시간을 만드는 중이에요.
        </p>

        <div className="relative flex flex-1 items-center justify-center py-8">
          <div className="relative flex size-64 items-center justify-center rounded-full border border-white/50 bg-white/30 shadow-[0_30px_90px_rgba(28,91,88,.18)] backdrop-blur-xl">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 192 192">
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="rgba(255,255,255,.45)"
                strokeWidth="4"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="#245e5c"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - progress}
              />
            </svg>
            <div className="relative">
              <p className="text-6xl font-extrabold tracking-[-0.06em] tabular-nums text-[#173e40]">
                {formatCountdown(secondsLeft)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" onClick={onOkay} className="min-h-13 rounded-full bg-[#173e40] px-4 text-sm font-extrabold text-white">
          이제 괜찮아요
        </button>
        <button type="button" onClick={onSkip} className="min-h-13 rounded-full border border-[#477b79]/30 bg-white/35 px-4 text-sm font-bold backdrop-blur-xl">
          건너뛰기
        </button>
      </div>
    </div>
  );
}

export function ActionStep({
  mission,
  reduceMotion,
  onContinue,
  onOkay,
}: {
  mission: (typeof INTERRUPTION_MISSIONS)[number];
  reduceMotion: boolean;
  onContinue: () => void;
  onOkay: () => void;
}) {
  return (
    <div
      className={cn(
        "immersive-scene relative flex flex-col overflow-hidden px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-[#332c2a]",
        mission.color,
      )}
    >
      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { rotate: [0, 16, 0], scale: [1, 1.12, 1] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-20 top-32 size-64 rounded-[40%_60%_45%_55%] bg-white/35 blur-xl"
      />
      <div className="relative flex flex-1 flex-col">
        <p className="text-xs font-bold tracking-[0.18em] text-black/45">
          RANDOM SCENE · INTERRUPT
        </p>
        <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
          지금의 나한테
          <br />
          작은 친절 하나
        </h1>

        <div className="flex flex-1 flex-col justify-center py-8">
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -12, 0], rotate: [-5, 4, -5] }
            }
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex size-32 items-center justify-center rounded-[42%_58%_46%_54%] bg-white/80 text-6xl shadow-[0_24px_70px_rgba(60,55,45,.12)]"
          >
            {mission.emoji}
          </motion.div>
          <h2 className="mt-8 text-[32px] font-extrabold tracking-[-0.045em]">
            {mission.title}
          </h2>
          <p className="mt-3 max-w-sm text-[16px] leading-7 text-black/55">
            {mission.body}
          </p>
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={onContinue}
          className="min-h-14 w-full rounded-full bg-[#332c2a] px-5 text-sm font-extrabold text-white shadow-[0_8px_30px_rgba(51,44,42,.16)]"
        >
          {mission.completionLabel} · 다음으로
        </button>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOkay}
            className="min-h-12 rounded-full bg-white/75 px-3 text-sm font-bold"
          >
            이제 괜찮아요
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="min-h-12 rounded-full border border-black/10 bg-white/25 px-3 text-sm font-bold"
          >
            건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
}


export function OrderAmountStep({
  foodId,
  foodLabel,
  onSubmit,
}: {
  foodId: FoodId | null;
  foodLabel: string;
  onSubmit: (amount: number) => void;
}) {
  const examplePrice =
    (foodId ? FOOD_EXAMPLE_PRICES[foodId] : undefined) ??
    DEFAULT_EXAMPLE_PRICE;
  const [amount, setAmount] = useState(String(examplePrice));
  const numericAmount = Number(amount);

  return (
    <div className="flex min-h-[calc(100dvh-100px)] flex-col px-5 pb-8">
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">
          ORDER AMOUNT
        </p>
        <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.055em]">
          {foodLabel},
          <br />
          얼마에 주문할까요?
        </h1>
        <p className="mt-3 text-[15px] leading-6 text-[var(--muted)]">
          실제 결제할 금액을 입력하면 이번 달 주문 금액에 추가돼요.
        </p>

        <div className="mt-8 rounded-[30px] border border-white/10 bg-white/5 p-5">
          <label className="flex min-h-20 items-center rounded-2xl border border-white/10 bg-black/20 px-5 focus-within:border-[#f0b28e]">
            <input
              autoFocus
              inputMode="numeric"
              value={amount}
              onChange={(event) =>
                setAmount(event.target.value.replace(/\D/g, "").slice(0, 8))
              }
              aria-label="실제 주문 금액"
              className="min-w-0 flex-1 bg-transparent text-[36px] font-black tracking-[-0.05em] text-[#f0b28e] outline-none"
            />
            <span className="ml-2 text-lg font-bold text-white/40">원</span>
          </label>
          <p className="mt-3 text-center text-xs text-white/35">
            앱 예시 금액은 {examplePrice.toLocaleString("ko-KR")}원이에요.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[examplePrice, examplePrice + 5000, examplePrice + 10000].map(
              (price) => (
                <button
                  key={price}
                  type="button"
                  onClick={() => setAmount(String(price))}
                  className={cn(
                    "min-h-10 rounded-full border text-xs font-bold",
                    numericAmount === price
                      ? "border-[#f0b28e] bg-[#f0b28e] text-[#2b211c]"
                      : "border-white/10 bg-white/5 text-white/50",
                  )}
                >
                  {price.toLocaleString("ko-KR")}
                </button>
              ),
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={numericAmount < 100 || numericAmount > 10000000}
        onClick={() => onSubmit(numericAmount)}
        className="min-h-14 w-full rounded-full bg-[#f0b28e] px-5 text-sm font-extrabold text-[#2b211c] disabled:opacity-35"
      >
        {numericAmount.toLocaleString("ko-KR")}원 기록하고 마치기
      </button>
    </div>
  );
}

export function OutcomeStep({ onChoose }: {
  onChoose: (outcome: Outcome) => void;
}) {
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col px-5 pb-8">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mx-auto flex size-20 rotate-[-5deg] items-center justify-center rounded-[45%_55%_42%_58%] bg-white/8 text-[#efb08d]">
          <Heart size={34} strokeWidth={1.7} />
        </div>
        <h1 className="friendly-title mt-7 text-center text-[30px] leading-[1.3] font-extrabold tracking-[-0.045em]">
          아직 먹고 싶은 마음이 있어?
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-center text-[15px] leading-6 text-[var(--muted)]">
          어떤 선택도 괜찮아요. 지금의 몸과 마음에 더 편안한 쪽을 골라주세요.
        </p>
      </div>

      <div className="space-y-2.5">
        <Button className="w-full" onClick={() => onChoose("passed")}>
          이제 괜찮아요
          <Check size={18} />
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          onClick={() => onChoose("unsure")}
        >
          아직 생각나요 · 다음 미션
          <ArrowRight size={18} />
        </Button>
        <Button
          className="w-full"
          variant="ghost"
          onClick={() => onChoose("eat")}
        >
          그래도 먹을래요
        </Button>
      </div>
    </div>
  );
}

export function ResultStep({
  outcome,
  foodLabel,
  onDone,
  onRestart,
}: {
  outcome: Outcome;
  foodLabel: string;
  onDone: () => void;
  onRestart: () => void;
}) {
  const content =
    outcome === "eat"
      ? {
          icon: "🥣",
          kicker: "나를 위한 선택",
          title: "이제 편안하게\n먹어도 괜찮아요.",
          body: `${foodLabel}이 계속 생각난다면 앉아서 천천히 맛을 느끼며 먹어보세요.`,
          card: "가능하면 탄수화물과 단백질을 함께 챙기면 몸이 더 편안할 수 있어요.",
        }
      : outcome === "passed"
        ? {
            icon: "🌿",
            kicker: "작은 틈을 만들었어요",
            title: "충동이 잠깐\n지나갔어요.",
            body: "다시 올라와도 자연스러워요. 그때도 몸의 상태를 먼저 살펴보면 돼요.",
            card: "먹지 않은 것이 성공인 건 아니에요. 내 상태를 살피고 선택한 것이 중요해요.",
          }
        : {
            icon: "☁️",
            kicker: "모르는 마음도 괜찮아요",
            title: "조금 더 두고\n살펴봐도 좋아요.",
            body: "5분 뒤 다시 확인하거나 지금 먹어도 괜찮아요. 어느 쪽도 잘못된 선택이 아니에요.",
            card: "앱을 반복해서 켜기보다 몸이 배고프다면 편안한 음식을 챙겨주세요.",
          };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col px-5 pb-8">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mx-auto flex size-24 rotate-[-4deg] items-center justify-center rounded-[42%_58%_46%_54%] border border-white/10 bg-white/8 text-4xl">
          {content.icon}
        </div>
        <p className="mt-7 text-center text-sm font-semibold text-[var(--primary)]">
          {content.kicker}
        </p>
        <h1 className="mt-2 whitespace-pre-line text-center text-[31px] leading-[1.25] font-bold tracking-[-0.04em]">
          {content.title}
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-center text-[15px] leading-7 text-[var(--muted)]">
          {content.body}
        </p>
        <div className="mx-auto mt-7 w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-[var(--muted)]">
          {content.card}
        </div>
      </div>

      <Button className="w-full" onClick={onDone}>
        오늘로 돌아가기
      </Button>
      {outcome === "unsure" && (
        <Button className="mt-2 w-full" variant="ghost" onClick={onRestart}>
          다시 확인하기
        </Button>
      )}
    </div>
  );
}
