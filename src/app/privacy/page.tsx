import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보 처리 안내 | 음칫",
  description: "음칫의 개인정보 수집, 이용, 공개 및 삭제 기준입니다.",
};

const sections = [
  [
    "기기에 저장되는 정보",
    "접근성 설정, 월 식비 예산, 세션 기록은 먼저 현재 기기에 저장됩니다. 브라우저 저장 공간을 지우거나 앱의 ‘모든 기록 삭제’를 누르면 이 기기의 기록이 삭제됩니다.",
  ],
  [
    "서버에 전송되는 정보",
    "익명 사용자 식별자, 음식 선택과 세션 결과, 주문·절약 금액, 음식 추가 요청, 페이크잇츠 리뷰와 반응이 서비스 운영을 위해 Supabase 서버에 전송될 수 있습니다.",
  ],
  [
    "다른 사용자에게 공개되는 정보",
    "페이크잇츠에 게시한 닉네임, 가상 가게와 메뉴, 리뷰 내용, 억까 인정 수는 다른 사용자에게 공개됩니다. 이름, 연락처, 주소 등 개인정보를 리뷰에 작성하지 마세요.",
  ],
  [
    "위치 정보",
    "위치 권한을 허용하면 가상 가게의 거리와 순서를 만드는 동안에만 사용합니다. 정확한 좌표를 저장하거나 음칫 서버로 전송하지 않습니다.",
  ],
  [
    "로그인과 쿠키",
    "별도 회원가입 없이 익명 계정을 만들고 로그인 상태를 유지하기 위한 인증 정보를 사용합니다. 익명 식별자는 세션과 커뮤니티 반응의 중복을 구분하는 데 사용됩니다.",
  ],
  [
    "보관과 삭제",
    "기기 기록은 사용자가 삭제할 때까지 보관됩니다. ‘모든 기록 삭제’는 현재 기기의 기록을 지우며, 서버에 동기화된 정보나 공개 리뷰의 삭제가 필요하면 아래 문의처로 요청할 수 있습니다.",
  ],
  [
    "외부 서비스",
    "인증과 데이터 저장을 위해 Supabase를, 웹 앱 제공을 위해 Vercel을 사용합니다. 위치 좌표를 광고 사업자에게 제공하거나 맞춤 광고에 사용하지 않습니다.",
  ],
];

export default function PrivacyPage() {
  return (
    <main className="min-h-dvh bg-[#171311] px-5 py-10 text-[#fffaf4]">
      <article className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-bold text-white/55">
          ← 음칫으로 돌아가기
        </Link>
        <p className="mt-12 text-xs font-black tracking-[0.18em] text-[#efb08d]">
          PRIVACY NOTICE
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em]">
          개인정보 처리 안내
        </h1>
        <p className="mt-5 text-sm leading-7 text-white/55">
          음칫에서 어떤 정보가 기기와 서버에 저장되고 공개되는지 알려드립니다.
        </p>

        <div className="mt-9 overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
          {sections.map(([title, body]) => (
            <section key={title} className="border-b border-white/10 p-6 last:border-0">
              <h2 className="text-lg font-extrabold">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/55">{body}</p>
            </section>
          ))}
        </div>

        <section className="mt-5 rounded-[28px] border border-[#efb08d]/20 bg-[#efb08d]/8 p-6">
          <h2 className="font-extrabold text-[#efb08d]">삭제 및 개인정보 문의</h2>
          <p className="mt-3 text-sm leading-7 text-white/55">
            GitHub 저장소의 Issues에서 요청할 수 있습니다. 공개 글에 개인정보를
            작성하지 말고, 운영자가 안내하는 비공개 전달 방법을 이용해 주세요.
          </p>
          <a
            href="https://github.com/Jojunhyeong/ummchit/issues"
            className="mt-4 inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-bold"
          >
            문의하기
          </a>
        </section>

        <p className="mt-8 text-center text-xs text-white/30">
          시행일 및 마지막 업데이트 · 2026년 8월 1일
        </p>
      </article>
    </main>
  );
}
