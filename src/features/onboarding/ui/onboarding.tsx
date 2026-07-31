"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles, Wind } from "lucide-react";
import { useState } from "react";

import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { LogoMark } from "@/shared/ui/app-navigation";

export function Onboarding({
  onComplete,
  reduceMotion,
}: {
  onComplete: () => void;
  reduceMotion: boolean;
}) {
  const [page, setPage] = useState(0);
  const pages = [
    {
      kicker: "반가워요, 음칫이에요",
      title: "먹고 싶은 마음에\n잠깐 여유를 줄게요",
      body: "갑자기 음식이 떠오르는 순간, 혼자 참는 대신 90초만 같이 있어봐요.",
      icon: Sparkles,
      color: "bg-[linear-gradient(145deg,#49372f,#211b18)]",
    },
    {
      kicker: "이건 꼭 약속할게요",
      title: "배고프면,\n당연히 먹어야 해요",
      body: "음칫은 식사를 막는 앱이 아니에요. 몸이 보내는 배고픔은 놓치지 않도록 알려드릴게요.",
      icon: Heart,
      color: "bg-[linear-gradient(145deg,#51432d,#211c17)]",
    },
    {
      kicker: "결정은 언제나 내 몫",
      title: "조금 쉬었다가,\n내가 고를게요",
      body: "낯선 색, 느린 호흡, 물 한 모금. 작은 틈 뒤에도 먹고 싶다면 편안하게 먹어요.",
      icon: Wind,
      color: "bg-[linear-gradient(145deg,#3d354c,#1e1a22)]",
    },
  ];
  const item = pages[page];
  const Icon = item.icon;

  return (
    <main className="app-shell dark-shell flex min-h-[100dvh] flex-col overflow-x-hidden overflow-y-auto px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(24px,env(safe-area-inset-top))]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-lg font-bold">
          <LogoMark />
          음칫!
        </div>
        {page < pages.length - 1 && (
          <button
            onClick={onComplete}
            className="min-h-11 px-2 text-sm font-medium text-[var(--muted)]"
          >
            건너뛰기
          </button>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-start py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="w-full min-w-0"
            initial={reduceMotion ? false : { opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -14 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className={cn(
                "paper-noise relative mb-7 flex h-[min(36dvh,330px)] w-full items-center justify-center overflow-hidden rounded-[40px] border border-white/10",
                item.color,
              )}
            >
              <span className="absolute left-6 top-6 rotate-[-4deg] rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-xs font-bold text-white/70">
                90 sec pause
              </span>
              <span className="absolute right-5 top-12 text-4xl" aria-hidden>
                ✦
              </span>
              <span className="absolute bottom-8 left-8 text-3xl" aria-hidden>
                ◡̈
              </span>
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { scale: [0.92, 1.08, 0.92], opacity: [0.8, 1, 0.8] }
                }
                transition={{ duration: 7, repeat: Infinity }}
                className="flex size-36 items-center justify-center rounded-[45%_55%_42%_58%] border border-white/10 bg-white/8"
              >
                <Icon size={50} strokeWidth={1.8} className="text-[#efb08d]" />
              </motion.div>
            </div>
            <p className="eyebrow mb-3 text-[var(--primary)]">
              {item.kicker}
            </p>
            <h1 className="friendly-title whitespace-pre-line text-[33px] leading-[1.22] font-extrabold tracking-[-0.045em]">
              {item.title}
            </h1>
            <p className="mt-5 max-w-md text-[16px] leading-7 text-[var(--muted)]">
              {item.body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div>
        <div className="mb-5 flex gap-2" aria-label={`${page + 1} / 3`}>
          {pages.map((_, index) => (
            <div
              key={index}
              className={cn(
                "h-1.5 rounded-full transition-all",
                index === page
                  ? "w-8 bg-[var(--primary)]"
                  : "w-2 bg-[var(--border)]",
              )}
            />
          ))}
        </div>
        <Button
          className="w-full"
          onClick={() =>
            page === pages.length - 1 ? onComplete() : setPage(page + 1)
          }
        >
          {page === pages.length - 1 ? "좋아, 시작해볼래" : "다음 이야기"}
          <ArrowRight size={18} />
        </Button>
        <p className="mt-4 text-center text-xs leading-5 text-[var(--muted)]">
          음칫은 의료 서비스나 섭식장애 치료를 대신하지 않아요
        </p>
      </div>
    </main>
  );
}
