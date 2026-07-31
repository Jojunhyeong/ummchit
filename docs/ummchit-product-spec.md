# 음칫 Product & UX Specification

> 버전: MVP 1.0  
> 제품 한 줄: 충동과 식사 사이에, 나를 돌볼 수 있는 90초의 틈  
> 핵심 원칙: 음칫은 식사를 막지 않는다. 사용자가 자신의 배고픔과 충동을 구분하고 더 편안하게 선택하도록 돕는다.

---

## 1. 서비스 기획서

### 1.1 서비스 정의

음칫은 야식, 스트레스성 식사, 습관적 간식처럼 갑자기 올라온 음식 충동을 5~10분간 안전하게 관찰하도록 돕는 모바일 중심 PWA다. 비현실적인 색으로 변형된 음식 이미지, 90초 타이머, 물 마시기와 호흡 같은 짧은 행동을 조합해 자동적인 행동을 의식적인 선택으로 전환한다.

성공은 “먹지 않은 횟수”가 아니다. 사용자가 개입 후에도 배고프다면 편안하게 식사하도록 안내하는 것까지가 정상적인 성공 경로다.

### 1.2 해결하려는 문제

- 충동 식욕은 발생 직후 자동적으로 배달 앱 실행이나 음식 섭취로 이어지기 쉽다.
- 사용자는 실제 신체적 배고픔과 감정·환경에서 시작된 충동을 짧은 순간에 구별하기 어렵다.
- 기존 다이어트 앱은 체중, 칼로리, 금지 식품, 연속 성공일을 강조해 죄책감을 유발할 수 있다.
- 긴 명상이나 복잡한 기록은 충동이 강한 순간에 실행하기 어렵다.

### 1.3 타깃 사용자

**주요 사용자**

- 밤이나 스트레스 상황에서 습관적으로 배달 앱을 여는 사람
- 배가 고픈지, 그냥 먹고 싶은지 잠깐 확인하고 싶은 사람
- 체중 감량보다 생활 리듬과 자기 조절감을 중요하게 생각하는 사람

**보조 사용자**

- 특정 시간대에 군것질 충동이 반복되는 사람
- 감정과 식욕의 관계를 가볍게 기록하고 싶은 사람

**비타깃 및 보호가 필요한 사용자**

- 섭식장애를 진단받았거나 치료 중인 사용자에게 음칫을 치료 도구로 포지셔닝하지 않는다.
- 미성년자 대상 체중 감량 기능, 칼로리 제한, 공복 연장 기능을 제공하지 않는다.
- 반복적인 폭식, 구토, 극단적인 제한 행동으로 일상에 어려움이 있다면 기록 경쟁 대신 전문가의 도움을 권하는 안내를 제공한다.

### 1.4 제품 목표와 비목표

**목표**

- 10초 이내에 개입 세션을 시작할 수 있다.
- 개입 전후 사용자의 충동 강도 변화를 스스로 인식하게 한다.
- 실제 배고픔이면 지체 없이 적당한 식사를 선택하도록 돕는다.
- 실패·금지·참기 대신 관찰·돌봄·선택의 언어를 사용한다.
- 계정 없이도 핵심 기능을 사용할 수 있다.

**비목표**

- 체중 감량, 칼로리 제한, 단식 시간 연장
- 음식에 대한 혐오나 공포 형성
- 의료적 진단 또는 섭식장애 치료 대체
- 사용자의 식사 선택을 성공과 실패로 평가
- 장시간 앱 체류 유도

### 1.5 핵심 가치 제안

1. **즉시성:** 홈에서 한 번의 탭으로 개입을 시작한다.
2. **감각 전환:** 음식의 색과 확대 정도를 바꿔 자동적인 시각 자극을 잠시 약화한다.
3. **짧은 회복:** 90초 동안 기다림, 물, 호흡 중 하나에 집중한다.
4. **비판단적 선택:** 충동이 남아 있으면 먹어도 괜찮다고 명확히 말한다.
5. **가벼운 통찰:** 체중 대신 충동 변화와 반복 패턴만 보여준다.

### 1.6 브랜드

- **이름:** 음칫
- **의미:** “음식”과 리듬을 잠깐 멈추는 감탄사 “움칫”을 결합한 친근한 이름
- **태그라인:** 충동과 식사 사이, 잠깐의 틈
- **보이스:** 차분함, 허용, 짧고 구체적인 안내
- **피해야 할 표현:** 참았다, 실패했다, 망쳤다, 살찐다, 금지, 치팅, 보상, 죄책감
- **권장 표현:** 잠깐 살펴볼까요, 아직 먹고 싶어도 괜찮아요, 몸이 배고프다면 먹을 시간이에요, 작은 틈을 만들었어요

### 1.7 안전 원칙

- 첫 질문에서 **신체적 배고픔**과 **특정 음식 충동**을 분리한다.
- 마지막 식사 시간만으로 배고픔을 단정하지 않는다.
- 배고픔이 7 이상이거나 어지러움, 떨림, 두통, 기운 없음이 있으면 이미지 개입을 건너뛰고 식사를 안내한다.
- 세션 반복 제한을 둔다. 같은 충동에 대해 연속 개입을 강요하지 않고, 한 번 완료 후에도 먹고 싶으면 식사 경로를 우선한다.
- 음식 이미지는 부패, 곰팡이, 벌레, 신체 훼손처럼 혐오를 유발하는 방식으로 변형하지 않는다.
- 기록 화면에 체중, BMI, 칼로리, 음식별 성공/실패 순위를 두지 않는다.
- 푸시 알림은 사용자가 설정한 시간에만 제공하며 식사를 미루도록 압박하지 않는다.
- 모든 분석 이벤트에서 자유 입력 음식명과 건강 관련 메모는 기본적으로 제외한다.

### 1.8 성공 지표

**북극성 지표**

- `유효한 선택 비율`: 세션 종료 시 “식사하기” 또는 “지금은 지나갔어요” 중 하나를 스스로 선택한 완료 세션 / 시작 세션

