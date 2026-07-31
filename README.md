# 음칫

충동과 식사 사이에 잠깐 멈출 틈을 만드는 인터랙티브 PWA입니다.

## 주요 기능

- 음식 충동을 다른 시선으로 바라보는 몰입형 미션
- 음식 열량·활동량 참고와 기억 확인 문제
- 월 식비 예산과 주문·절약 추정 기록
- 가상 배달 서비스 `페이크잇츠`
- 공개 억까 리뷰, 반응, 신고 및 주간 랭킹
- 로컬 우선 기록과 Supabase 동기화
- 홈 화면 설치와 오프라인 앱 셸

## 로컬 실행

```bash
npm install
cp .env.example .env.local
npm run dev
```

## 검증

```bash
npm run typecheck
npm run lint
npm run build
```

## 환경 변수

`.env.example`을 참고해 Supabase 프로젝트 URL과 Publishable Key를 설정합니다.
서비스 역할 키는 서버 환경에서만 사용하며 브라우저에 노출하지 않습니다.

## 프로젝트 구조

Feature-Sliced Design의 단방향 의존성을 따릅니다.

```text
src/
├── app/       # Next.js 라우트, API, 전역 Provider
├── widgets/   # 홈·기록·설정·앱 셸처럼 화면을 조합하는 블록
├── features/  # 충동 미션, 페이크잇츠, 온보딩 같은 사용자 기능
├── entities/  # 음식, 세션, 가상 주문의 타입과 도메인 데이터
└── shared/    # 공용 UI, Supabase, 유틸리티
```

상위 레이어만 하위 레이어를 참조하며 `shared`와 `entities`는 특정 화면이나 기능에
의존하지 않습니다.

## PWA

프로덕션 환경에서는 `/sw.js`가 등록됩니다. 매니페스트와 192px·512px·maskable
아이콘을 포함하고 있어 지원 브라우저에서 홈 화면에 설치할 수 있습니다.

> 음칫은 의료 서비스나 섭식장애 치료를 대신하지 않습니다.
