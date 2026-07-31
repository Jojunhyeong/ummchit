"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { Button } from "@/shared/ui/button";
import { FakeDeliveryTop3 } from "@/features/fake-delivery/ui/fake-delivery-community";
import { FOOD_NUTRITION } from "@/entities/food/model/nutrition";
import type { SessionRecord } from "@/entities/session/model/types";
import { estimatedEnergy, formatToday, isCurrentMonth, isThisWeek } from "@/features/craving-session/model/session-config";
import { cn } from "@/shared/lib/cn";
import { LogoMark } from "@/shared/ui/app-navigation";

export function TodayView({
  records,
  allRecords,
  monthlyBudget,
  onMonthlyBudget,
  onStart,
  onFakeDelivery,
  onHistory,
}: {
  records: SessionRecord[];
  allRecords: SessionRecord[];
  monthlyBudget?: number;
  onMonthlyBudget: (amount: number) => void;
  onStart: () => void;
  onFakeDelivery: () => void;
  onHistory: () => void;
}) {
  const [budgetInput, setBudgetInput] = useState(
    monthlyBudget ? String(monthlyBudget) : "",
  );
  const [editingBudget, setEditingBudget] = useState(!monthlyBudget);
  const monthlyRecords = allRecords.filter((record) =>
    isCurrentMonth(record.createdAt),
  );
  const monthlySpent = monthlyRecords.reduce(
    (sum, record) => sum + (record.orderAmount ?? 0),
    0,
  );
  const monthlyAvoided = monthlyRecords.reduce(
    (sum, record) => sum + (record.avoidedAmount ?? 0),
    0,
  );
  const budgetDifference = (monthlyBudget ?? 0) - monthlySpent;
  const won = new Intl.NumberFormat("ko-KR");

  return (
    <div className="px-5 pb-8 pt-[max(32px,env(safe-area-inset-top))]">
      <header className="mb-10 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">
            {formatToday()} · UMMCHIT
          </p>
          <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.055em]">
            오늘, 잠깐 멈춤
          </h1>
        </div>
        <LogoMark />
      </header>

      <section className="paper-noise relative overflow-hidden rounded-[38px] border border-white/12 bg-[linear-gradient(150deg,#3a302b_0%,#211c19_75%)] p-6 shadow-[0_24px_70px_rgba(0,0,0,.22)]">
        <span className="absolute -right-10 top-12 size-40 rounded-full border-[28px] border-white/5" />
        <span className="absolute right-7 top-7 rotate-12 text-3xl text-[#e8af8d]" aria-hidden>
          ✦
        </span>
        <div className="relative mb-16 flex items-start justify-between">
          <span className="text-[11px] font-bold tracking-[0.14em] text-[#d5b7a4]">
            RANDOM IMMERSIVE SCENES
          </span>
          <span className="rotate-3 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-xs font-bold text-white/70">
            배고프면 바로 먹기
          </span>
        </div>
        <h2 className="friendly-title relative text-[34px] leading-[1.18] font-extrabold tracking-[-0.055em]">
          자꾸 생각나는 음식,
          <br />
          잠깐 같이 볼까?
        </h2>
        <p className="relative mt-4 text-[15px] leading-6 text-white/55">
          매번 다른 순서로 음식 생각의 흐름을 잠깐 바꿔볼게요.
        </p>
        <Button className="relative mt-8 w-full bg-[#f5eee9] text-[#2a211d] shadow-none hover:bg-white" onClick={onStart}>
          음칫, 잠깐 멈춰보기
          <ArrowRight size={18} />
        </Button>
      </section>

      <button
        type="button"
        onClick={onFakeDelivery}
        className="paper-noise relative mt-5 w-full overflow-hidden rounded-[30px] border border-[#50db91]/25 bg-[linear-gradient(135deg,#17382a,#20241f)] p-5 text-left shadow-[0_18px_50px_rgba(0,0,0,.18)]"
      >
        <span className="absolute -right-6 -top-8 size-28 rounded-full bg-[#1fc779]/12" />
        <span className="relative flex items-center justify-between">
          <span>
            <span className="block text-[10px] font-black tracking-[0.16em] text-[#67dfa0]">
              FAKE DELIVERY COMMUNITY
            </span>
            <span className="mt-2 block text-[22px] font-black tracking-[-0.04em]">
              페이크잇츠
            </span>
            <span className="mt-1 block text-xs leading-5 text-white/45">
              주문은 가짜로, 아쉬운 후기는 함께 봐요
            </span>
          </span>
          <span className="flex size-12 items-center justify-center rounded-2xl bg-[#1fc779] text-[#0d2d1e]">
            <ShoppingBag size={23} />
          </span>
        </span>
      </button>

      <FakeDeliveryTop3 onOpen={onFakeDelivery} />

      <section className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#cdb8aa]">
              MONTHLY FOOD MONEY
            </p>
            <h2 className="mt-1 text-xl font-extrabold">이번 달 식비</h2>
          </div>
          {monthlyBudget && !editingBudget && (
            <button
              type="button"
              onClick={() => setEditingBudget(true)}
              className="min-h-10 px-2 text-xs font-bold text-[var(--muted)]"
            >
              예산 수정
            </button>
          )}
        </div>

        {editingBudget ? (
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-bold">이번 달 식비 예산을 입력해주세요</p>
            <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
              기록한 주문 금액과 비교해서 남은 금액을 보여드려요.
            </p>
            <div className="mt-4 flex gap-2">
              <div className="flex min-h-13 flex-1 items-center rounded-2xl border border-white/10 bg-black/20 px-4">
                <input
                  inputMode="numeric"
                  value={budgetInput}
                  onChange={(event) =>
                    setBudgetInput(event.target.value.replace(/\D/g, "").slice(0, 8))
                  }
                  placeholder="예: 400000"
                  aria-label="이번 달 식비 예산"
                  className="min-w-0 flex-1 bg-transparent text-lg font-extrabold text-white outline-none placeholder:text-white/20"
                />
                <span className="text-sm font-bold text-white/35">원</span>
              </div>
              <button
                type="button"
                disabled={Number(budgetInput) < 10000}
                onClick={() => {
                  onMonthlyBudget(Number(budgetInput));
                  setEditingBudget(false);
                }}
                className="min-w-20 rounded-2xl bg-[#f0b28e] px-4 text-sm font-extrabold text-[#2b211c] disabled:opacity-35"
              >
                저장
              </button>
            </div>
            <div className="mt-3 flex gap-2">
              {[300000, 400000, 500000].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setBudgetInput(String(amount))}
                  className="min-h-9 flex-1 rounded-full border border-white/10 bg-white/5 text-xs font-bold text-white/55"
                >
                  {amount / 10000}만 원
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#272220]">
            <div className="grid grid-cols-2 gap-px bg-white/10">
              <div className="bg-[#272220] p-5">
                <p className="text-xs text-[var(--muted)]">이번 달 주문</p>
                <p className="mt-2 text-2xl font-extrabold tabular-nums">
                  {won.format(monthlySpent)}원
                </p>
              </div>
              <div className="bg-[#272220] p-5">
                <p className="text-xs text-[var(--muted)]">
                  {budgetDifference >= 0 ? "남은 예산" : "예산 초과"}
                </p>
                <p
                  className={cn(
                    "mt-2 text-2xl font-extrabold tabular-nums",
                    budgetDifference >= 0 ? "text-[#9fd0b0]" : "text-[#f29b91]",
                  )}
                >
                  {won.format(Math.abs(budgetDifference))}원
                </p>
              </div>
            </div>
            <div className="border-t border-white/10 bg-[linear-gradient(135deg,rgba(240,178,142,.13),rgba(255,255,255,.03))] p-5">
              <p className="text-xs font-bold tracking-[0.12em] text-[#d6b09a]">
                주문을 미룬 추정 금액
              </p>
              <p className="mt-2 text-[34px] font-black tracking-[-0.055em] text-[#f0b28e] tabular-nums">
                {won.format(monthlyAvoided)}원
              </p>
              <p className="mt-1 text-xs text-white/35">
                ‘이제 괜찮아요’로 끝난 음식의 앱 예시 금액 합계
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">오늘의 작은 기록</h2>
          <button
            onClick={onHistory}
            className="min-h-11 px-2 text-sm font-semibold text-[var(--primary)]"
          >
            전체 보기
          </button>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
          <p className="text-3xl font-extrabold text-[#f0b28e]">{records.length}번</p>
          <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
            오늘 잠깐 멈춰봤어요
          </p>
        </div>
      </section>

      <EnergyReferenceSection
        todayRecords={records}
        allRecords={allRecords}
      />
    </div>
  );
}

export function EnergyReferenceSection({
  todayRecords,
  allRecords,
}: {
  todayRecords: SessionRecord[];
  allRecords: SessionRecord[];
}) {
  const today = estimatedEnergy(todayRecords);
  const week = estimatedEnergy(
    allRecords.filter((record) => isThisWeek(record.createdAt)),
  );
  const todayItems = todayRecords.flatMap((record) => {
    if (record.outcome !== "passed") return [];
    const nutrition = FOOD_NUTRITION[record.foodId];
    if (!nutrition) return [];
    return [
      {
        id: record.id,
        label: record.foodLabel,
        calories: Math.round(
          (nutrition.calories[0] + nutrition.calories[1]) / 2,
        ),
      },
    ];
  });
  const number = new Intl.NumberFormat("ko-KR");

  return (
    <section className="mt-7">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="text-lg font-extrabold">오늘 미룬 예상 칼로리</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            ‘이제 괜찮아요’로 마친 기록 기준
          </p>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-[#d7b6a1]">
          참고용 추정
        </span>
      </div>

      <div className="paper-noise overflow-hidden rounded-[30px] border border-white/10 bg-[#272220]">
        <div className="grid grid-cols-2 gap-px bg-white/10">
          <div className="bg-[#272220] p-5">
            <p className="text-xs font-semibold text-[var(--muted)]">오늘</p>
            <p className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[#f0b28e] tabular-nums">
              {today.total > 0 ? `약 ${number.format(today.total)}` : "—"}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[var(--muted)]">
              kcal · {today.count}건
            </p>
          </div>
          <div className="bg-[#272220] p-5">
            <p className="text-xs font-semibold text-[var(--muted)]">이번 주</p>
            <p className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[#f0b28e] tabular-nums">
              {week.total > 0 ? `약 ${number.format(week.total)}` : "—"}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[var(--muted)]">
              kcal · {week.count}건
            </p>
          </div>
        </div>

        {todayItems.length > 0 ? (
          <div className="space-y-2 border-t border-white/10 bg-black/10 p-4">
            {todayItems.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
              >
                <p className="text-sm font-bold">{item.label} 주문 미룸</p>
                <p className="text-sm font-extrabold text-[#f0b28e] tabular-nums">
                  약 {number.format(item.calories)} kcal
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="border-t border-white/10 bg-black/10 px-5 py-4 text-center text-xs text-[var(--muted)]">
            완료 기록이 생기면 음식별 추정치가 여기에 보여요.
          </p>
        )}
      </div>

      <p className="mt-3 px-1 text-[11px] leading-5 text-[var(--muted)]">
        대표 1인분의 중간값이며 실제 주문량·조리법·이후 섭취는 반영하지
        않아요. 실제로 절약된 열량을 의미하지 않습니다.
      </p>
    </section>
  );
}