**제품 지표**

- 홈 진입 후 세션 시작까지 걸린 시간
- 세션 완료율과 중간 이탈 지점
- 개입 전후 평균 충동 점수 변화
- 실제 배고픔 확인 후 식사 경로 전환 비율
- 7일 내 재사용률
- 카드별 도움 됨 응답 비율

**가드레일 지표**

- 하루 5회 이상 반복 개입 사용자 비율
- “먹어야 하는데 앱 때문에 미뤘다” 피드백 비율
- 위험 문구 신고율
- 이미지 불쾌감 신고율

---

## 2. 핵심 UX

### 2.1 경험의 중심: Pause, Check, Choose

1. **Pause:** 원하는 음식을 고르고 시각 자극의 자동성을 끊는다.
2. **Check:** 90초 동안 몸과 감정을 확인한다.
3. **Choose:** 여전히 배고프면 먹고, 충동이 지나갔다면 세션을 닫는다.

### 2.2 세션 시작 전 두 점수

기존의 단일 “Craving Score”만 사용하면 실제 배고픔과 충동을 혼동할 수 있으므로 다음 두 축을 사용한다.

- **몸의 배고픔:** 1 전혀 배고프지 않음 ~ 10 당장 식사가 필요함
- **먹고 싶은 충동:** 1 거의 없음 ~ 10 매우 강함

입력 부담을 줄이기 위해 기본 UI는 두 개의 5단계 선택지로 보여주고 DB에는 2, 4, 6, 8, 10으로 저장한다. 사용자가 접근성 설정에서 10단계 슬라이더를 선택할 수 있다.

### 2.3 시작 분기

- 몸의 배고픔 7 이상: “지금은 충동을 미루기보다 몸을 돌볼 시간일 수 있어요.” → 바로 식사 제안
- 몸의 배고픔 4~6: 90초 개입과 “간단히 먹기”를 나란히 제공
- 몸의 배고픔 1~3: 기본 90초 개입
- 어지러움·떨림·기운 없음 선택: 점수와 무관하게 식사/휴식 안내

### 2.4 90초 개입 구성

화면을 계속 조작하지 않아도 되도록 한 화면 안에서 시간이 흐르며 세 단계가 자연스럽게 바뀐다.

- **0~30초 — 바라보기:** 변형 이미지를 보며 “이미지는 그대로 두고, 숨을 천천히 내쉬어보세요.”
- **31~60초 — 몸 돌보기:** 물 마시기 또는 자리에서 어깨 풀기
- **61~90초 — 호흡:** 들숨 4초, 날숨 6초를 시각 원으로 안내

타이머는 언제든 건너뛸 수 있다. “건너뛰기”는 숨기지 않고 보조 버튼으로 제공한다. 백그라운드로 이동해도 서버가 아닌 `startedAt` 기준으로 남은 시간을 계산한다.

### 2.5 Food Distortion 원칙

변형은 “역겨움”이 아니라 “낯설게 보기”를 목표로 한다.

- 색상: 파랑, 차분한 회색, 보라, 청록
- 필터: 채도 감소, 색조 회전, 제한적 반전, 대비 감소
- 확대: 1.2×~2.4× 범위에서 질감이 추상적으로 느껴질 정도
- 금지: 부패, 오염, 벌레, 토사물 연상, 사람의 신체와 결합, 위험 물질 연상
- 민감도: 사용자가 특정 색이나 확대 효과를 끌 수 있다.
- 접근성: 이미지 없이 색상 그라데이션과 호흡만 사용하는 “조용한 모드” 제공

### 2.6 이미지 생성 전략

출시 안정성을 위해 MVP는 **검수된 음식 원본 + 실시간 색상 변형**을 기본으로 한다.

- 앱은 즉시 표시 가능한 저용량 원본 이미지를 로컬/ CDN에서 불러온다.
- 서버가 음식 종류, 필터 프리셋, 확대 좌표를 무작위로 조합한다.
- 생성형 AI 이미지는 운영자가 사전 생성하고 안전 검수한 뒤 에셋 카탈로그에 등록한다.
- 사용자 요청마다 생성형 AI를 실시간 호출하는 방식은 지연, 비용, 안전성 문제로 MVP에서 제외한다.
- 네트워크가 없으면 기본 번들 이미지와 CSS 필터로 동일한 핵심 경험을 유지한다.

### 2.7 종료 UX

90초 뒤 동일한 척도로 배고픔과 충동을 다시 묻는다.

- **아직 먹고 싶어요:** 양과 칼로리가 아닌 상황별 식사 방향을 제공한다.
  - 식사 시간이 됐어요 → 익숙하고 편안한 한 끼
  - 가볍게 배고파요 → 탄수화물 + 단백질 또는 간단한 간식
  - 특정 음식이 계속 생각나요 → 원하는 음식을 적당한 환경에서 천천히 먹기
- **지금은 괜찮아요:** “충동이 잠깐 지나갔어요. 다시 올라와도 자연스러워요.”
- **잘 모르겠어요:** 5분 뒤 다시 확인하거나 지금 먹기 중 자유롭게 선택

### 2.8 랜덤 식욕 감소 카드

명칭은 사용자를 통제하는 느낌이 덜한 **“잠깐 카드”**로 사용한다.

- 물 한 컵을 천천히 마셔보세요.
- 양치를 먼저 해봐도 좋아요.
- 창문을 열고 다섯 번 천천히 호흡해보세요.
- 5분만 다른 공간에 다녀와 보세요.
- 지금 느끼는 감정에 이름을 붙여보세요.
- 10분 뒤에도 먹고 싶다면 먹어도 괜찮아요.

카드는 상황 태그(`night`, `stress`, `boredom`, `habit`)와 행동 부담도(`low`, `medium`)에 따라 추천한다. “도움 됐어요 / 나와 맞지 않아요” 피드백으로 개인화한다.

---

## 3. 사용자 플로우

