"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";

import { cn } from "@/shared/lib/cn";

export function SettingsView({
  quietMode,
  reducedMotion,
  hapticsEnabled,
  onQuietMode,
  onReducedMotion,
  onHaptics,
  onClear,
}: {
  quietMode: boolean;
  reducedMotion: boolean;
  hapticsEnabled: boolean;
  onQuietMode: (enabled: boolean) => void;
  onReducedMotion: (enabled: boolean) => void;
  onHaptics: (enabled: boolean) => void;
  onClear: () => void;
}) {
  const [infoPage, setInfoPage] = useState<"safety" | "privacy" | null>(null);

  if (infoPage) {
    return (
      <SettingsInfoView
        page={infoPage}
        onBack={() => setInfoPage(null)}
      />
    );
  }

  return (
    <div className="px-5 pb-8 pt-[max(32px,env(safe-area-inset-top))]">
      <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">PREFERENCES</p>
      <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.055em]">
        내게 편한 방식
      </h1>

      <section className="mt-7">
        <h2 className="mb-3 px-1 text-sm font-semibold text-[var(--muted)]">
          경험과 접근성
        </h2>
        <div className="surface-card overflow-hidden rounded-[28px_28px_12px_28px]">
          <SettingToggle
            title="조용한 모드"
            body="음식 이미지 없이 호흡 원만 표시해요."
            checked={quietMode}
            onChange={onQuietMode}
          />
          <SettingToggle
            title="모션 줄이기"
            body="확대와 화면 이동 애니메이션을 최소화해요."
            checked={reducedMotion}
            onChange={onReducedMotion}
          />
          <SettingToggle
            title="가벼운 진동"
            body="단계가 바뀔 때 짧은 햅틱을 사용해요."
            checked={hapticsEnabled}
            onChange={onHaptics}
            last
          />
        </div>
      </section>

      <section className="mt-7">
        <h2 className="mb-3 px-1 text-sm font-semibold text-[var(--muted)]">
          안전과 데이터
        </h2>
        <div className="surface-card overflow-hidden rounded-[28px_28px_12px_28px]">
          <SettingsRow
            title="음칫의 안전 원칙"
            onClick={() => setInfoPage("safety")}
          />
          <SettingsRow
            title="개인정보 처리 안내"
            onClick={() => setInfoPage("privacy")}
          />
          <a
            href="/community-guidelines"
            className="flex min-h-16 w-full items-center border-b border-[var(--border)] px-5 text-left"
          >
            <span className="flex-1 text-sm font-semibold">
              페이크잇츠 커뮤니티 이용규칙
            </span>
            <ChevronRight size={18} className="text-[#9aa19c]" />
          </a>
          <button
            onClick={() => {
              if (window.confirm("이 기기에 저장된 모든 기록을 삭제할까요?")) {
                onClear();
              }
            }}
            className="flex min-h-16 w-full items-center px-5 text-left text-sm font-semibold text-[#ef8f86]"
          >
            모든 기록 삭제
          </button>
        </div>
      </section>

      <div className="paper-noise mt-7 rounded-[28px] border border-white/10 bg-white/5 p-5">
        <p className="font-bold text-[#efb08d]">기억해 주세요</p>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          음칫은 의료 서비스가 아니며 식사를 대신하지 않아요. 반복적인 폭식,
          구토 또는 극단적인 제한으로 어려움이 있다면 전문가의 도움을 받아보세요.
        </p>
      </div>

      <p className="mt-7 text-center text-xs text-[#9aa19c]">
        음칫 MVP 0.1.0 · 로컬 우선 저장
      </p>
    </div>
  );
}

function SettingsInfoView({
  page,
  onBack,
}: {
  page: "safety" | "privacy";
  onBack: () => void;
}) {
  const isSafety = page === "safety";

  return (
    <div className="px-5 pb-10 pt-[max(24px,env(safe-area-inset-top))]">
      <button
        type="button"
        onClick={onBack}
        className="flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--muted)]"
      >
        <span aria-hidden>←</span>
        설정으로
      </button>

      <p className="mt-5 text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">
        {isSafety ? "SAFETY PRINCIPLES" : "PRIVACY NOTICE"}
      </p>
      <h1 className="mt-2 text-[34px] leading-[1.18] font-extrabold tracking-[-0.055em]">
        {isSafety ? "음칫의 안전 원칙" : "개인정보 처리 안내"}
      </h1>
      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
        {isSafety
          ? "음식과 내 몸을 벌주지 않고, 잠깐 생각할 틈만 만드는 것이 음칫의 기준이에요."
          : "음칫에서 어떤 정보가 기기와 서버에 저장되고 공개되는지 알려드려요."}
      </p>

      {isSafety ? <SafetyPrinciples /> : <PrivacyNotice />}

      <p className="mt-7 text-center text-[11px] text-white/30">
        마지막 업데이트 · 2026년 8월 1일
      </p>
    </div>
  );
}

