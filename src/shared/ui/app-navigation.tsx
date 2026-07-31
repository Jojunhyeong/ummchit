"use client";

import { motion } from "framer-motion";
import { BarChart3, Home, Settings, ShoppingBag, X } from "lucide-react";

import { cn } from "@/shared/lib/cn";

export type Tab = "today" | "fake" | "history" | "settings";

export function ImmersiveHeader({
  progress,
  onClose,
  onHungry,
}: {
  progress: number;
  onClose: () => void;
  onHungry: () => void;
}) {
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-5 pt-[max(18px,env(safe-area-inset-top))]">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="미션 종료"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#17202c]/75 text-white shadow-lg backdrop-blur-xl"
        >
          <X size={19} />
        </button>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/15 backdrop-blur-sm">
          <motion.div
            className="h-full rounded-full bg-white"
            animate={{ width: `${Math.max(0, Math.min(1, progress)) * 100}%` }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </div>
        <button
          type="button"
          onClick={onHungry}
          className="min-h-10 rounded-full bg-[#17202c]/75 px-3 text-[10px] font-black text-white backdrop-blur-xl"
        >
          진짜 배고파요
        </button>
      </div>
    </header>
  );
}

export function SessionHeader({
  progress,
  onClose,
  onHungry,
  onOkay,
}: {
  progress: number;
  onClose: () => void;
  onHungry: () => void;
  onOkay: () => void;
}) {
  return (
    <header className="px-5 pb-7 pt-[max(20px,env(safe-area-inset-top))]">
      <div className="relative mb-5 flex items-center justify-between">
        <button
          onClick={onClose}
          aria-label="세션 닫기"
          className="flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/5"
        >
          <X size={20} />
        </button>
        <div className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm font-bold">
          <LogoMark small />
          음칫!
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onHungry}
            className="min-h-10 rounded-full bg-[#efb08d] px-3 text-[10px] font-black text-[#2b211c]"
          >
            진짜 배고파요
          </button>
          <button
            type="button"
            onClick={onOkay}
            className="min-h-10 rounded-full border border-white/12 bg-white/5 px-3 text-[10px] font-extrabold text-white/75"
          >
            이제 괜찮아요
          </button>
        </div>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-[var(--border)]">
        <motion.div
          className="h-full rounded-full bg-[var(--primary)]"
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </header>
  );
}

export function BottomNav({
  tab,
  onChange,
}: {
  tab: Tab;
  onChange: (tab: Tab) => void;
}) {
  const items = [
    { id: "today" as const, label: "오늘", icon: Home },
    { id: "fake" as const, label: "페이크잇츠", icon: ShoppingBag },
    { id: "history" as const, label: "기록", icon: BarChart3 },
    { id: "settings" as const, label: "설정", icon: Settings },
  ];

  return (
    <nav className="safe-bottom fixed inset-x-4 bottom-3 z-30 mx-auto flex w-[calc(100%-2rem)] max-w-[520px] justify-around rounded-[24px] border border-white/12 bg-[#211d1b]/94 px-5 pt-1.5 shadow-[0_14px_45px_rgba(0,0,0,.35)] backdrop-blur-xl">
      {items.map((item) => {
        const Icon = item.icon;
        const active = tab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex min-h-14 min-w-16 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-bold",
              active
                ? "text-[var(--primary)] after:absolute after:bottom-0 after:h-1 after:w-5 after:rounded-full after:bg-[var(--primary)]"
                : "text-[#8f8580]",
            )}
          >
            <Icon size={21} strokeWidth={active ? 2.5 : 1.8} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

export function LogoMark({ small = false }: { small?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex rotate-[-5deg] items-center justify-center rounded-[42%_58%_46%_54%] bg-[var(--primary)] text-[#2b211c] shadow-[0_4px_0_rgba(0,0,0,.22)]",
        small ? "size-7" : "size-11",
      )}
      aria-hidden
    >
      <span className={cn("font-black", small ? "text-xs" : "text-xl")}>음</span>
    </span>
  );
}
