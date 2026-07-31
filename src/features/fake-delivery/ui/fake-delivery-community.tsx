"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";

import { FAKE_DELIVERY_STORES } from "@/entities/fake-delivery/model/store-catalog";
import type { FakeDeliveryOrder } from "@/entities/fake-delivery/model/types";
import { FOOD_CATEGORIES, FOODS } from "@/entities/food/model/catalog";
import { DEFAULT_EXAMPLE_PRICE, FOOD_EXAMPLE_PRICES } from "@/entities/food/model/prices";
import type { FoodCategory, FoodId, FoodOption } from "@/entities/food/model/types";
import { useUmmchitStore } from "@/entities/user/model/store";
import { cn } from "@/shared/lib/cn";

interface FakeDeliveryReview {
  id: string;
  storeName: string;
  foodLabel: string;
  reason: string;
  nickname: string;
  createdAt: string;
  reactionCount: number;
  reactedByMe: boolean;
  reportedByMe: boolean;
  authoredByMe?: boolean;
}

function fakeDeliveryStage(order: FakeDeliveryOrder, now: number | null) {
  if (now === null) return "placed" as const;
  const elapsedMinutes =
    (now - new Date(order.createdAt).getTime()) / 60000;
  if (elapsedMinutes >= order.etaMinutes) return "arrived" as const;
  if (elapsedMinutes >= order.etaMinutes * 0.55) return "delivering" as const;
  if (elapsedMinutes >= order.etaMinutes * 0.4) return "picked_up" as const;
  if (elapsedMinutes >= 1) return "cooking" as const;
  return "placed" as const;
}

function fakeDeliveryStageLabel(stage: ReturnType<typeof fakeDeliveryStage>) {
  return {
    placed: "주문이 접수됐어요",
    cooking: "가게에서 조리 중이에요",
    picked_up: "라이더가 음식을 픽업했어요",
    delivering: "라이더가 배달 중이에요",
    arrived: "가상 음식이 도착했어요",
  }[stage];
}

function readSavedFakeReactionIds() {
  try {
    const value = JSON.parse(
      window.localStorage.getItem("ummchit-fake-reactions") ?? "[]",
    );
    return new Set<string>(
      Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [],
    );
  } catch {
    return new Set<string>();
  }
}

function readBlockedFakeReviewAuthors() {
  try {
    const value = JSON.parse(
      window.localStorage.getItem("ummchit-blocked-review-authors") ?? "[]",
    );
    return new Set<string>(
      Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [],
    );
  } catch {
    return new Set<string>();
  }
}

const SEED_FAKE_REVIEWS: FakeDeliveryReview[] = [
  {
    id: "seed-1",
    storeName: "바삭연구소",
    foodLabel: "치킨",
    reason: "기름지고 짠맛이 강할 것 같아요.",
    nickname: "멈춤고수 184",
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    reactionCount: 28,
    reactedByMe: false,
    reportedByMe: false,
    authoredByMe: false,
  },
  {
    id: "seed-2",
    storeName: "야식면공방",
    foodLabel: "라면",
    reason: "가격에 비해 만족감이 아쉬울 것 같아요.",
    nickname: "야식탈출 052",
    createdAt: new Date(Date.now() - 43 * 60 * 1000).toISOString(),
    reactionCount: 19,
    reactedByMe: false,
    reportedByMe: false,
    authoredByMe: false,
  },
  {
    id: "seed-3",
    storeName: "멜팅버거클럽",
    foodLabel: "햄버거",
    reason: "먹고 나면 생각보다 금방 질릴 것 같아요.",
    nickname: "한번더생각 731",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    reactionCount: 13,
    reactedByMe: false,
    reportedByMe: false,
    authoredByMe: false,
  },
];

