import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "커뮤니티 이용규칙 | 음칫",
  description: "페이크잇츠 공개 리뷰의 이용규칙과 운영 기준입니다.",
};

const rules = [
  [
    "가상 음식만 이야기해요",
    "페이크잇츠의 가게와 주문은 모두 가상입니다. 실제 가게, 직원, 라이더, 특정 개인이나 단체를 공격하거나 사실처럼 오해할 내용을 작성하지 마세요.",
  ],
  [
    "사람을 해치는 표현은 금지해요",
    "혐오, 차별, 협박, 괴롭힘, 성적 표현, 자해 조장, 아동 착취·학대 관련 표현은 허용하지 않습니다.",
  ],
  [
    "개인정보를 올리지 않아요",
    "이름, 전화번호, 이메일, 주소, 계정 정보, 링크처럼 본인이나 타인을 식별할 수 있는 정보를 게시하지 마세요.",
  ],
  [
    "신고와 차단을 사용할 수 있어요",
    "각 리뷰에서 콘텐츠를 신고하거나 작성자를 차단할 수 있습니다. 차단한 작성자의 리뷰는 현재 기기에서 즉시 숨겨집니다.",
  ],
  [
    "위반 콘텐츠는 조치돼요",
    "자동 필터와 사용자 신고를 통해 콘텐츠를 검토하며, 규칙을 위반하거나 반복 신고된 리뷰는 예고 없이 숨김 또는 삭제될 수 있습니다.",
  ],
];

export default function CommunityGuidelinesPage() {
  return (
    <main className="min-h-dvh bg-[#171311] px-5 py-10 text-[#fffaf4]">
      <article className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-bold text-white/55">
          ← 음칫으로 돌아가기
        </Link>
        <p className="mt-12 text-xs font-black tracking-[0.18em] text-[#67dfa0]">
          COMMUNITY GUIDELINES
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em]">
          페이크잇츠 이용규칙
        </h1>
        <p className="mt-5 text-sm leading-7 text-white/55">
          음식에 대한 과장된 불평을 안전하게 즐기기 위한 공개 커뮤니티 규칙입니다.
          리뷰를 게시하면 아래 규칙과 운영 조치에 동의한 것으로 봅니다.
        </p>

        <div className="mt-9 space-y-3">
          {rules.map(([title, body], index) => (
            <section
              key={title}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6"
            >
              <p className="text-xs font-black tracking-[0.14em] text-[#67dfa0]">
                RULE {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 text-lg font-extrabold">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/55">{body}</p>
            </section>
          ))}
        </div>

        <section className="mt-5 rounded-[28px] border border-[#efb08d]/20 bg-[#efb08d]/8 p-6">
          <h2 className="font-extrabold text-[#efb08d]">운영 문의</h2>
          <p className="mt-3 text-sm leading-7 text-white/55">
            앱 안의 리뷰 신고 기능을 먼저 이용해 주세요. 별도 문의는 GitHub Issues에서
            가능하며, 공개 글에 개인정보를 작성하지 마세요.
          </p>
          <a
            href="https://github.com/Jojunhyeong/ummchit/issues"
            className="mt-4 inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-bold"
          >
            운영 문의하기
          </a>
        </section>

        <p className="mt-8 text-center text-xs text-white/30">
          시행일 및 마지막 업데이트 · 2026년 8월 1일
        </p>
      </article>
    </main>
  );
}
