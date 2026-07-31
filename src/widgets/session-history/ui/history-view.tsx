"use client";

import Image from "next/image";
import { BarChart3 } from "lucide-react";

import { FOOD_IMAGES } from "@/entities/food/model/catalog";
import type { SessionRecord } from "@/entities/session/model/types";

export function HistoryView({ records }: { records: SessionRecord[] }) {
  const foodCounts = new Map<string, number>();
  const hourCounts = new Map<number, number>();
  const dayCounts = new Map<number, number>();
  records.forEach((record) => {
    foodCounts.set(record.foodLabel, (foodCounts.get(record.foodLabel) ?? 0) + 1);
    const createdAt = new Date(record.createdAt);
    hourCounts.set(createdAt.getHours(), (hourCounts.get(createdAt.getHours()) ?? 0) + 1);
    dayCounts.set(createdAt.getDay(), (dayCounts.get(createdAt.getDay()) ?? 0) + 1);
  });
  const topFood = [...foodCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const topHour = [...hourCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const topDay = [...dayCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const dayLabels = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

  return (
    <div className="px-5 pb-8 pt-[max(32px,env(safe-area-inset-top))]">
      <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">HISTORY</p>
          <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.055em]">
            나를 알아가는 중
          </h1>

      <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-5">
        <p className="text-3xl font-extrabold text-[#f0b28e]">{records.length}번</p>
        <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
          지금까지 잠깐 멈춰봤어요
        </p>
      </div>

      <section className="mt-6">
        <div className="mb-3">
          <p className="text-[10px] font-black tracking-[0.15em] text-[#cdb8aa]">
            CRAVING PATTERN
          </p>
          <h2 className="mt-1 text-xl font-extrabold">나의 충동 패턴</h2>
        </div>
        {records.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 rounded-[26px] border border-white/10 bg-[linear-gradient(135deg,rgba(240,178,142,.15),rgba(255,255,255,.04))] p-5">
              <p className="text-xs font-bold text-[#d7b6a1]">가장 자주 생각난 음식</p>
              <p className="mt-2 text-[28px] font-black text-[#f0b28e]">
                {topFood?.[0] ?? "—"}
              </p>
              <p className="mt-1 text-xs text-white/35">최근 기록 중 {topFood?.[1] ?? 0}번</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] text-[var(--muted)]">자주 찾은 시간</p>
              <p className="mt-2 text-lg font-black">
                {topHour ? `${topHour[0]}시대` : "—"}
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] text-[var(--muted)]">자주 찾은 요일</p>
              <p className="mt-2 text-lg font-black">
                {topDay ? dayLabels[topDay[0]] : "—"}
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 text-sm text-[var(--muted)]">
            기록이 쌓이면 음식·시간·요일 패턴을 보여드려요.
          </div>
        )}
      </section>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-bold">최근 세션</h2>
        <span className="text-xs text-[var(--muted)]">최근 100개까지 저장</span>
      </div>

      {records.length === 0 ? (
        <div className="mt-4 rounded-[28px] border border-dashed border-white/15 bg-white/3 p-8 text-center">
          <BarChart3 className="mx-auto text-[#9aa19c]" size={28} />
          <p className="mt-4 font-semibold">아직 기록이 없어요</p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            첫 90초를 시작하면 여기에 변화가 기록돼요.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {records.map((record) => (
            <article
              key={record.id}
              className="surface-card flex items-center gap-4 rounded-[26px_26px_10px_26px] p-4"
            >
              <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[var(--surface-subtle)] text-2xl">
                {FOOD_IMAGES[record.foodId] ? (
                  <Image
                    src={FOOD_IMAGES[record.foodId] as string}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  "🍽️"
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-bold">{record.foodLabel}</h3>
                  {record.context && (
                    <span className="shrink-0 rounded-full bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-[#efb08d]">
                      {record.context}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {new Intl.DateTimeFormat("ko-KR", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }).format(new Date(record.createdAt))}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-[var(--muted)]">
                  {record.outcome === "passed"
                    ? "지나갔어요"
                    : record.outcome === "eat"
                      ? "먹기로 했어요"
                      : "더 지켜봤어요"}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-5 text-[var(--muted)]">
        먹기로 한 세션도 똑같이 소중한 기록이에요. 음칫은 식사를 성공이나
        실패로 평가하지 않아요.
      </div>
    </div>
  );
}