### 3.1 최초 실행

```text
스플래시
→ 제품 약속 3장
  1. 식사를 막지 않아요
  2. 90초 동안 충동을 살펴봐요
  3. 몸이 배고프면 먹도록 안내해요
→ 안전 안내 및 동의
→ 알림은 건너뛸 수 있는 선택 항목
→ 홈
```

계정 생성은 온보딩에 넣지 않는다. 로컬 익명 ID로 시작하고, 여러 기기 동기화를 원할 때만 로그인한다.

### 3.2 기본 개입 플로우

```text
홈
→ "지금 무엇이 먹고 싶나요?"
→ 음식 선택 또는 기타 입력
→ 몸의 배고픔 + 먹고 싶은 충동 측정
→ 안전 증상 확인
→ [배고픔 높음] 식사 안내
→ [개입 적합] 변형 이미지 + 90초
→ 잠깐 카드
→ 전후 점수 측정
→ 아직 먹고 싶은지 질문
   ├─ 예 → 편안한 식사 방향 → 세션 완료
   ├─ 아니오 → 충동이 지나감 → 세션 완료
   └─ 모르겠음 → 5분 뒤 확인 예약 또는 식사 → 세션 완료
→ 홈 요약 갱신
```

### 3.3 중단 및 예외 플로우

- 앱 이탈 후 10분 이내 복귀: 현재 세션 이어가기 또는 종료
- 10분 이후 복귀: “시간이 조금 지났어요. 지금 상태를 다시 확인할까요?”
- 이미지 로딩 실패: CSS 그라데이션 기반 조용한 모드로 자동 전환
- 오프라인: 로컬 에셋과 큐에 저장된 이벤트 사용, 연결 복구 시 동기화
- 하루 반복 사용이 많음: 횟수 축하 대신 “오늘 충동이 자주 찾아왔네요. 식사 간격과 컨디션도 함께 살펴보세요.”

### 3.4 재방문 플로우

```text
홈
→ 오늘의 상태: 세션 수 / 평균 충동 변화
→ 빠른 시작
→ 최근에 선택한 음식 3개
→ 오늘의 잠깐 카드
→ 기록 또는 설정
```

### 3.5 식사 후 피드백

선택적이며 푸시를 기본 활성화하지 않는다.

```text
식사 선택 후 30~60분
→ "식사는 어땠나요?"
→ 편안했어요 / 보통이에요 / 불편했어요 / 답하지 않기
```

섭취량과 칼로리는 묻지 않는다.

---

## 4. 화면 구조

### 4.1 전역 내비게이션

하단 탭 3개만 사용한다.

- **오늘:** 빠른 시작, 오늘의 요약, 잠깐 카드
- **기록:** 주간 패턴과 세션 목록
- **설정:** 접근성, 알림, 데이터, 안전 안내

개입 세션은 집중 모드로 열리며 하단 탭을 숨긴다.

### 4.2 화면 명세

#### A. 온보딩

- 로고와 태그라인
- 제품 약속 카드
- 의료 서비스가 아니라는 안전 안내
- 선택형 알림 설정
- `시작하기` 단일 주요 CTA

#### B. 오늘 홈

- 인사말: “지금 상태를 잠깐 살펴볼까요?”
- 주요 카드: `지금 먹고 싶은 게 있어요`
- 보조 CTA: `몸이 배고픈 것 같아요`
- 오늘 요약: “오늘 2번 멈춰 살펴봤어요”
- 평균 변화: “충동이 평균 2만큼 잦아들었어요”
- 잠깐 카드

“넘겼다”, “방어했다”, “성공했다” 같은 경쟁적 표현은 사용하지 않는다.

#### C. 음식 선택

- 최근 선택한 음식
- 2열 또는 4열 칩 그리드: 치킨, 떡볶이, 피자, 라면, 햄버거, 디저트, 과자, 아이스크림
- 기타 입력
- 음식 사진은 이 화면에서 사용하지 않아 불필요한 자극을 줄인다.

#### D. 체크인

- 몸의 배고픔 5단계
- 충동 강도 5단계
- 선택형 컨텍스트: 스트레스, 심심함, 습관, 피곤함, 잘 모르겠음
- 안전 증상 체크

#### E. 90초 화면

- 상단: 닫기, 음소거
- 중앙: 변형 이미지 또는 조용한 모드
- 이미지 아래: 짧은 안내 문구
- 하단: 원형 타이머, 일시정지, 건너뛰기
- 단계 변경 시 부드러운 햅틱과 200~400ms 전환

#### F. 잠깐 행동

- 한 번에 카드 1개
- `해볼게요`, `다른 제안`, `지금은 괜찮아요`
- 물 마시기는 완료 여부를 강요하지 않는다.

#### G. 다시 확인

- 전과 같은 점수 UI
- 전후 값을 선택 후에만 비교 표시해 응답을 유도하지 않는다.
- “처음 8 → 지금 5”처럼 숫자와 부드러운 막대 사용

#### H. 결과

- 지나감: 따뜻한 확인 메시지, 홈으로
- 식사: 상황별 식사 방향 카드, 홈으로
- 모름: 5분 확인 알림 또는 종료
- 모든 결과 화면에서 `먹어도 괜찮아요` 메시지 접근 가능

#### I. 기록

- 기간: 7일 / 30일
- 총 세션, 완료 세션, 평균 충동 변화
- 시간대별 분포
- 자주 선택한 상황 태그
- 세션 목록
- 체중, 칼로리, 연속 성공일 없음

#### J. 세션 상세

- 날짜와 시간
- 선택 음식
- 전후 배고픔/충동
- 사용한 변형과 잠깐 카드
- 최종 선택
- 메모 추가/수정, 기록 삭제

#### K. 설정

- 조용한 모드
- 모션 줄이기
- 햅틱/사운드
- 사용하지 않을 색상/효과
- 알림 시간
- 계정 및 동기화
- 데이터 내보내기/전체 삭제
- 안전 안내 및 도움받기

