"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Search, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/shared/ui/button";
import { FOOD_CATEGORIES, FOOD_IMAGES, FOODS } from "@/entities/food/model/catalog";
import { DEFAULT_DECONSTRUCTION, FOOD_DECONSTRUCTIONS } from "@/entities/food/model/deconstruction";
import { DEFAULT_XRAY, FOOD_XRAY } from "@/entities/food/model/xray";
import type { FoodCategory, FoodId, FoodOption } from "@/entities/food/model/types";
import { FOOD_CARD_COLORS, type DistortionPreset } from "../model/session-config";
import { cn } from "@/shared/lib/cn";

export function FoodStep({
  selected,
  foodSuggestion,
  requestState,
  onFoodSuggestionChange,
  onSelect,
  onRequestFood,
  onContinue,
}: {
  selected: FoodId | null;
  foodSuggestion: string;
  requestState: "idle" | "sending" | "sent" | "error";
  onFoodSuggestionChange: (value: string) => void;
  onSelect: (food: FoodOption) => void;
  onRequestFood: () => void;
  onContinue: () => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | FoodCategory>("all");
  const normalizedQuery = query.trim().toLocaleLowerCase("ko-KR");
  const filteredFoods = FOODS.filter((food) => {
    const inCategory = category === "all" || food.category === category;
    if (!inCategory) return false;
    if (!normalizedQuery) return true;
    return [food.label, ...food.aliases].some((keyword) =>
      keyword.toLocaleLowerCase("ko-KR").includes(normalizedQuery),
    );
  });
  return (
    <div className="px-5 pb-8">
      <div className="mb-7">
        <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">CHOOSE A FOOD</p>
        <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.055em]">
          지금 머릿속에
          <br />
          뭐가 떠올라?
        </h1>
        <p className="mt-3 text-[15px] text-[var(--muted)]">
          정답은 없어요. 제일 가까운 걸 톡 눌러봐요.
        </p>
      </div>

      <label className="flex min-h-13 items-center gap-3 rounded-[22px] border border-white/12 bg-white/5 px-4 focus-within:border-[#d9a082]">
        <Search size={18} className="shrink-0 text-[#989e99]" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="먹고 싶은 음식 검색"
          aria-label="먹고 싶은 음식 검색"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-white/30"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="flex size-8 items-center justify-center rounded-full text-[var(--muted)]"
            aria-label="검색어 지우기"
          >
            <X size={16} />
          </button>
        )}
      </label>

      <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FOOD_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id)}
            className={cn(
              "min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition",
              category === item.id
                ? "border-[#efb08d] bg-[#efb08d] text-[#2b211c]"
                : "border-white/12 bg-white/5 text-[var(--muted)]",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mb-3 mt-2 flex items-center justify-between">
        <p className="text-xs font-semibold text-[var(--muted)]">
          실사 음식 {filteredFoods.length}개
        </p>
        <p className="text-[11px] text-[#9aa19c]">기기에 저장된 사진</p>
      </div>

      {filteredFoods.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
        {filteredFoods.map((food, index) => (
          <button
            key={food.id}
            onClick={() => onSelect(food)}
            className={cn(
              "paper-noise flex min-h-24 items-center gap-3 border px-4 text-left transition",
              index % 3 === 0
                ? "rounded-[26px_26px_10px_26px]"
                : index % 3 === 1
                  ? "rounded-[26px_10px_26px_26px]"
                  : "rounded-[26px]",
              selected === food.id
                ? "translate-y-[-2px] border-[#efb08d] shadow-[0_0_0_1px_#efb08d]"
                : "border-white/10",
              FOOD_CARD_COLORS[index % FOOD_CARD_COLORS.length],
            )}
          >
            <span className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black/20">
              <Image
                src={FOOD_IMAGES[food.id] as string}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
            <span className="font-semibold">{food.label}</span>
            {selected === food.id && (
              <Check
                className="ml-auto text-[var(--primary)]"
                size={18}
                strokeWidth={2.5}
              />
            )}
          </button>
        ))}
        </div>
      ) : (
        <div className="rounded-[26px] border border-dashed border-white/15 bg-white/4 px-5 py-8 text-center">
          <p className="font-bold">아직 사진이 없는 음식이에요</p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            아래 요청란으로 추가를 제안할 수 있어요.
          </p>
        </div>
      )}

      <div className="mt-4 rounded-[24px] border border-white/10 bg-white/5 p-4">
        <p className="text-sm font-extrabold">이런 음식 추가해주세요!</p>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
          원하는 음식을 보내주시면 확인한 뒤 목록에 추가할게요.
        </p>
        <div className="mt-3 flex gap-2">
          <input
            value={foodSuggestion}
            onChange={(event) => onFoodSuggestionChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") onRequestFood();
            }}
            maxLength={30}
            placeholder="예: 닭발"
            aria-label="추가를 요청할 음식"
            className="min-w-0 flex-1 rounded-2xl border border-white/8 bg-black/20 px-3.5 text-[14px] text-white outline-none placeholder:text-white/30"
          />
          <Button
            size="sm"
            variant="secondary"
            disabled={!foodSuggestion.trim() || requestState === "sending"}
            onClick={onRequestFood}
          >
            {requestState === "sending" ? "보내는 중" : "요청하기"}
          </Button>
        </div>
        {requestState === "sent" && (
          <p role="status" className="mt-2 text-xs font-semibold text-[#9acbab]">
            요청을 보냈어요. 확인 후 추가할게요!
          </p>
        )}
        {requestState === "error" && (
          <p role="alert" className="mt-2 text-xs font-semibold text-[#f29b91]">
            요청을 보내지 못했어요. 잠시 후 다시 시도해주세요.
          </p>
        )}
      </div>

      <Button
        className="mt-7 w-full"
        disabled={!selected}
        onClick={onContinue}
      >
        다음
        <ArrowRight size={18} />
      </Button>
    </div>
  );
}