export function FakeDeliveryTop3({ onOpen }: { onOpen: () => void }) {
  const [ranking, setRanking] = useState<FakeDeliveryReview[]>(
    [...SEED_FAKE_REVIEWS].sort(
      (a, b) => b.reactionCount - a.reactionCount,
    ),
  );

  useEffect(() => {
    let active = true;
    void fetch("/api/v1/auth/anonymous", { method: "POST" })
      .catch(() => undefined)
      .then(() => fetch("/api/v1/fake-delivery-reviews"))
      .then(async (response) => {
        if (!response.ok) return;
        const payload = (await response.json()) as {
          reviews?: FakeDeliveryReview[];
        };
        if (active && payload.reviews?.length) {
          const now = new Date().getTime();
          const blockedAuthors = readBlockedFakeReviewAuthors();
          setRanking(
            payload.reviews
              .filter((item) => !blockedAuthors.has(item.nickname))
              .filter(
                (item) =>
                  now - new Date(item.createdAt).getTime() <=
                  7 * 24 * 60 * 60 * 1000,
              )
              .sort((a, b) => b.reactionCount - a.reactionCount),
          );
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mt-7">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="text-[10px] font-black tracking-[0.15em] text-[#f0b28e]">
            COMMUNITY TOP 3
          </p>
          <h2 className="mt-1 text-xl font-black">이번 주 억까 랭킹</h2>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="min-h-10 px-2 text-xs font-black text-[var(--primary)]"
        >
          전체 보기
        </button>
      </div>
      <button
        type="button"
        onClick={onOpen}
        className="w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#272220] text-left"
      >
        {ranking.slice(0, 3).map((item, index) => (
          <span
            key={item.id}
            className="flex gap-3 border-b border-white/8 p-4 last:border-b-0"
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-black",
                index === 0
                  ? "bg-[#f0b28e] text-[#2b211c]"
                  : "bg-white/8 text-white/55",
              )}
            >
              {index + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-black text-[#d9b7a3]">
                {item.foodLabel} · {item.nickname}
              </span>
              <span className="mt-1 block truncate text-sm font-bold text-white/75">
                {item.reason}
              </span>
            </span>
            <span className="shrink-0 text-xs font-black text-[#f0b28e]">
              🔥 {item.reactionCount}
            </span>
          </span>
        ))}
      </button>
      <p className="mt-2 px-1 text-[10px] text-white/30">
        ‘억까 인정’을 많이 받은 가상 음식 리뷰 순위
      </p>
    </section>
  );
}

export function FakeDeliveryCommunity({
  reduceMotion,
  onClose,
}: {
  reduceMotion: boolean;
  onClose: () => void;
}) {
  const [phase, setPhase] = useState<
    | "feed"
    | "orders"
    | "league"
    | "location"
    | "stores"
    | "menu"
    | "checkout"
    | "review"
    | "done"
  >("stores");
  const {
    fakeDeliveryOrders,
    addFakeDeliveryOrder,
    markFakeDeliveryOrderReviewed,
  } = useUmmchitStore();
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);
  const [clock, setClock] = useState<number | null>(null);
  const [locationSeed, setLocationSeed] = useState(0);
  const [locationStatus, setLocationStatus] = useState<
    "idle" | "loading" | "allowed" | "denied"
  >("idle");
  const [reviews, setReviews] = useState<FakeDeliveryReview[]>(SEED_FAKE_REVIEWS);
  const [reviewState, setReviewState] = useState<
    "idle" | "sending" | "error" | "blocked"
  >("idle");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [blockedAuthors, setBlockedAuthors] = useState<Set<string>>(
    () => new Set(),
  );
  const initialStoreIndex = 0;
  const [storeId, setStoreId] = useState<string>(
    FAKE_DELIVERY_STORES[initialStoreIndex].id,
  );
  const [menuId, setMenuId] = useState<FoodId>("chicken");
  const [review, setReview] = useState("");
  const [storeSearch, setStoreSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | FoodCategory
  >("all");
  const [storeSort, setStoreSort] = useState<
    "recommended" | "rating" | "distance" | "fast"
  >("recommended");
  const [maxMinimumOrder, setMaxMinimumOrder] = useState<number | null>(null);
  const rotatedStores = [
    ...FAKE_DELIVERY_STORES.slice(locationSeed % FAKE_DELIVERY_STORES.length),
    ...FAKE_DELIVERY_STORES.slice(0, locationSeed % FAKE_DELIVERY_STORES.length),
  ];
  const cravingStore = FAKE_DELIVERY_STORES[initialStoreIndex];
  const stores = [
    cravingStore,
    ...rotatedStores.filter((store) => store.id !== cravingStore.id),
  ];
  const normalizedSearch = storeSearch.trim().toLowerCase();
  const visibleStores = stores
    .filter((store) => {
      if (!normalizedSearch) return true;
      const menuLabels = store.foodIds
        .map((id) => FOODS.find((food) => food.id === id)?.label ?? "")
        .join(" ");
      return `${store.name} ${store.category} ${menuLabels}`
        .toLowerCase()
        .includes(normalizedSearch);
    })
    .filter((store) =>
      selectedCategory === "all"
        ? true
        : store.foodIds.some(
            (id) =>
              FOODS.find((food) => food.id === id)?.category ===
              selectedCategory,
          ),
    )
    .filter((store) => {
      if (maxMinimumOrder === null) return true;
      const minimumOrder = Math.min(
        ...store.foodIds.map(
          (id) => FOOD_EXAMPLE_PRICES[id] ?? DEFAULT_EXAMPLE_PRICE,
        ),
      );
      return minimumOrder <= maxMinimumOrder;
    })
    .sort((a, b) => {
      if (storeSort === "rating") return Number(b.rating) - Number(a.rating);
      const aIndex = stores.findIndex((store) => store.id === a.id);
      const bIndex = stores.findIndex((store) => store.id === b.id);
      if (storeSort === "distance") {
        return (
          ((locationSeed + aIndex * 7) % 18) -
          ((locationSeed + bIndex * 7) % 18)
        );
      }
      if (storeSort === "fast") {
        return ((aIndex * 5) % 13) - ((bIndex * 5) % 13);
      }
      return aIndex - bIndex;
    })
    .slice(0, 30);
  const recommendedOffset = locationSeed % FOODS.length;
  const recommendedFoods = [
    ...FOODS.slice(recommendedOffset),
    ...FOODS.slice(0, recommendedOffset),
  ].slice(0, 10);
  const selectedStore =
    FAKE_DELIVERY_STORES.find((store) => store.id === storeId) ?? cravingStore;
  const menus = selectedStore.foodIds
    .map((id) => FOODS.find((food) => food.id === id))
    .filter((food): food is FoodOption => Boolean(food));
  const selectedMenu =
    FOODS.find((food) => food.id === menuId) ?? menus[0] ?? FOODS[0];
  const selectedPrice =
    FOOD_EXAMPLE_PRICES[selectedMenu.id] ?? DEFAULT_EXAMPLE_PRICE;
  const deliveryMinutes =
    18 +
    ((locationSeed +
      FAKE_DELIVERY_STORES.findIndex((store) => store.id === selectedStore.id)) %
      13);
  const reviewPresets = [
    "사진보다 덜 먹음직스러워 보여요.",
    "가격에 비해 만족감이 아쉬울 것 같아요.",
    "기름지고 짠맛이 강할 것 같아요.",
    "먹고 나면 생각보다 금방 질릴 것 같아요.",
  ];
  const currentOrder =
    fakeDeliveryOrders.find((order) => order.id === currentOrderId) ??
    fakeDeliveryOrders[0];
  const currentStage = currentOrder
    ? fakeDeliveryStage(currentOrder, clock)
    : "placed";
  const currentRemainingMinutes = currentOrder
    ? Math.max(
        0,
        Math.ceil(
          currentOrder.etaMinutes -
            (clock === null
              ? 0
              : (clock - new Date(currentOrder.createdAt).getTime()) / 60000),
        ),
      )
    : deliveryMinutes;
  const visibleReviews = reviews.filter(
    (item) => !blockedAuthors.has(item.nickname),
  );
  const weeklyReviews = [...visibleReviews]
    .filter(
      (item) =>
        clock === null ||
        clock - new Date(item.createdAt).getTime() <= 7 * 24 * 60 * 60 * 1000,
    )
    .sort((a, b) => b.reactionCount - a.reactionCount);

  function findNearbyStores() {
    if (!("geolocation" in navigator)) {
      setLocationStatus("denied");
      setPhase("stores");
      return;
    }

    setLocationStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const seed = Math.abs(
          Math.round(position.coords.latitude * 1000) +
            Math.round(position.coords.longitude * 1000),
        );
        setLocationSeed(seed);
        setLocationStatus("allowed");
        setPhase("stores");
      },
      () => {
        setLocationStatus("denied");
        setPhase("stores");
      },
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 },
    );
  }

  function chooseStore(nextStore: (typeof FAKE_DELIVERY_STORES)[number]) {
    setStoreId(nextStore.id);
    setMenuId(nextStore.foodIds[0]);
    setPhase("menu");
  }

  function chooseRecommendedFood(food: FoodOption) {
    const nextStore = stores.find((store) =>
      (store.foodIds as readonly string[]).includes(food.id),
    );
    if (!nextStore) return;
    setStoreId(nextStore.id);
    setMenuId(food.id);
    setPhase("menu");
  }

  function placeFakeOrder() {
    const order: FakeDeliveryOrder = {
      id: crypto.randomUUID(),
      storeId: selectedStore.id,
      storeName: selectedStore.name,
      foodId: selectedMenu.id,
      foodLabel: selectedMenu.label,
      price: selectedPrice,
      etaMinutes: deliveryMinutes,
      createdAt: new Date().toISOString(),
      reviewWritten: false,
    };
    addFakeDeliveryOrder(order);
    setCurrentOrderId(order.id);
    setClock(new Date().getTime());
    setPhase("done");

    if ("Notification" in window) {
      if (Notification.permission === "default") {
        void Notification.requestPermission();
      }
      const notices = [
        { delay: 60_000, body: `${order.storeName}에서 조리를 시작했어요.` },
        {
          delay: Math.max(120_000, order.etaMinutes * 0.4 * 60_000),
          body: `${order.foodLabel}을 라이더가 픽업했어요.`,
        },
        {
          delay: order.etaMinutes * 60_000,
          body: "가상 음식이 도착했어요. 이제 억까 리뷰를 남겨보세요.",
        },
      ];
      notices.forEach(({ delay, body }) => {
        window.setTimeout(() => {
          if (Notification.permission === "granted") {
            new Notification("페이크잇츠", { body, icon: "/icon.svg" });
          }
        }, delay);
      });
    }
  }

  useEffect(() => {
    const restoreTimeout = window.setTimeout(() => {
      const savedReactionIds = readSavedFakeReactionIds();
      setBlockedAuthors(readBlockedFakeReviewAuthors());
      setTermsAccepted(
        window.localStorage.getItem("ummchit-community-terms-v1") === "accepted",
      );
      setReviews((current) =>
        current.map((item) =>
          savedReactionIds.has(item.id) ? { ...item, reactedByMe: true } : item,
        ),
      );
    }, 0);

    let active = true;
    void fetch("/api/v1/auth/anonymous", { method: "POST" })
      .catch(() => undefined)
      .then(() => fetch("/api/v1/fake-delivery-reviews"))
      .then(async (response) => {
        if (!response.ok) return;
        const payload = (await response.json()) as {
          reviews?: FakeDeliveryReview[];
        };
        if (active && payload.reviews?.length) setReviews(payload.reviews);
      })
      .catch(() => undefined);
    return () => {
      active = false;
      window.clearTimeout(restoreTimeout);
    };
  }, []);

  useEffect(() => {
    if (!currentOrderId && fakeDeliveryOrders[0]) {
      const restoreTimeout = window.setTimeout(
        () => setCurrentOrderId(fakeDeliveryOrders[0].id),
        0,
      );
      return () => window.clearTimeout(restoreTimeout);
    }
  }, [currentOrderId, fakeDeliveryOrders]);

  useEffect(() => {
    const initialClockTimeout = window.setTimeout(
      () => setClock(new Date().getTime()),
      0,
    );
    const clockInterval = window.setInterval(
      () => setClock(new Date().getTime()),
      15_000,
    );
    return () => {
      window.clearTimeout(initialClockTimeout);
      window.clearInterval(clockInterval);
    };
  }, []);

  async function publishReview() {
    if (!review.trim() || !termsAccepted || reviewState === "sending") return;
    setReviewState("sending");

    try {
      await fetch("/api/v1/auth/anonymous", { method: "POST" });
      const response = await fetch("/api/v1/fake-delivery-reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeId: selectedStore.id,
          storeName: selectedStore.name,
          foodId: selectedMenu.id,
          foodLabel: selectedMenu.label,
          reason: review.trim(),
          acceptedCommunityGuidelines: true,
        }),
      });
      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as {
          error?: { code?: string };
        } | null;
        if (errorPayload?.error?.code === "REVIEW_BLOCKED") {
          setReviewState("blocked");
          return;
        }
        throw new Error("review write failed");
      }
      const payload = (await response.json()) as {
        review: FakeDeliveryReview;
      };
      setReviews((current) => [payload.review, ...current]);
      if (currentOrderId) markFakeDeliveryOrderReviewed(currentOrderId);
      setPhase("feed");
      setReviewState("idle");
    } catch {
      const localReview: FakeDeliveryReview = {
        id: `local-${crypto.randomUUID()}`,
        storeName: selectedStore.name,
        foodLabel: selectedMenu.label,
        reason: review,
        nickname: "나의 가상 후기",
        createdAt: new Date().toISOString(),
        reactionCount: 0,
        reactedByMe: false,
        reportedByMe: false,
        authoredByMe: true,
      };
      setReviews((current) => [localReview, ...current]);
      if (currentOrderId) markFakeDeliveryOrderReviewed(currentOrderId);
      setPhase("feed");
      setReviewState("error");
    }
  }

  async function toggleReaction(reviewId: string) {
    const target = reviews.find((item) => item.id === reviewId);
    if (!target || target.reactedByMe) return;

    if (reviewId.startsWith("seed-") || reviewId.startsWith("local-")) {
      setReviews((current) =>
        current.map((item) =>
          item.id === reviewId
            ? {
                ...item,
                reactionCount: item.reactionCount + 1,
                reactedByMe: true,
              }
            : item,
        ),
      );
      const savedReactionIds = readSavedFakeReactionIds();
      savedReactionIds.add(reviewId);
      window.localStorage.setItem(
        "ummchit-fake-reactions",
        JSON.stringify([...savedReactionIds]),
      );
      return;
    }

    try {
      await fetch("/api/v1/auth/anonymous", { method: "POST" });
      const response = await fetch(
        `/api/v1/fake-delivery-reviews/${reviewId}/reaction`,
        { method: "POST" },
      );
      if (!response.ok) return;
      const payload = (await response.json()) as { reactionCount: number };
      setReviews((current) =>
        current.map((item) =>
          item.id === reviewId
            ? {
                ...item,
                reactionCount: payload.reactionCount,
                reactedByMe: true,
              }
            : item,
        ),
      );
    } catch {
      // 공개 피드는 네트워크가 복구되면 다시 반응할 수 있어요.
    }
  }

  async function reportReview(reviewId: string, presetReason?: string) {
    const target = reviews.find((item) => item.id === reviewId);
    if (!target || target.reportedByMe) return;
    const reason =
      presetReason ??
      window.prompt(
        "신고 이유를 입력해주세요: 개인정보 / 괴롭힘 / 혐오 / 스팸 / 기타",
        "기타",
      );
    if (!reason) return;
    const reasonMap: Record<string, string> = {
      개인정보: "personal_info",
      괴롭힘: "harassment",
      혐오: "hate",
      스팸: "spam",
      기타: "other",
    };
    const reportReason = reasonMap[reason.trim()] ?? "other";

    if (reviewId.startsWith("seed-") || reviewId.startsWith("local-")) {
      setReviews((current) =>
        current.map((item) =>
          item.id === reviewId ? { ...item, reportedByMe: true } : item,
        ),
      );
      return;
    }

    try {
      await fetch("/api/v1/auth/anonymous", { method: "POST" });
      const response = await fetch(
        `/api/v1/fake-delivery-reviews/${reviewId}/report`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: reportReason }),
        },
      );
      if (!response.ok) return;
      const payload = (await response.json()) as { hidden?: boolean };
      setReviews((current) =>
        payload.hidden
          ? current.filter((item) => item.id !== reviewId)
          : current.map((item) =>
              item.id === reviewId ? { ...item, reportedByMe: true } : item,
            ),
      );
    } catch {
      // 네트워크가 복구되면 다시 신고할 수 있어요.
    }
  }

  function blockReviewAuthor(item: FakeDeliveryReview) {
    if (item.authoredByMe) return;
    if (!window.confirm(`${item.nickname}님의 리뷰를 앞으로 숨길까요?`)) return;

    const nextBlockedAuthors = new Set(blockedAuthors);
    nextBlockedAuthors.add(item.nickname);
    setBlockedAuthors(nextBlockedAuthors);
    window.localStorage.setItem(
      "ummchit-blocked-review-authors",
      JSON.stringify([...nextBlockedAuthors]),
    );
  }

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[#f4f5ef] pb-[max(110px,calc(env(safe-area-inset-bottom)+92px))] text-[#17201d]">
      <div className="sticky top-0 z-20 border-b border-black/8 bg-[#f4f5ef]/92 px-5 pb-3 pt-[max(12px,env(safe-area-inset-top))] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {phase !== "location" && phase !== "stores" && phase !== "done" && (
              <button
                type="button"
                onClick={() =>
                  setPhase(
                    phase === "menu"
                      ? "stores"
                      : phase === "checkout"
                        ? "menu"
                        : phase === "review"
                          ? "checkout"
                          : "stores",
                  )
                }
                className="mr-1 flex size-9 items-center justify-center rounded-full bg-black/5"
                aria-label="가짜 배달앱 이전 화면"
              >
                ←
              </button>
            )}
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#1fc779] text-lg">
              ㅍ
            </span>
            <div>
              <p className="text-sm font-black">페이크잇츠</p>
              <p className="text-[9px] font-bold tracking-[0.12em] text-black/35">
                FAKE DELIVERY
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#17201d] px-3 py-1.5 text-[10px] font-bold text-white">
              실제 주문 아님
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="페이크잇츠 닫기"
              className="flex size-9 items-center justify-center rounded-full bg-black/5"
            >
              <X size={17} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-6">
        {phase === "orders" && (
          <div>
            <p className="text-[10px] font-black tracking-[0.15em] text-[#15995d]">
              MY FAKE ORDERS
            </p>
            <h1 className="mt-2 text-[30px] font-black tracking-[-0.05em]">
              가상 주문 내역
            </h1>
            <p className="mt-2 text-sm text-black/40">
              주문 상태와 내가 남긴 리뷰를 다시 볼 수 있어요.
            </p>
            {fakeDeliveryOrders.length > 0 ? (
              <div className="mt-6 space-y-3">
                {fakeDeliveryOrders.map((order) => {
                  const stage = fakeDeliveryStage(order, clock);
                  const elapsed =
                    clock === null
                      ? 0
                      : (clock - new Date(order.createdAt).getTime()) / 60000;
                  const remaining = Math.max(
                    0,
                    Math.ceil(order.etaMinutes - elapsed),
                  );
                  return (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => {
                        setCurrentOrderId(order.id);
                        setStoreId(order.storeId);
                        setMenuId(order.foodId);
                        setPhase("done");
                      }}
                      className="w-full rounded-[24px] border border-black/8 bg-white p-5 text-left"
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span>
                          <span className="block text-xs font-bold text-[#15995d]">
                            {fakeDeliveryStageLabel(stage)}
                          </span>
                          <span className="mt-2 block text-lg font-black">
                            {order.storeName}
                          </span>
                          <span className="mt-1 block text-sm text-black/40">
                            {order.foodLabel} · {order.price.toLocaleString("ko-KR")}원
                          </span>
                        </span>
                        <span className="rounded-full bg-[#dff7ea] px-3 py-1.5 text-[10px] font-black text-[#127c4d]">
                          {stage === "arrived" ? "도착" : `${remaining}분`}
                        </span>
                      </span>
                      <span className="mt-4 block border-t border-black/8 pt-3 text-xs font-bold text-black/35">
                        {order.reviewWritten ? "✓ 억까 리뷰 작성 완료" : "리뷰 작성 가능"}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-7 rounded-[26px] border border-black/8 bg-white p-8 text-center">
                <p className="text-3xl">🛵</p>
                <p className="mt-3 text-sm font-black">아직 가상 주문이 없어요</p>
                <button
                  type="button"
                  onClick={() => setPhase("stores")}
                  className="mt-5 min-h-11 rounded-full bg-[#17201d] px-5 text-xs font-black text-white"
                >
                  메뉴 둘러보기
                </button>
              </div>
            )}
          </div>
        )}

        {phase === "league" && (
          <div>
            <p className="text-[10px] font-black tracking-[0.15em] text-[#15995d]">
              WEEKLY LEAGUE
            </p>
            <h1 className="mt-2 text-[30px] font-black tracking-[-0.05em]">
              이번 주 억까 리그
            </h1>
            <p className="mt-2 text-sm leading-6 text-black/40">
              최근 7일 동안 ‘억까 인정’을 가장 많이 받은 리뷰예요.
            </p>
            <div className="mt-6 rounded-[28px] bg-[#17201d] p-5 text-white">
              {weeklyReviews.slice(0, 3).map((item, index) => (
                <div
                  key={item.id}
                  className="flex gap-3 border-b border-white/10 py-4 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1fc779] text-lg font-black text-[#092b1c]">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-black text-[#67dfa0]">
                      {index === 0
                        ? "👑 이번 주 최고의 억까"
                        : index === 1
                          ? "💸 가성비 억까상"
                          : "🍽️ 음식 해체상"}
                    </span>
                    <span className="mt-1 block text-sm font-black">
                      {item.foodLabel} · {item.nickname}
                    </span>
                    <span className="mt-1 block truncate text-xs text-white/45">
                      {item.reason}
                    </span>
                  </span>
                  <span className="text-xs font-black text-[#f0b28e]">
                    🔥 {item.reactionCount}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {weeklyReviews.slice(3, 10).map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPhase("feed")}
                  className="flex w-full items-center gap-3 rounded-[20px] border border-black/8 bg-white p-4 text-left"
                >
                  <span className="font-black text-black/30">{index + 4}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-bold">
                    {item.foodLabel} · {item.reason}
                  </span>
                  <span className="text-xs font-black text-[#b8643d]">
                    🔥 {item.reactionCount}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === "feed" && (
          <div>
            <div className="rounded-[30px] bg-[#17201d] p-6 text-white">
              <p className="text-[10px] font-black tracking-[0.16em] text-[#67dfa0]">
                REVIEW COMMUNITY
              </p>
              <h1 className="mt-2 text-[32px] leading-[1.15] font-black tracking-[-0.055em]">
                페이크잇츠
                <br />억까 리뷰 광장
              </h1>
              <p className="mt-3 text-sm leading-6 text-white/45">
                가상 주문을 마친 유저들이 남긴 음식 억까를 모아봐요.
              </p>
              <button
                type="button"
                onClick={() => setPhase("stores")}
                className="mt-6 min-h-13 w-full rounded-full bg-[#1fc779] px-5 text-sm font-black text-[#092b1c]"
              >
                배달앱 메인으로 돌아가기
              </button>
            </div>

            <div className="mb-3 mt-7 flex items-center justify-between">
              <h2 className="text-xl font-black">최근 공개 후기</h2>
              <span className="text-xs font-bold text-black/35">
                {visibleReviews.length}개
              </span>
            </div>
            <div className="space-y-3">
              {visibleReviews.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[24px] border border-black/8 bg-white p-5 shadow-[0_8px_24px_rgba(23,32,29,.05)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-black text-[#15995d]">
                      {item.nickname}
                    </p>
                    <p className="text-[10px] text-black/30">
                      {new Intl.DateTimeFormat("ko-KR", {
                        month: "numeric",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      }).format(new Date(item.createdAt))}
                    </p>
                  </div>
                  <p className="mt-3 text-sm font-black">
                    {item.storeName} · {item.foodLabel}
                  </p>
                  <p className="mt-2 text-[15px] leading-6 text-black/65">
                    {item.reason}
                  </p>
                  <div className="mt-4">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        disabled={item.reportedByMe}
                        onClick={() => reportReview(item.id)}
                        className="min-h-9 whitespace-nowrap px-1 text-[10px] font-bold text-black/30 disabled:text-black/20"
                      >
                        {item.reportedByMe ? "신고됨" : "리뷰 신고"}
                      </button>
                      {!item.authoredByMe && !item.reportedByMe && (
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              window.confirm(
                                `${item.nickname}님을 운영자에게 신고할까요?`,
                              )
                            ) {
                              void reportReview(item.id, "harassment");
                            }
                          }}
                          className="min-h-9 whitespace-nowrap px-1 text-[10px] font-bold text-black/30"
                        >
                          사용자 신고
                        </button>
                      )}
                      {!item.authoredByMe && (
                        <button
                          type="button"
                          onClick={() => blockReviewAuthor(item)}
                          className="min-h-9 whitespace-nowrap px-1 text-[10px] font-bold text-black/30"
                        >
                          사용자 차단
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={item.reactedByMe}
                      onClick={() => toggleReaction(item.id)}
                      className={cn(
                        "mt-2 min-h-10 w-full rounded-full border px-3 text-xs font-black",
                        item.reactedByMe
                          ? "border-[#15995d]/20 bg-[#dff7ea] text-[#127c4d]"
                          : "border-black/8 bg-black/[.03] text-black/55",
                      )}
                    >
                      {item.reactedByMe ? "✓ 인정했어요" : "🔥 억까 인정"} {item.reactionCount}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {phase === "location" && (
          <div className="flex min-h-[560px] flex-col">
            <div className="flex flex-1 flex-col justify-center">
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -10, 0], rotate: [-3, 3, -3] }
                }
                transition={{ duration: 4, repeat: Infinity }}
                className="flex size-24 items-center justify-center rounded-[38%_62%_44%_56%] bg-[#d9f8e8] text-[#15995d]"
              >
                <MapPin size={42} />
              </motion.div>
              <p className="mt-8 text-xs font-bold tracking-[0.15em] text-[#15995d]">
                LOCATION-BASED FICTION
              </p>
              <h1 className="mt-3 text-[36px] leading-[1.15] font-black tracking-[-0.055em]">
                내 주변의 가짜 가게를
                <br />
                찾아볼까요?
              </h1>
              <p className="mt-4 text-sm leading-6 text-black/45">
                실제 결제 없는 가상 주문을 끝까지 따라가 봐요. <br />
                현재 위치는 가게 거리와 순서를 만드는 데만 사용하며 저장하거나
                서버로 보내지 않아요.
              </p>
            </div>
            <button
              type="button"
              onClick={findNearbyStores}
              disabled={locationStatus === "loading"}
              className="min-h-14 w-full rounded-full bg-[#1fc779] px-5 text-sm font-black text-[#092b1c] disabled:opacity-50"
            >
              {locationStatus === "loading"
                ? "가짜 가게 찾는 중..."
                : "내 위치로 가짜 가게 찾기"}
            </button>
            <button
              type="button"
              onClick={() => {
                setLocationStatus("denied");
                setPhase("stores");
              }}
              className="mt-2 min-h-11 text-sm font-bold text-black/40"
            >
              위치 없이 둘러보기
            </button>
          </div>
        )}

        {phase === "stores" && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={findNearbyStores}
                disabled={locationStatus === "loading"}
                className="flex min-w-0 items-center gap-2 text-left"
              >
                <MapPin size={19} className="shrink-0 text-[#15995d]" />
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold text-black/35">
                    배달 받을 가상 주소
                  </span>
                  <span className="block truncate text-sm font-black">
                    {locationStatus === "loading"
                      ? "현재 위치 확인 중..."
                      : locationStatus === "allowed"
                        ? "현재 위치 근처"
                        : "가상동 100-1"}⌄
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPhase("feed")}
                className="min-h-10 shrink-0 rounded-full bg-[#17201d] px-3 text-[11px] font-black text-white"
              >
                🔥 억까 리뷰
              </button>
            </div>

            <label className="mt-5 flex min-h-13 items-center gap-3 rounded-[18px] bg-black/[.055] px-4">
              <Search size={19} className="text-black/35" />
              <input
                value={storeSearch}
                onChange={(event) => setStoreSearch(event.target.value)}
                placeholder="가게나 메뉴를 검색해보세요"
                className="min-w-0 flex-1 bg-transparent text-sm font-bold outline-none placeholder:text-black/25"
              />
            </label>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPhase("orders")}
                className="min-h-12 rounded-2xl border border-black/8 bg-white text-xs font-black"
              >
                🛵 주문 내역
              </button>
              <button
                type="button"
                onClick={() => setPhase("league")}
                className="min-h-12 rounded-2xl border border-black/8 bg-white text-xs font-black"
              >
                🏆 주간 리그
              </button>
              <button
                type="button"
                onClick={() => setPhase("feed")}
                className="min-h-12 rounded-2xl border border-black/8 bg-white text-xs font-black"
              >
                🔥 억까 광장
              </button>
            </div>

            <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {FOOD_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "min-h-10 shrink-0 rounded-full px-4 text-xs font-black",
                    selectedCategory === category.id
                      ? "bg-[#17201d] text-white"
                      : "border border-black/8 bg-white text-black/45",
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between">
              <h1 className="text-[24px] font-black tracking-[-0.045em]">
                오늘 뭐 먹지?
              </h1>
              <span className="text-[10px] font-bold text-black/30">
                추천 메뉴
              </span>
            </div>
            <div className="-mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {recommendedFoods.map((food) => (
                <button
                  key={food.id}
                  type="button"
                  onClick={() => chooseRecommendedFood(food)}
                  className="w-28 shrink-0 text-left"
                >
                  <span className="relative block aspect-square overflow-hidden rounded-[22px] bg-black/5">
                    <Image
                      src={food.image}
                      alt={food.label}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full bg-white/90 text-base shadow-sm">
                      {food.emoji}
                    </span>
                  </span>
                  <span className="mt-2 block truncate text-sm font-black">
                    {food.label}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-black/35">
                    {(FOOD_EXAMPLE_PRICES[food.id] ?? DEFAULT_EXAMPLE_PRICE).toLocaleString("ko-KR")}원~
                  </span>
                </button>
              ))}
            </div>

            <div className="mb-3 mt-7 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold text-[#15995d]">
                  {locationStatus === "allowed" ? "내 주변" : "가상 동네"}
                </p>
                <h2 className="mt-1 text-xl font-black">배달 가능한 가게</h2>
              </div>
              <span className="text-xs font-bold text-black/30">
                {visibleStores.length}곳
              </span>
            </div>
            <div className="-mx-5 mb-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[
                ["recommended", "추천순"],
                ["rating", "평점순"],
                ["distance", "가까운순"],
                ["fast", "배달 빠른순"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() =>
                    setStoreSort(
                      id as "recommended" | "rating" | "distance" | "fast",
                    )
                  }
                  className={cn(
                    "min-h-9 shrink-0 rounded-full px-3 text-[11px] font-black",
                    storeSort === id
                      ? "bg-[#dff7ea] text-[#127c4d]"
                      : "border border-black/8 bg-white text-black/40",
                  )}
                >
                  {label}
                </button>
              ))}
              {[
                [10000, "최소주문 1만원↓"],
                [15000, "최소주문 1.5만원↓"],
              ].map(([amount, label]) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() =>
                    setMaxMinimumOrder(
                      maxMinimumOrder === amount ? null : Number(amount),
                    )
                  }
                  className={cn(
                    "min-h-9 shrink-0 rounded-full px-3 text-[11px] font-black",
                    maxMinimumOrder === amount
                      ? "bg-[#dff7ea] text-[#127c4d]"
                      : "border border-black/8 bg-white text-black/40",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {visibleStores.map((store, index) => {
                const coverFood =
                  FOODS.find((food) => food.id === store.foodIds[0]) ?? FOODS[0];
                const distance = (
                  0.3 +
                  ((locationSeed + index * 7) % 18) / 10
                ).toFixed(1);
                const minimumOrder = Math.min(
                  ...store.foodIds.map(
                    (id) =>
                      FOOD_EXAMPLE_PRICES[id] ?? DEFAULT_EXAMPLE_PRICE,
                  ),
                );

                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => chooseStore(store)}
                    className="flex w-full items-center gap-4 rounded-[24px] border border-black/8 bg-white p-3 text-left shadow-[0_8px_24px_rgba(23,32,29,.06)]"
                  >
                    <span className="relative size-20 shrink-0 overflow-hidden rounded-[18px] bg-black/5">
                      <Image
                        src={coverFood.image}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-base font-black">
                        {store.name}
                      </span>
                      <span className="mt-1 block text-xs text-black/40">
                        ★ {store.rating} · {store.category}
                      </span>
                      <span className="mt-2 block text-xs font-bold text-[#15995d]">
                        {distance}km · 가상 배달 {18 + ((index * 5) % 13)}분
                      </span>
                      <span className="mt-1 block text-[10px] text-black/30">
                        최소주문 {minimumOrder.toLocaleString("ko-KR")}원
                      </span>
                    </span>
                  </button>
                );
              })}
              {visibleStores.length === 0 && (
                <div className="rounded-[24px] border border-black/8 bg-white p-8 text-center text-sm font-bold text-black/35">
                  검색 결과가 없어요
                </div>
              )}
            </div>
          </div>
        )}

        {phase === "menu" && (
          <div>
            <p className="text-xs font-bold text-[#15995d]">가상 매장</p>
            <h1 className="mt-1 text-[30px] font-black tracking-[-0.05em]">
              {selectedStore.name}
            </h1>
            <p className="mt-2 text-sm text-black/40">
              ★ {selectedStore.rating} · {selectedStore.category}
            </p>
            <div className="mt-6 space-y-3">
              {menus.map((menu) => {
                const menuPrice =
                  FOOD_EXAMPLE_PRICES[menu.id] ?? DEFAULT_EXAMPLE_PRICE;
                return (
                  <button
                    key={menu.id}
                    type="button"
                    onClick={() => {
                      setMenuId(menu.id);
                      setPhase("checkout");
                    }}
                    className="flex w-full items-center gap-4 border-b border-black/8 py-4 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-black">{menu.label}</span>
                      <span className="mt-1 block text-sm text-black/40">
                        가장 많이 찾는 가상 메뉴
                      </span>
                      <span className="mt-3 block font-black tabular-nums">
                        {menuPrice.toLocaleString("ko-KR")}원
                      </span>
                    </span>
                    <span className="relative size-24 shrink-0 overflow-hidden rounded-[20px] bg-black/5">
                      <Image
                        src={menu.image}
                        alt={menu.label}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {phase === "checkout" && (
          <div className="flex min-h-[560px] flex-col">
            <div className="flex flex-1 flex-col justify-center">
              <ShoppingBag size={38} className="text-[#15995d]" />
              <p className="mt-6 text-xs font-bold tracking-[0.14em] text-[#15995d]">
                FAKE CHECKOUT
              </p>
              <h1 className="mt-2 text-[34px] font-black tracking-[-0.055em]">
                주문 직전이에요
              </h1>
              <div className="mt-7 rounded-[26px] border border-black/8 bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-black/35">{selectedStore.name}</p>
                    <p className="mt-1 text-lg font-black">{selectedMenu.label}</p>
                  </div>
                  <p className="text-xl font-black tabular-nums">
                    {selectedPrice.toLocaleString("ko-KR")}원
                  </p>
                </div>
                <div className="mt-5 border-t border-dashed border-black/10 pt-4 text-xs leading-5 text-black/40">
                  가상 주소 · 현재 위치 근처
                  <br />
                  결제수단 · 실제 결제되지 않음
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={placeFakeOrder}
              className="min-h-14 w-full rounded-full bg-[#1fc779] px-5 text-sm font-black text-[#092b1c]"
            >
              {selectedPrice.toLocaleString("ko-KR")}원 가짜 주문하기
            </button>
          </div>
        )}

        {phase === "review" && (
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#15995d]">
              PUBLIC COMMUNITY REVIEW
            </p>
            <h1 className="mt-2 text-[32px] leading-[1.18] font-black tracking-[-0.05em]">
              이 음식의 억까 포인트를
              <br />
              마음껏 써주세요
            </h1>
            <p className="mt-3 text-sm leading-6 text-black/40">
              억까 리뷰만 달아주세요. 실제 가게나 사람을 공격하는 곳이 아니라
              가상 음식에 대한 과장된 불평을 노는 커뮤니티예요.
            </p>
            <div className="mt-7 space-y-2.5">
              {reviewPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setReview(preset)}
                  className={cn(
                    "w-full rounded-[20px] border p-4 text-left text-sm font-bold leading-6",
                    review === preset
                      ? "border-[#15995d] bg-[#dff7ea]"
                      : "border-black/8 bg-white",
                  )}
                >
                  {preset}
                </button>
              ))}
            </div>
            <textarea
              value={review}
              onChange={(event) => setReview(event.target.value.slice(0, 180))}
              placeholder="예: 이 돈이면 집에서 계란프라이 열 장 먹는 게 낫겠어요"
              aria-label="공개 억까 리뷰"
              className="mt-4 min-h-28 w-full resize-none rounded-[22px] border border-black/10 bg-white p-4 text-sm font-medium outline-none placeholder:text-black/25 focus:border-[#15995d]"
            />
            <p className="mt-2 text-right text-[10px] font-bold text-black/25">
              {review.length}/180
            </p>
            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-[20px] border border-black/8 bg-white p-4">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(event) => {
                  const accepted = event.target.checked;
                  setTermsAccepted(accepted);
                  if (accepted) {
                    window.localStorage.setItem(
                      "ummchit-community-terms-v1",
                      "accepted",
                    );
                  } else {
                    window.localStorage.removeItem("ummchit-community-terms-v1");
                  }
                }}
                className="mt-1 size-4 accent-[#15995d]"
              />
              <span className="text-xs leading-5 text-black/55">
                실제 인물·가게 공격, 개인정보, 혐오·협박·성적 표현을 게시하지
                않으며, 위반 콘텐츠가 숨김 또는 삭제될 수 있음에 동의해요. {" "}
                <Link
                  href="/community-guidelines"
                  target="_blank"
                  className="font-black text-[#127c4d] underline underline-offset-2"
                >
                  커뮤니티 이용규칙
                </Link>
              </span>
            </label>
            {reviewState === "blocked" && (
              <p className="mt-2 rounded-2xl bg-[#fff0e8] px-4 py-3 text-xs font-bold leading-5 text-[#a95736]">
                개인정보, 링크 또는 공격적인 표현이 포함되어 게시할 수 없어요.
              </p>
            )}
            <button
              type="button"
              disabled={
                !review.trim() || !termsAccepted || reviewState === "sending"
              }
              onClick={publishReview}
              className="mt-5 min-h-14 w-full rounded-full bg-[#17201d] px-5 text-sm font-black text-white disabled:opacity-35"
            >
              {reviewState === "sending" ? "공개 중..." : "커뮤니티에 공개하기"}
            </button>
          </div>
        )}

        {phase === "done" && (
          <div className="flex min-h-[650px] flex-col">
            <div>
              <p className="text-xs font-black tracking-[0.12em] text-[#15995d]">
                {fakeDeliveryStageLabel(currentStage)}
              </p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <h1 className="text-[34px] leading-none font-black tracking-[-0.055em]">
                  {currentStage === "arrived"
                    ? "가상 배달 도착"
                    : `약 ${currentRemainingMinutes}분 뒤 도착`}
                </h1>
                <span className="shrink-0 rounded-full bg-[#dff7ea] px-3 py-1.5 text-[10px] font-black text-[#127c4d]">
                  {currentStage === "arrived" ? "도착 완료" : "가상 배달 중"}
                </span>
              </div>
              <p className="mt-3 text-sm text-black/40">
                {currentStage === "placed"
                  ? "가게에서 주문을 확인하고 있어요"
                  : currentStage === "cooking"
                    ? "따뜻하게 조리하고 있어요"
                    : currentStage === "arrived"
                      ? "문 앞에 가상 음식을 두었어요"
                      : "라이더 위치가 실시간으로 움직이고 있어요"}
              </p>

              <div className="relative mt-6 h-[270px] overflow-hidden rounded-[28px] border border-black/8 bg-[#e4e8df]">
                <span className="absolute -left-8 top-8 h-10 w-[125%] rotate-[16deg] bg-white/80 shadow-[0_0_0_1px_rgba(0,0,0,.04)]" />
                <span className="absolute -left-10 bottom-11 h-12 w-[125%] -rotate-[12deg] bg-white/75 shadow-[0_0_0_1px_rgba(0,0,0,.04)]" />
                <span className="absolute left-[32%] -top-10 h-[140%] w-9 rotate-[7deg] bg-white/65" />
                <span className="absolute left-5 top-5 h-12 w-16 rounded-lg bg-[#cbd4c6]" />
                <span className="absolute right-8 top-8 h-16 w-20 rounded-xl bg-[#d2d8cb]" />
                <span className="absolute bottom-5 left-16 h-14 w-24 rounded-xl bg-[#cad2c5]" />
                <span className="absolute bottom-7 right-5 h-12 w-16 rounded-lg bg-[#d5dacd]" />
                <svg
                  viewBox="0 0 360 270"
                  className="absolute inset-0 size-full"
                  aria-hidden="true"
                >
                  <path
                    d="M65 208 C98 165 118 194 151 145 S220 108 292 63"
                    fill="none"
                    stroke="#1fc779"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray="11 9"
                  />
                </svg>
                <div className="absolute bottom-[33px] left-[43px] flex flex-col items-center">
                  <span className="flex size-11 items-center justify-center rounded-full border-4 border-white bg-[#17201d] text-lg text-white shadow-lg">
                    ⌂
                  </span>
                  <span className="mt-1 rounded-full bg-white px-2 py-1 text-[9px] font-black shadow-sm">
                    도착지
                  </span>
                </div>
                <motion.div
                  animate={
                    reduceMotion
                      ? undefined
                      : { x: [0, 8, 0], y: [0, -5, 0] }
                  }
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute right-[48px] top-[35px] flex flex-col items-center"
                >
                  <span className="flex size-12 items-center justify-center rounded-full border-4 border-white bg-[#1fc779] text-xl shadow-lg">
                    {currentStage === "arrived" ? "✓" : "🛵"}
                  </span>
                  <span className="mt-1 rounded-full bg-[#17201d] px-2 py-1 text-[9px] font-black text-white shadow-sm">
                    라이더
                  </span>
                </motion.div>
              </div>

              <div className="mt-4 rounded-[22px] border border-black/8 bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-black">{selectedStore.name}</p>
                    <p className="mt-1 truncate text-xs text-black/35">
                      {selectedMenu.label} · 가상 주문번호 F-{String(deliveryMinutes).padStart(2, "0")}27
                    </p>
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#dff7ea]">
                    <ShoppingBag size={18} className="text-[#15995d]" />
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPhase("review")}
              className="mt-6 min-h-14 w-full rounded-full bg-[#17201d] px-5 text-sm font-black text-white"
            >
              기다리면서 억까 리뷰 쓰기
            </button>
            <button
              type="button"
              onClick={() => setPhase("stores")}
              className="mt-2 min-h-11 text-sm font-bold text-black/40"
            >
              배달앱 메인으로
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