---

## 5. IA

```text
음칫
├─ 온보딩
│  ├─ 제품 약속
│  ├─ 안전 안내
│  └─ 선택형 권한 설정
├─ 오늘
│  ├─ 빠른 시작
│  ├─ 오늘 요약
│  └─ 잠깐 카드
├─ 개입 세션
│  ├─ 음식 선택
│  ├─ 사전 체크인
│  ├─ 안전 분기
│  ├─ 90초 개입
│  ├─ 잠깐 행동
│  ├─ 사후 체크인
│  └─ 최종 선택
├─ 기록
│  ├─ 7일/30일 인사이트
│  ├─ 세션 목록
│  └─ 세션 상세
└─ 설정
   ├─ 경험 및 접근성
   ├─ 알림
   ├─ 계정/동기화
   ├─ 데이터 관리
   └─ 안전 및 법적 고지
```

### URL 구조

```text
/
/onboarding
/today
/session/new
/session/[sessionId]/check-in
/session/[sessionId]/pause
/session/[sessionId]/action
/session/[sessionId]/recheck
/session/[sessionId]/result
/history
/history/[sessionId]
/settings
/settings/experience
/settings/notifications
/settings/data
/safety
```

세션 단계 URL을 분리해 새로고침과 PWA 복귀를 안전하게 처리한다. 단계 이동은 DB의 `current_step` 상태 머신과 일치해야 한다.

---

## 6. 컴포넌트 구조

### 6.1 계층

```text
App Shell
├─ Providers
│  ├─ QueryProvider
│  ├─ SessionHydrator
│  ├─ MotionProvider
│  └─ PWAProvider
├─ Navigation
└─ Route Content
   ├─ Page Widget
   ├─ Feature Components
   ├─ Entity Components
   └─ Shared UI
```

### 6.2 주요 컴포넌트

**공통 UI**

- `Button`, `IconButton`, `Card`, `Chip`, `Dialog`, `Drawer`
- `ScaleSelector`, `ProgressRing`, `StatCard`, `EmptyState`
- `SafeImage`, `OfflineBadge`, `VisuallyHidden`

**세션 기능**

- `FoodPicker`
- `CustomFoodInput`
- `HungerCheck`
- `CravingCheck`
- `SafetySymptomCheck`
- `DistortedFoodCanvas`
- `PauseTimer`
- `BreathingOrb`
- `ActionCard`
- `PostCheck`
- `OutcomeChooser`
- `MealSupportCard`
- `SessionResumeDialog`

**기록 기능**

- `PeriodSelector`
- `CravingDeltaChart`
- `TimePatternChart`
- `ContextBreakdown`
- `SessionList`
- `SessionDetailSheet`

### 6.3 상태 소유권

- **서버 상태 / React Query:** 세션, 기록, 카드, 음식 에셋, 사용자 설정 동기화
- **로컬 UI 상태 / Zustand:** 진행 중인 임시 입력, 타이머 표시 상태, 음소거, 모달, 오프라인 mutation queue
- **URL 상태:** 세션 ID, 현재 단계, 기록 기간
- **서버 권위 상태:** `craving_session.current_step`, 완료 여부, 생성 작업 상태

Zustand에 서버 데이터를 중복 저장하지 않는다. 세션 작성은 낙관적으로 로컬에 반영하되 React Query mutation 성공 후 서버 ID와 조정한다.

### 6.4 세션 상태 머신

```ts
type SessionStep =
  | "FOOD_SELECTED"
  | "PRE_CHECKED"
  | "MEAL_GUIDANCE"
  | "PAUSE_ACTIVE"
  | "ACTION_SHOWN"
  | "POST_CHECKED"
  | "COMPLETED"
  | "ABANDONED";
```

허용 전이만 서버에서 검증한다.

```text
FOOD_SELECTED → PRE_CHECKED
PRE_CHECKED → MEAL_GUIDANCE | PAUSE_ACTIVE
PAUSE_ACTIVE → ACTION_SHOWN | POST_CHECKED
ACTION_SHOWN → POST_CHECKED
POST_CHECKED → COMPLETED
어느 진행 단계에서든 → ABANDONED
```

### 6.5 이미지 렌더링

MVP에서는 `<canvas>`보다 `<img>` + CSS filter + transform을 우선한다.

- GPU 가속이 쉽고 구현 복잡도가 낮다.
- 필터 프리셋은 서버가 ID만 내려주고 클라이언트가 적용한다.
- 내보내기나 픽셀 단위 가공이 필요해질 때 Canvas/WebGL로 확장한다.
- 원본 이미지의 alt는 음식명으로 제공하되, 장식적 변형 설명은 스크린리더에 반복하지 않는다.

---

## 7. DB 설계

기본 조합은 PostgreSQL + UUID + `timestamptz`다. 익명 사용자는 디바이스 키 기반 익명 계정으로 시작하고 로그인 시 동일 사용자로 연결한다.

### 7.1 주요 테이블

#### `users`

| 필드 | 타입 | 설명 |
|---|---|---|
| id | uuid PK | 사용자 ID |
| auth_provider_id | text nullable unique | 인증 공급자 ID |
| is_anonymous | boolean | 익명 사용자 여부 |
| timezone | text | 기본 `Asia/Seoul` |
| locale | text | 기본 `ko-KR` |
| created_at | timestamptz | 생성 시각 |
| deleted_at | timestamptz nullable | 소프트 삭제 |

#### `user_preferences`

| 필드 | 타입 | 설명 |
|---|---|---|
| user_id | uuid PK/FK | 사용자 |
| quiet_mode | boolean | 이미지 없는 모드 |
| reduced_motion | boolean | 모션 최소화 |
| haptics_enabled | boolean | 햅틱 |
| sound_enabled | boolean | 사운드 |
| disabled_filters | text[] | 제외할 필터 |
| reminder_enabled | boolean | 알림 |
| reminder_time | time nullable | 알림 시간 |
| scale_mode | text | `FIVE_STEP` / `TEN_STEP` |
| updated_at | timestamptz | 수정 시각 |