export function PauseStep({
  foodId,
  foodLabel,
  secondsLeft,
  distortion,
  quietMode,
  reduceMotion,
  onOkay,
  onSkip,
}: {
  foodId: FoodId | null;
  foodLabel: string;
  secondsLeft: number;
  distortion: DistortionPreset;
  quietMode: boolean;
  reduceMotion: boolean;
  onOkay: () => void;
  onSkip: () => void;
}) {
  const progress = (90 - secondsLeft) / 90;
  const foodImage = foodId ? FOOD_IMAGES[foodId] : undefined;
  const stage =
    secondsLeft > 60
      ? {
          label: "바라보기",
          title: "낯설어진 화면을 보며\n천천히 내쉬어보세요.",
        }
      : secondsLeft > 30
        ? {
            label: "힘 풀기",
            title: "어깨의 힘을 풀고\n시선을 잠깐 멀리 둬요.",
          }
        : {
            label: "호흡하기",
            title: "들숨보다 날숨을\n조금 더 길게 해보세요.",
          };

  return (
    <div className="immersive-scene relative flex flex-col overflow-hidden bg-[#0759e8] text-white">
      {quietMode || !foodImage ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { scale: [0.75, 1.18, 0.75], rotate: [0, 18, 0] }
            }
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="size-72 rounded-[42%_58%_46%_54%] bg-[#8db8ff]/75 blur-sm"
          />
        </div>
      ) : (
        <motion.div
          className="absolute inset-0"
          animate={
            reduceMotion
              ? { scale: distortion.scale }
              : { scale: [1.18, 1.32, 1.18], x: ["-2%", "2%", "-2%"] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: distortion.filter }}
        >
          <Image
            src={foodImage}
            alt={`낯선 색으로 바뀐 ${foodLabel}`}
            fill
            priority
            sizes="(max-width: 560px) 100vw, 560px"
            className="object-cover"
          />
        </motion.div>
      )}

      {!quietMode && foodImage && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: distortion.tint,
            mixBlendMode: "color",
            opacity: distortion.tintOpacity,
          }}
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,21,65,.2)_0%,rgba(2,22,68,.05)_35%,rgba(2,16,50,.9)_100%)]" />

      <div className="immersive-scene relative z-10 flex flex-col px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))]">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-white/70">
            RANDOM SCENE · {stage.label}
          </p>
          <motion.h1
            key={stage.label}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="friendly-title mt-3 whitespace-pre-line text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]"
          >
            {stage.title}
          </motion.h1>
        </div>

        <div className="mt-auto">
          <div className="mb-5 flex items-center gap-4">
            <div
              className="relative flex size-20 items-center justify-center rounded-full border border-white/25 bg-black/20 backdrop-blur-xl"
              aria-label={`${secondsLeft}초 남음`}
            >
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="rgba(255,255,255,.2)"
                  strokeWidth="3"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - progress}
                />
              </svg>
              <span className="text-xl font-extrabold tabular-nums">
                {secondsLeft}
              </span>
            </div>
            <p className="max-w-52 text-sm leading-6 text-white/75">
              화면을 해결하려 하지 말고, 색과 형태만 천천히 바라보세요.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOkay}
              className="min-h-13 rounded-full bg-white px-4 text-sm font-extrabold text-[#123b78]"
            >
              이제 괜찮아요
            </button>
            <button
              type="button"
              onClick={onSkip}
              className="min-h-13 rounded-full border border-white/30 bg-white/10 px-4 text-sm font-bold text-white backdrop-blur-xl"
            >
              건너뛰기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