function SafetyPrinciples() {
  const principles = [
    {
      number: "01",
      title: "배고프면 먹는 것이 우선이에요",
      body: "음칫은 정상적인 식사나 배고픔을 참게 하는 앱이 아니에요. 몸이 배고프거나 어지럽고 기운이 없다면 미션보다 식사를 먼저 선택하세요.",
    },
    {
      number: "02",
      title: "먹는 선택을 실패로 표시하지 않아요",
      body: "먹기, 미루기, 아직 모르겠다는 선택을 성공과 실패로 평가하지 않아요. 기록은 나를 이해하기 위한 참고일 뿐이에요.",
    },
    {
      number: "03",
      title: "칼로리와 운동량은 참고용이에요",
      body: "표시되는 열량·가격·활동 시간은 대표값을 이용한 추정치예요. 먹은 음식을 운동으로 반드시 상쇄해야 한다는 뜻이 아니에요.",
    },
    {
      number: "04",
      title: "의료 서비스가 아니에요",
      body: "음칫은 진단, 치료, 영양 처방을 제공하지 않아요. 폭식, 구토, 극단적인 음식 제한이나 신체 증상이 반복되면 앱 대신 의료 전문가의 도움을 받아주세요.",
    },
    {
      number: "05",
      title: "페이크잇츠는 전부 가상이에요",
      body: "가게, 주문, 배달 위치, 라이더와 결제 화면은 모두 연출이며 실제 주문이나 결제는 일어나지 않아요. 실제 가게나 사람을 리뷰 대상으로 삼지 마세요.",
    },
    {
      number: "06",
      title: "커뮤니티에서 사람을 공격하지 않아요",
      body: "억까 리뷰는 가상 음식에 대한 놀이예요. 개인정보, 혐오 표현, 협박, 성적 표현, 자해 조장 또는 실제 인물을 겨냥한 내용은 작성하지 마세요.",
    },
  ];

  return (
    <div className="mt-7 space-y-3">
      {principles.map((item) => (
        <section
          key={item.number}
          className="rounded-[26px] border border-white/10 bg-white/5 p-5"
        >
          <p className="text-[10px] font-black tracking-[0.14em] text-[#efb08d]">
            PRINCIPLE {item.number}
          </p>
          <h2 className="mt-2 text-lg font-extrabold">{item.title}</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            {item.body}
          </p>
        </section>
      ))}
      <div className="rounded-[26px] border border-[#ef8f86]/20 bg-[#ef8f86]/8 p-5">
        <p className="font-extrabold text-[#ef9d94]">지금 즉시 위험하다면</p>
        <p className="mt-2 text-sm leading-6 text-white/55">
          앱 사용을 멈추고 가까운 사람, 지역 응급실 또는 긴급 구조기관에 바로
          도움을 요청하세요.
        </p>
      </div>
    </div>
  );
}

function PrivacyNotice() {
  const sections = [
    {
      title: "기기에 저장되는 정보",
      body: "접근성 설정, 월 식비 예산, 세션 기록은 먼저 현재 기기에 저장돼요. 브라우저 저장 공간을 지우거나 ‘모든 기록 삭제’를 누르면 이 기기의 기록이 삭제돼요.",
    },
    {
      title: "서버에 전송되는 정보",
      body: "익명 사용자 식별자, 음식 선택과 세션 결과, 주문·절약 금액, 음식 추가 요청, 페이크잇츠 리뷰와 반응이 서비스 운영을 위해 Supabase 서버에 전송될 수 있어요.",
    },
    {
      title: "공개되는 정보",
      body: "페이크잇츠에 게시한 닉네임, 가상 가게와 메뉴, 리뷰 내용, 억까 인정 수는 다른 사용자에게 공개돼요. 이름, 연락처, 주소 등 개인정보를 리뷰에 쓰지 마세요.",
    },
    {
      title: "위치 정보",
      body: "위치 권한을 허용하면 가상 가게의 거리와 순서를 만드는 동안에만 사용해요. 정확한 좌표를 저장하거나 음칫 서버로 전송하지 않아요.",
    },
    {
      title: "로그인과 쿠키",
      body: "별도 회원가입 없이 익명 계정을 만들고 로그인 상태를 유지하기 위한 인증 쿠키를 사용해요. 이 식별자는 세션과 커뮤니티 반응의 중복을 구분하는 데 사용돼요.",
    },
    {
      title: "보관과 삭제",
      body: "기기 기록은 사용자가 삭제할 때까지 보관돼요. ‘모든 기록 삭제’는 현재 기기의 기록을 지우는 기능이며, 서버에 동기화된 정보와 공개 리뷰까지 함께 삭제하는 기능은 아직 제공하지 않아요.",
    },
    {
      title: "외부 서비스",
      body: "인증과 데이터 저장을 위해 Supabase를 사용해요. 음칫은 위치 좌표를 광고 사업자에게 제공하거나 맞춤 광고를 위해 사용하지 않아요.",
    },
  ];

  return (
    <div className="mt-7 overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
      {sections.map((item) => (
        <section
          key={item.title}
          className="border-b border-white/10 p-5 last:border-b-0"
        >
          <h2 className="text-base font-extrabold">{item.title}</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            {item.body}
          </p>
        </section>
      ))}
    </div>
  );
}

function SettingToggle({
  title,
  body,
  checked,
  onChange,
  last = false,
}: {
  title: string;
  body: string;
  checked: boolean;
  onChange: (enabled: boolean) => void;
  last?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex min-h-20 items-center gap-4 px-5 py-4",
        !last && "border-b border-[var(--border)]",
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{body}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-8 w-13 shrink-0 rounded-full transition-colors",
          checked ? "bg-[var(--primary)]" : "bg-white/15",
        )}
      >
        <span
          className={cn(
            "absolute left-1 top-1 size-6 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}

function SettingsRow({
  title,
  onClick,
}: {
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-16 w-full items-center border-b border-[var(--border)] px-5 text-left"
    >
      <span className="flex-1 text-sm font-semibold">{title}</span>
      <ChevronRight size={18} className="text-[#9aa19c]" />
    </button>
  );
}