#### `food_categories`

| 필드 | 타입 | 설명 |
|---|---|---|
| id | text PK | `CHICKEN`, `TTEOKBOKKI` 등 |
| name_ko | text | 표시 이름 |
| icon_key | text | 아이콘 |
| sort_order | integer | 정렬 |
| is_active | boolean | 노출 여부 |

#### `food_assets`

| 필드 | 타입 | 설명 |
|---|---|---|
| id | uuid PK | 에셋 |
| category_id | text FK | 음식 카테고리 |
| storage_key | text | 원본 경로 |
| width / height | integer | 크기 |
| focal_x / focal_y | numeric | 확대 중심 0~1 |
| source_type | text | `PHOTO`, `AI_CURATED` |
| safety_status | text | `PENDING`, `APPROVED`, `REJECTED` |
| blurhash | text nullable | 로딩 placeholder |
| created_at | timestamptz | 생성 시각 |

#### `distortion_presets`

| 필드 | 타입 | 설명 |
|---|---|---|
| id | text PK | 프리셋 ID |
| name | text | 운영자용 이름 |
| css_filter | text | 허용 목록에서 생성된 필터 |
| scale_min / scale_max | numeric | 확대 범위 |
| accessibility_flags | text[] | 주의 항목 |
| is_active | boolean | 사용 여부 |
| weight | integer | 랜덤 가중치 |

`css_filter`는 클라이언트가 보낸 값을 실행하지 않고 운영자 도구에서 허용된 파라미터만 조합한다.

#### `craving_sessions`

| 필드 | 타입 | 설명 |
|---|---|---|
| id | uuid PK | 세션 |
| user_id | uuid FK | 사용자 |
| food_category_id | text nullable FK | 카테고리 |
| custom_food_name | text nullable | 사용자 입력, 암호화 고려 |
| current_step | text | 상태 머신 |
| pre_hunger_score | smallint nullable | 1~10 |
| pre_craving_score | smallint nullable | 1~10 |
| post_hunger_score | smallint nullable | 1~10 |
| post_craving_score | smallint nullable | 1~10 |
| context_tags | text[] | 스트레스 등 |
| safety_symptoms | text[] | 안전 분기 |
| food_asset_id | uuid nullable FK | 표시 에셋 |
| distortion_preset_id | text nullable FK | 변형 |
| zoom_scale | numeric nullable | 확대값 |
| pause_started_at | timestamptz nullable | 타이머 기준 |
| pause_completed_seconds | integer | 실제 진행 시간 |
| action_card_id | uuid nullable FK | 행동 카드 |
| outcome | text nullable | `EAT`, `PASSED`, `UNSURE` |
| meal_guidance_reason | text nullable | 배고픔/사용자 선택 |
| started_at | timestamptz | 시작 |
| completed_at | timestamptz nullable | 완료 |
| created_at / updated_at | timestamptz | 감사 필드 |

검증 제약:

- 점수는 1~10
- `COMPLETED`면 `outcome`과 `completed_at` 필수
- `post_craving_score - pre_craving_score`를 별도 저장하지 않고 조회 시 계산
- 사용자의 현지 일자는 timezone 기준으로 계산

#### `intervention_cards`

| 필드 | 타입 | 설명 |
|---|---|---|
| id | uuid PK | 카드 |
| body_ko | text | 문구 |
| action_type | text | `WATER`, `BREATH`, `WALK`, `BRUSH`, `NOTICE` |
| context_tags | text[] | 적합 상황 |
| effort_level | text | 부담도 |
| safety_status | text | 검수 상태 |
| weight | integer | 노출 가중치 |
| is_active | boolean | 사용 여부 |

#### `card_feedback`

| 필드 | 타입 | 설명 |
|---|---|---|
| id | uuid PK | 피드백 |
| user_id | uuid FK | 사용자 |
| card_id | uuid FK | 카드 |
| session_id | uuid FK | 세션 |
| value | text | `HELPFUL`, `NOT_FOR_ME` |
| created_at | timestamptz | 생성 |

#### `session_notes`

| 필드 | 타입 | 설명 |
|---|---|---|
| session_id | uuid PK/FK | 세션 |
| note_ciphertext | text | 암호화된 메모 |
| updated_at | timestamptz | 수정 |

#### `notification_subscriptions`

| 필드 | 타입 | 설명 |
|---|---|---|
| id | uuid PK | 구독 |
| user_id | uuid FK | 사용자 |
| endpoint | text unique | Web Push endpoint |
| p256dh / auth | text | Web Push 키 |
| revoked_at | timestamptz nullable | 해지 |
| created_at | timestamptz | 생성 |

### 7.2 인덱스

- `craving_sessions(user_id, started_at desc)`
- `craving_sessions(user_id, completed_at) where completed_at is not null`
- `food_assets(category_id, safety_status)`
- `card_feedback(user_id, card_id, created_at desc)`
- `notification_subscriptions(user_id) where revoked_at is null`

### 7.3 보존 및 개인정보

- 익명 사용자의 서버 동기화는 명시적 동의 후 활성화한다. 그 전에는 IndexedDB만 사용 가능하다.
- 원본 점수와 세션 기록의 기본 보존 기간을 정책에 명시하고 사용자가 즉시 삭제할 수 있게 한다.
- 자유 입력 음식명과 메모는 제품 분석 파이프라인에서 제외한다.
- 계정 삭제 요청 시 인증, DB, 알림 구독, 저장된 메모를 비동기 삭제 작업으로 제거한다.
- 운영자 화면에서는 사용자 메모 원문을 열람하지 못한다.

---

## 8. API 설계

App Router의 Route Handler를 사용하며 `/api/v1`로 버전 관리한다. 인증 쿠키는 `HttpOnly`, `Secure`, `SameSite=Lax`로 설정하고 mutation은 사용자 소유권과 단계 전이를 검증한다.