export function FoodDeconstructionStep({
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
  const [opened, setOpened] = useState(false);
  const foodImage = foodId ? FOOD_IMAGES[foodId] : undefined;
  const ingredients =
    (foodId ? FOOD_DECONSTRUCTIONS[foodId] : undefined) ??
    DEFAULT_DECONSTRUCTION;

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[radial-gradient(circle_at_20%_8%,#765f53_0%,transparent_30%),linear-gradient(160deg,#2e2724_0%,#181412_72%)] px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-white">
      <p className="text-xs font-bold tracking-[0.18em] text-[#cdb8aa]">
        FOOD DECONSTRUCTION
      </p>
      <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
        완성된 {foodLabel},
        <br />
        재료로 다시 볼까요?
      </h1>

      <div className="relative mx-auto mt-8 size-[230px]">
        <div className="absolute inset-0 grid grid-cols-3 overflow-visible rounded-[34px]">
          {Array.from({ length: 9 }, (_, index) => {
            const column = index % 3;
            const row = Math.floor(index / 3);

            return (
              <motion.div
                key={index}
                animate={
                  opened && !reduceMotion
                    ? {
                        x: (column - 1) * 42,
                        y: (row - 1) * 34,
                        rotate: (index - 4) * 2.5,
                        scale: 0.9,
                        opacity: 0.28,
                      }
                    : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                }
                transition={{
                  duration: 0.85,
                  delay: reduceMotion ? 0 : index * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "border border-black/10 bg-[#51443d]",
                  index === 0 && "rounded-tl-[34px]",
                  index === 2 && "rounded-tr-[34px]",
                  index === 6 && "rounded-bl-[34px]",
                  index === 8 && "rounded-br-[34px]",
                )}
                style={
                  foodImage
                    ? {
                        backgroundImage: `url(${foodImage})`,
                        backgroundPosition: `${column * 50}% ${row * 50}%`,
                        backgroundSize: "300% 300%",
                      }
                    : undefined
                }
              />
            );
          })}
        </div>
        <motion.div
          initial={false}
          animate={{ opacity: opened ? 1 : 0, scale: opened ? 1 : 0.8 }}
          transition={{ delay: reduceMotion ? 0 : 0.48, duration: 0.45 }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="rounded-full border border-white/15 bg-black/70 px-4 py-2 text-sm font-extrabold backdrop-blur-xl">
            {foodLabel}의 안쪽
          </span>
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {opened && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-7"
          >
            <p className="text-center text-2xl text-white/45" aria-hidden>
              ↓
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {ingredients.map((ingredient, index) => (
                <motion.div
                  key={ingredient}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.55 + index * 0.1 }}
                  className={cn(
                    "flex min-h-14 items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 text-sm font-bold backdrop-blur-lg",
                    index === ingredients.length - 1 &&
                      ingredients.length % 2 === 1 &&
                      "col-span-2",
                  )}
                >
                  <span className="size-2 rounded-full bg-[#e4b08b]" />
                  {ingredient}
                </motion.div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs leading-5 text-white/45">
              좋고 나쁜 재료를 가르는 게 아니라, 완성된 이미지를 잠깐 다르게
              보는 장면이에요.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-7">
        {!opened ? (
          <>
            <button
              type="button"
              onClick={() => setOpened(true)}
              className="min-h-14 w-full rounded-full bg-[#f3d1b8] px-5 text-sm font-extrabold text-[#33251f]"
            >
              재료로 해체하기
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="mt-2 min-h-11 w-full text-sm font-bold text-white/55"
            >
              건너뛰기
            </button>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOkay}
              className="min-h-13 rounded-full bg-white px-3 text-sm font-extrabold text-[#33251f]"
            >
              이제 괜찮아요
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="min-h-13 rounded-full border border-white/15 bg-white/10 px-3 text-sm font-bold text-white"
            >
              다음 장면
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function FoodXrayStep({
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
  const [activeLayer, setActiveLayer] = useState(0);
  const foodImage = foodId ? FOOD_IMAGES[foodId] : undefined;
  const estimate = (foodId ? FOOD_XRAY[foodId] : undefined) ?? DEFAULT_XRAY;
  const layers = [
    {
      label: "겉모습",
      value: "완성된 음식 이미지",
      unit: "",
      color: "#e8d8ca",
      overlay: "rgba(255,255,255,0)",
      filter: "none",
    },
    {
      label: "지방층",
      value: `${estimate.fat[0]}~${estimate.fat[1]}`,
      unit: "g 추정",
      color: "#ffd36e",
      overlay: "rgba(255,190,55,.28)",
      filter: "grayscale(.25) sepia(.65) saturate(1.6) contrast(1.08)",
    },
    {
      label: "당류",
      value: `${estimate.sugars[0]}~${estimate.sugars[1]}`,
      unit: "g 추정",
      color: "#ff8ac4",
      overlay: "rgba(255,74,167,.25)",
      filter: "grayscale(.3) sepia(.4) hue-rotate(275deg) saturate(1.8)",
    },
    {
      label: "나트륨",
      value: `${estimate.sodium[0].toLocaleString("ko-KR")}~${estimate.sodium[1].toLocaleString("ko-KR")}`,
      unit: "mg 추정",
      color: "#69e6ff",
      overlay: "rgba(25,205,255,.24)",
      filter: "grayscale(.75) sepia(.55) hue-rotate(145deg) saturate(2.2)",
    },
  ];
  const layer = layers[activeLayer];
  const isLastLayer = activeLayer === layers.length - 1;

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[radial-gradient(circle_at_80%_8%,#173d43_0%,transparent_32%),linear-gradient(165deg,#09191d_0%,#050b0d_75%)] px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-white">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-[#72d7df]">
            FOOD X-RAY · ESTIMATE
          </p>
          <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
            {foodLabel}의 안쪽을
            <br />
            한 층씩 스캔해요
          </h1>
        </div>
        <span className="mb-1 shrink-0 font-mono text-xs font-bold text-white/35">
          0{activeLayer + 1}/04
        </span>
      </div>

      <div className="relative mx-auto mt-7 aspect-square w-full max-w-[300px] overflow-hidden rounded-[34px] border border-[#72d7df]/25 bg-[#102126] shadow-[0_30px_100px_rgba(0,0,0,.4)]">
        {foodImage ? (
          <Image
            src={foodImage}
            alt={`${foodLabel} 추정 스캔 화면`}
            fill
            priority
            sizes="300px"
            className="object-cover transition-[filter] duration-700"
            style={{ filter: layer.filter }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-7xl">
            🍽️
          </div>
        )}
        <motion.div
          key={activeLayer}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pointer-events-none absolute inset-0 transition-colors duration-500"
          style={{ backgroundColor: layer.overlay }}
        />
        {!reduceMotion && (
          <motion.div
            key={`scan-${activeLayer}`}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: [0, 290], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.55, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 top-0 h-px shadow-[0_0_22px_4px_currentColor]"
            style={{ color: layer.color, backgroundColor: layer.color }}
          />
        )}
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between rounded-2xl border border-white/10 bg-black/65 p-4 backdrop-blur-xl">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-white/45">
              LAYER UNLOCKED
            </p>
            <p className="mt-1 text-lg font-extrabold" style={{ color: layer.color }}>
              {layer.label}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xl font-extrabold tabular-nums">{layer.value}</p>
            {layer.unit && (
              <p className="mt-0.5 text-[10px] font-semibold text-white/45">
                {layer.unit}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-5 grid w-full max-w-[300px] grid-cols-4 gap-2">
        {layers.map((item, index) => (
          <div key={item.label} className="text-center">
            <div
              className={cn(
                "h-1.5 rounded-full transition-colors",
                index <= activeLayer ? "bg-[#72d7df]" : "bg-white/10",
              )}
            />
            <p
              className={cn(
                "mt-2 text-[10px] font-bold",
                index <= activeLayer ? "text-white/75" : "text-white/25",
              )}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-5 max-w-sm text-center text-xs leading-5 text-white/40">
        실제 촬영이나 성분 분석이 아닌 대표 1인분 기준 추정치예요. 제품과
        조리법에 따라 크게 달라질 수 있어요.
      </p>

      <div className="mt-7">
        <button
          type="button"
          onClick={() =>
            isLastLayer
              ? onContinue()
              : setActiveLayer((current) => current + 1)
          }
          className="min-h-14 w-full rounded-full bg-[#72d7df] px-5 text-sm font-extrabold text-[#092025] shadow-[0_10px_35px_rgba(75,213,225,.18)]"
        >
          {isLastLayer ? "스캔 완료 · 다음 장면" : "다음 레이어 스캔"}
        </button>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOkay}
            className="min-h-12 rounded-full bg-white/90 px-3 text-sm font-extrabold text-[#12272a]"
          >
            이제 괜찮아요
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="min-h-12 rounded-full border border-white/10 bg-white/5 px-3 text-sm font-bold text-white/70"
          >
            건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
}
