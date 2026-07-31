import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "안전 원칙 | 음칫",
  description: "음칫을 안전하게 사용하기 위한 원칙입니다.",
};

const principles = [
  ["배고프면 먹는 것이 우선이에요", "음칫은 정상적인 식사나 배고픔을 참게 하는 앱이 아닙니다. 몸이 배고프거나 어지럽고 기운이 없다면 미션보다 식사를 먼저 선택하세요."],
  ["먹는 선택을 실패로 표시하지 않아요", "먹기, 미루기, 아직 모르겠다는 선택을 성공과 실패로 평가하지 않습니다. 기록은 나를 이해하기 위한 참고일 뿐입니다."],
  ["칼로리와 운동량은 참고용이에요", "표시되는 열량·가격·활동 시간은 대표값을 이용한 추정치입니다. 먹은 음식을 운동으로 반드시 상쇄해야 한다는 뜻이 아닙니다."],
  ["의료 서비스가 아니에요", "음칫은 진단, 치료, 영양 처방을 제공하지 않습니다. 폭식, 구토, 극단적인 음식 제한이나 신체 증상이 반복되면 의료 전문가의 도움을 받아주세요."],
  ["페이크잇츠는 전부 가상이에요", "가게, 주문, 배달 위치, 라이더와 결제 화면은 모두 연출이며 실제 주문이나 결제는 일어나지 않습니다. 실제 가게나 사람을 리뷰 대상으로 삼지 마세요."],
  ["커뮤니티에서 사람을 공격하지 않아요", "억까 리뷰는 가상 음식에 대한 놀이입니다. 개인정보, 혐오 표현, 협박, 성적 표현, 자해 조장 또는 실제 인물을 겨냥한 내용은 작성하지 마세요."],
];

export default function SafetyPage() {
  return (
    <main className="min-h-dvh bg-[#171311] px-5 py-10 text-[#fffaf4]">
      <article className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-bold text-white/55">
          ← 음칫으로 돌아가기
        </Link>
        <p className="mt-12 text-xs font-black tracking-[0.18em] text-[#efb08d]">
          SAFETY PRINCIPLES
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em]">
          음칫의 안전 원칙
        </h1>
        <p className="mt-5 text-sm leading-7 text-white/55">
          음식과 내 몸을 벌주지 않고, 잠깐 생각할 틈만 만드는 것이 음칫의 기준입니다.
        </p>

        <div className="mt-9 space-y-3">
          {principles.map(([title, body], index) => (
            <section key={title} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <p className="text-xs font-black tracking-[0.14em] text-[#efb08d]">
                PRINCIPLE {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 text-lg font-extrabold">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/55">{body}</p>
            </section>
          ))}
        </div>

        <div className="mt-5 rounded-[28px] border border-[#ef8f86]/20 bg-[#ef8f86]/8 p-6">
          <p className="font-extrabold text-[#ef9d94]">지금 즉시 위험하다면</p>
          <p className="mt-3 text-sm leading-7 text-white/55">
            앱 사용을 멈추고 가까운 사람, 지역 응급실 또는 긴급 구조기관에 바로 도움을 요청하세요.
          </p>
        </div>
        <p className="mt-8 text-center text-xs text-white/30">
          마지막 업데이트 · 2026년 8월 1일
        </p>
      </article>
    </main>
  );
}