### 8.1 세션 API

#### `POST /api/v1/sessions`

요청:

```json
{
  "foodCategoryId": "TTEOKBOKKI",
  "customFoodName": null
}
```

응답:

```json
{
  "session": {
    "id": "uuid",
    "currentStep": "FOOD_SELECTED",
    "startedAt": "2026-07-29T12:00:00Z"
  }
}
```

#### `PATCH /api/v1/sessions/:id/pre-check`

```json
{
  "hungerScore": 4,
  "cravingScore": 8,
  "contextTags": ["STRESS"],
  "safetySymptoms": []
}
```

응답에 안전 분기를 포함한다.

```json
{
  "nextStep": "PAUSE_ACTIVE",
  "intervention": {
    "assetUrl": "signed-or-public-cdn-url",
    "presetId": "COOL_BLUE_02",
    "zoomScale": 1.8,
    "durationSeconds": 90
  }
}
```

#### `POST /api/v1/sessions/:id/pause/start`

- 중복 호출을 허용하는 idempotent API
- 최초 `pause_started_at`만 기록
- `Idempotency-Key` 헤더 지원

#### `PATCH /api/v1/sessions/:id/pause`

```json
{
  "completedSeconds": 90,
  "completionReason": "FINISHED"
}
```

`completionReason`: `FINISHED`, `SKIPPED`, `APP_BACKGROUND`, `USER_EXIT`

#### `GET /api/v1/sessions/:id/action-card`

- 컨텍스트, 사용자 제외 설정, 이전 피드백을 반영한 카드 1개 반환
- `exclude` 쿼리로 방금 본 카드 제외

#### `PATCH /api/v1/sessions/:id/post-check`

```json
{
  "hungerScore": 5,
  "cravingScore": 4
}
```

#### `POST /api/v1/sessions/:id/complete`

```json
{
  "outcome": "EAT"
}
```

응답에는 결과에 맞는 문구와 식사 지원 카드를 포함한다.

#### `POST /api/v1/sessions/:id/abandon`

종료 사유를 선택적으로 기록하되 필수 입력으로 만들지 않는다.

### 8.2 기록 API

- `GET /api/v1/history?from=&to=&cursor=`
- `GET /api/v1/history/summary?period=7d`
- `GET /api/v1/sessions/:id`
- `PUT /api/v1/sessions/:id/note`
- `DELETE /api/v1/sessions/:id`

요약 응답:

```json
{
  "completedSessions": 6,
  "averageCravingDelta": -2.1,
  "outcomes": {
    "eat": 2,
    "passed": 3,
    "unsure": 1
  },
  "timeBuckets": [
    { "label": "21-24", "count": 3 }
  ],
  "contextTags": [
    { "tag": "STRESS", "count": 2 }
  ]
}
```

`eat` 결과를 부정적으로 표시하거나 성공률 계산에서 실패로 취급하지 않는다.

### 8.3 설정 및 데이터 API

- `GET /api/v1/preferences`
- `PATCH /api/v1/preferences`
- `POST /api/v1/push/subscriptions`
- `DELETE /api/v1/push/subscriptions/:id`
- `POST /api/v1/data-export`
- `DELETE /api/v1/account`

### 8.4 운영 API

일반 사용자 라우트와 분리하고 관리자 역할 검증 및 감사 로그를 적용한다.

- 음식 에셋 등록/검수
- 필터 프리셋 활성화/비활성화
- 잠깐 카드 검수
- 이미지/문구 신고 처리

### 8.5 오류 형식

```json
{
  "error": {
    "code": "INVALID_SESSION_TRANSITION",
    "message": "현재 단계에서는 이 작업을 진행할 수 없습니다.",
    "requestId": "uuid"
  }
}
```

민감한 내부 오류를 응답에 노출하지 않는다.

---

## 9. 폴더 구조

Feature-Sliced Design을 과도하게 세분화하지 않고, 도메인 경계를 명확하게 유지한다.

```text
src/
├─ app/
│  ├─ (public)/
│  │  ├─ onboarding/page.tsx
│  │  └─ safety/page.tsx
│  ├─ (app)/
│  │  ├─ layout.tsx
│  │  ├─ today/page.tsx
│  │  ├─ history/
│  │  │  ├─ page.tsx
│  │  │  └─ [sessionId]/page.tsx
│  │  └─ settings/
│  │     ├─ page.tsx
│  │     ├─ experience/page.tsx
│  │     ├─ notifications/page.tsx
│  │     └─ data/page.tsx
│  ├─ session/
│  │  └─ [sessionId]/
│  │     ├─ layout.tsx
│  │     ├─ check-in/page.tsx
│  │     ├─ pause/page.tsx
│  │     ├─ action/page.tsx
│  │     ├─ recheck/page.tsx
│  │     └─ result/page.tsx
│  ├─ api/v1/
│  │  ├─ sessions/
│  │  ├─ history/
│  │  ├─ preferences/
│  │  ├─ push/
│  │  └─ account/
│  ├─ manifest.ts
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ features/
│  ├─ start-session/
│  ├─ craving-check-in/
│  ├─ pause-intervention/
│  ├─ action-card/
│  ├─ complete-session/
│  ├─ history-insights/
│  └─ notification-settings/
├─ entities/
│  ├─ craving-session/
│  ├─ food/
│  ├─ intervention-card/
│  └─ user-preference/
├─ widgets/
│  ├─ app-shell/
│  ├─ today-dashboard/
│  ├─ pause-experience/
│  └─ history-dashboard/
├─ shared/
│  ├─ ui/
│  ├─ api/
│  ├─ config/
│  ├─ lib/
│  ├─ hooks/
│  ├─ analytics/
│  └─ types/
├─ server/
│  ├─ auth/
│  ├─ db/
│  │  ├─ schema/
│  │  ├─ queries/
│  │  └─ migrations/
│  ├─ services/
│  ├─ policies/
│  └─ observability/
├─ stores/
│  └─ session-draft-store.ts
└─ service-worker/
   ├─ sw.ts
   └─ offline-queue.ts

public/
├─ icons/
├─ offline-foods/
└─ sounds/

tests/
├─ unit/
├─ integration/
├─ e2e/
└─ accessibility/
```

### 기술 적용 원칙

- Server Component를 기본으로 하고 상호작용이 필요한 영역만 Client Component로 만든다.
- React Query는 클라이언트 서버 상태와 mutation에 사용한다.
- Zustand는 진행 중 세션의 휘발성 상태에만 사용한다.
- Framer Motion은 화면 전환과 호흡 애니메이션에 사용하되 `prefers-reduced-motion`을 존중한다.
- shadcn/ui는 복사 후 음칫 토큰과 접근성 기준에 맞게 수정한다.
- Tailwind CSS v4의 CSS 변수 기반 토큰을 `globals.css`에 정의한다.
- PWA 캐시는 앱 셸, 기본 음식 에셋, 안전 문구에 한정하고 사용자 기록 응답은 공용 캐시에 넣지 않는다.

---

## 10. 디자인 시스템

### 10.1 방향

Apple Health의 명료한 정보 구조, Calm의 여백과 호흡, Headspace의 친근함, Notion의 절제된 카드 구조를 결합한다. 단, 특정 제품의 UI를 직접 복제하지 않는다.

### 10.2 컬러 토큰

```css
:root {
  --background: #F7F8F6;
  --surface: #FFFFFF;
  --surface-subtle: #F0F3EF;
  --foreground: #202521;
  --muted-foreground: #6D756F;
  --primary: #4F7664;
  --primary-foreground: #FFFFFF;
  --secondary: #DDE9E2;
  --accent: #D8D8F0;
  --border: #E3E7E3;
  --success-soft: #E2F0E8;
  --warning-soft: #F5ECD8;
  --focus-ring: #6D8F7E;
  --destructive: #B85C5C;
}
```

- 브랜드 기본은 세이지 그린으로 안정감과 돌봄을 표현한다.
- 변형 음식의 파랑/보라는 콘텐츠 영역에만 사용한다.
- 빨강은 데이터 감소나 식사 선택에 사용하지 않고 삭제 등 실제 위험 동작에만 쓴다.
- 다크 모드는 MVP 이후 제공하되 이미지 대비와 색 변형 효과를 별도 검수한다.

### 10.3 타이포그래피

- 한글: Pretendard Variable 또는 시스템 산세리프
- 숫자: tabular numbers 적용
- Display: 32/40, 700
- Title 1: 26/34, 700
- Title 2: 21/29, 650
- Body: 16/25, 400
- Label: 14/20, 600
- Caption: 13/18, 400
- 모바일 본문 최소 16px, 설명 최소 13px

### 10.4 간격과 레이아웃

- 4px 기반: 4, 8, 12, 16, 20, 24, 32, 40, 56
- 모바일 좌우 여백 20px
- 카드 내부 여백 20~24px
- 카드 간격 12~16px
- 최대 콘텐츠 폭 560px
- 하단 CTA는 safe-area를 포함해 최소 16px 여백

### 10.5 형태

- 기본 카드 radius 24px
- 버튼 radius 16px, 높이 52px
- 칩 radius 999px, 최소 높이 44px
- 그림자: `0 8px 30px rgba(32, 37, 33, 0.06)`
- 테두리와 약한 표면색을 우선하고 그림자를 남용하지 않는다.

### 10.6 모션

- 마이크로 전환: 180~240ms
- 카드/페이지 전환: 280~400ms
- easing: 부드러운 ease-out 계열
- 호흡 원: 들숨 4초 확대, 날숨 6초 축소
- 음식 이미지는 흔들거나 튀지 않고 천천히 색이 이동한다.
- Reduced Motion에서는 crossfade만 사용하고 호흡은 숫자/텍스트로 대체한다.

### 10.7 햅틱과 사운드

- 세션 시작: 가벼운 한 번
- 30초 단계 전환: 매우 약한 한 번
- 완료: 부드러운 두 번
- 성공 팡파르, 보상음, 실패음은 사용하지 않는다.
- 사운드는 기본 꺼짐을 권장한다.

### 10.8 문구 원칙

| 상황 | 권장 | 금지 |
|---|---|---|
| 시작 | 지금 상태를 잠깐 살펴볼까요? | 식욕을 이겨내세요 |
| 완료 | 90초의 틈을 만들었어요 | 참기 성공! |
| 먹기 선택 | 몸이 배고프다면 편안하게 먹어도 괜찮아요 | 결국 먹기로 했군요 |
| 충동 감소 | 충동이 조금 잦아들었어요 | 식욕 제거 완료 |
| 재발 | 다시 올라와도 자연스러워요 | 또 실패하지 마세요 |

### 10.9 접근성

- 모든 텍스트/핵심 컨트롤 WCAG AA 대비
- 터치 영역 최소 44×44px
- 색만으로 점수나 결과를 구분하지 않음
- 스크린리더용 타이머는 매초 읽지 않고 30초 단위로 알림
- 이미지 변형이 불편한 사용자를 위한 조용한 모드
- 한 손 사용을 고려해 주요 CTA를 하단에 배치
- 긴 한국어 문구에서 동적 글자 크기 200%까지 레이아웃 유지

---

## 11. MVP 범위

### 11.1 반드시 포함

**제품**

- 계정 없는 온보딩
- 8개 기본 음식 + 기타 입력
- 배고픔/충동 사전·사후 측정
- 안전 분기
- 검수된 음식 에셋 3개 이상/카테고리
- 6개 이상 변형 프리셋과 무작위 확대
- 90초 타이머와 3단계 안내
- 잠깐 카드 12개 이상
- 식사/지나감/모름 결과
- 오늘 및 7일 기록
- 설정: 조용한 모드, 모션 줄이기, 햅틱
- 기록 개별 삭제와 전체 데이터 삭제
- 설치 가능한 PWA 및 기본 오프라인 플로우

**품질**

- 모바일 Safari/Chrome 최신 2개 주요 버전
- 핵심 플로우 E2E 테스트
- 키보드/스크린리더 접근성 점검
- API 입력 검증, rate limit, 소유권 검증
- 오류 로깅과 개인정보를 제외한 제품 분석

### 11.2 MVP에서 제외

- 사용자 요청마다 실시간 생성형 AI 이미지 생성
- 소셜 기능, 리더보드, 친구 비교
- 칼로리/체중/식단 기록
- 웨어러블 및 HealthKit 연동
- 고도화된 ML 개인화
- 운영자가 개입하는 상담 기능
- 다국어, 다크 모드, 네이티브 앱

### 11.3 출시 단계

**0단계 — 프로토타입, 2주**

- Figma 수준의 클릭 가능한 핵심 플로우
- 사용자 5~7명과 문구, 배고픔 분기, 이미지 불쾌감 테스트

**1단계 — 알파, 3~4주**

- 로컬 저장 기반 PWA
- 기본 음식 4종, 변형 4종, 기록
- 팀 내부 접근성 및 안전성 리뷰

**2단계 — 비공개 베타, 3주**

- 서버 동기화, 8개 음식, 분석, 오류 추적
- 30~50명, 2주 사용성 테스트
- 가드레일 지표와 자유 피드백 확인

**3단계 — 공개 MVP**

- PWA 설치 흐름
- 개인정보 처리방침, 이용약관, 안전 안내
- 운영 에셋 검수 프로세스
- 고객 문의 및 신고 경로

### 11.4 출시 승인 기준

- 핵심 플로우 완료 성공률 95% 이상
- 이미지 로딩 실패 시 대체 경험 100% 제공
- 실제 배고픔 고점 사용자 식사 안내 분기 테스트 100% 통과
- “먹기” 결과가 실패로 집계되거나 표현되는 지점 0개
- Critical 접근성 오류 0개
- 데이터 삭제 요청 E2E 테스트 통과
- 운영 검수되지 않은 이미지가 사용자에게 노출될 가능성 0개

### 11.5 리서치 계획

**가설**

- 90초는 충동 순간에 시작하기 부담스럽지 않다.
- 비현실적 색상은 혐오 없이 자동적인 음식 자극을 약화한다.
- 두 점수 모델은 실제 배고픔을 더 안전하게 구분한다.
- 허용적 문구가 죄책감 없이 재사용을 높인다.

**인터뷰 질문**

- 앱을 열기 직전 어떤 일이 있었나요?
- 어느 순간 앱을 닫고 싶었나요?
- 이미지가 낯설게 느껴졌나요, 불쾌하게 느껴졌나요?
- “먹어도 괜찮다”는 안내를 어떻게 받아들였나요?
- 두 점수 중 구분하기 어려운 것이 있었나요?

**실험**

- 90초 단일형 vs 30초 후 선택 연장형
- 음식 이미지형 vs 조용한 모드
- 숫자 점수형 vs 언어 라벨형
- 잠깐 카드 자동 노출 vs 사용자 선택

---

## 12. 이후 확장 아이디어

### 12.1 개인화

- 시간대와 상황에 따라 가장 도움 된 잠깐 카드 우선 추천
- 사용자가 편안하게 느낀 색상 강도 학습
- 반복 충동 패턴을 “문제”가 아니라 생활 리듬 인사이트로 제공
- 생리 주기, 수면 부족 등 사용자가 직접 선택한 컨텍스트 반영

### 12.2 더 다양한 감각 전환

- 이미지 없이 사용하는 60초 소리 풍경
- 촉각 중심 호흡 햅틱
- 음식 이미지가 천천히 추상 도형으로 변하는 전환
- AR을 이용해 눈앞의 음식을 저채도 모드로 잠깐 보기

### 12.3 식사 지원

- 사용자가 저장한 “편안한 식사” 목록
- 늦은 밤, 업무 중, 외출 중처럼 상황별 간단한 선택지
- 특정 영양소나 칼로리가 아닌 만족감·편안함 중심의 식사 회고
- 원하는 음식을 천천히 먹도록 돕는 mindful eating 모드

### 12.4 플랫폼

- iOS/Android 네이티브 래퍼 또는 React Native 확장
- 위젯과 잠금 화면 빠른 시작
- Apple Watch/Wear OS 90초 호흡
- HealthKit/Health Connect는 수면 등 사용자가 명시적으로 선택한 데이터만 연동

### 12.5 안전 및 전문성

- 임상 심리·영양 전문가와 문구 및 개입 프로토콜 공동 검수
- 고위험 반복 패턴 감지 시 진단 없이 도움받기 안내
- 국가별 신뢰할 수 있는 전문 지원 정보 연결
- 안전성 자문위원회와 정기 콘텐츠 리뷰

### 12.6 운영 도구

- 음식 에셋 검수 큐
- 프리셋별 불쾌감/도움 됨 비율 모니터링
- 안전 문구 A/B 테스트 승인 프로세스
- 콘텐츠 버전 관리와 즉시 롤백

### 12.7 수익 모델

핵심 안전 기능과 기본 세션은 무료로 유지한다.

- 무료: 모든 핵심 개입, 기본 기록, 안전 분기
- 선택형 구독: 추가 사운드, 고급 리포트, 다기기 동기화, 테마
- 광고, 음식 배달 제휴, 체중 감량 상품 제휴는 제품 목적과 충돌하므로 제외

---

## 최종 제품 원칙

음칫의 목표는 사용자가 음식을 거부하게 만드는 것이 아니다. 사용자가 자동적인 충동에서 잠깐 벗어나 자신의 몸을 확인하고, 먹든 먹지 않든 스스로 선택했다고 느끼게 하는 것이다. 따라서 “먹기”와 “지나가기”는 모두 동등하게 올바른 완료 상태이며, 제품의 모든 지표·문구·화면은 이 원칙을 유지해야 한다.
