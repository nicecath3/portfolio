# Design

<!-- impeccable:design-schema 1 -->

## World

이슈 트래커 / 지라-린어(Jira·Linear) 보드. 포트폴리오를 "채용 담당자가 매일 쓰는 이슈 트래커" 언어로 번역한다: 섹션은 보드 컬럼, 경력·프로젝트 항목은 티켓 카드, 정량 임팩트는 계기판 숫자처럼 강조한다.

- **THESIS**: 포트폴리오를 자기소개가 아니라 "심사 가능한 보드"로 제시한다. 흔한 다크모드 터미널 포트폴리오(이 카테고리의 기본값)는 피하고, 평가자가 실제로 매일 보는 업무 도구의 문법을 쓴다.
- **OWN-WORLD**: 어두운 네이비(`--bg-primary #050810`) 바탕에 파란 액센트(`--accent-cyan #4c9aff`)가 상태·링크·브랜드를 전담. 상태 컬러는 역할별로 고정: 완료/배포(`--status-done #36b37e`), 진행(`--status-progress #4c9aff`), 비공개(`--status-locked #8993a4`). 타이포는 기존 Space Grotesk(본문)·JetBrains Mono(이슈 키, 라벨, 코드)를 유지 — 이미 개발 도구 문맥에 맞아 교체하지 않음.
- **STORY**: 방문자는 보드를 훑으며 "티켓"마다 상태(배포됨/비공개)와 실무 임팩트 수치를 읽고, Live/GitHub 버튼으로 바로 검증한다.
- **FIRST VIEWPORT**: 히어로를 "EPIC 티켓"으로 제시 — 좌측 타이핑 소개, 우측 `developer.tsx` 코드 카드에 이슈 키 칩(`KGR-1`)을 붙여 세계관을 즉시 드러낸다.
- **FORM**: `impeccable concept-seed --scope direction`의 롤에서 카탈로그 챌린저 6개(야경 도시, 잠든 도시, 스티커 앨범, 방송 신호 장애, CRT 아케이드, 세븐 세그먼트)는 채용 담당자의 세계에서 나온 것이 아니라 모두 기각(declined)했고, 직접 도출한 그라운디드 후보 7개 중 5번째(이슈 트래커/지라 보드)가 배정(assigned)되었다. IMPECCABLE'S PICK(배포 대시보드/CI 파이프라인)은 채팅에서 사용자에게 제시했으나 사용자가 추천안(이슈 트래커)을 선택.
- **FINISH**: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Component language

- **issue-key**: 모노스페이스, 무채색, `EXP-01`, `PRJ-03` 형태. 모든 카드 좌상단에 표기.
- **status-pill**: 점 + 대문자 모노 라벨. `--done`(초록, 배포됨), `--progress`(파랑, 진행중/작성중), `--locked`(회색, 비공개).
- **stat-chip**: 작업 설명 텍스트 안의 `%` 수치를 자동으로 감지해 굵은 모노 칩으로 강조(계기판 판독값 느낌).
- **section header**: "BOARD" 킥커 + 섹션명 + 항목 수 배지 + 언더라인. 보드 컬럼 헤더처럼 동작.

## Responsive rules

- 브레이크포인트: 모바일 ≤640px, 태블릿 641–1024px, 데스크톱 >1024px.
- 내비게이션: ≤768px에서 텍스트 메뉴 대신 햄버거 버튼 + 드롭다운 메뉴로 전환(신규 추가; 이전에는 모바일 메뉴가 없었음).
- 히어로/문의 2단 그리드: ≤1024px(히어로), ≤900px(문의)에서 1열로 스택.
- 경력 티켓 그리드: 데스크톱 2열 → 태블릿·모바일 1열.
- 프로젝트 카드 그리드: 데스크톱 3열 → 태블릿 2열 → 모바일 1열.
- 섹션 좌우 상하 패딩(`section-pad`)은 모바일에서 120px→72px로 축소.

## Known gaps / not addressed

- 경력 섹션의 모든 세부 프로젝트는 재직사 소유 비공개 자산이라 라이브 링크를 제공하지 않음(의도된 정책, PRODUCT.md 참조) — "비공개" 상태 배지로 투명하게 표시.
- 풀 impeccable 파이프라인(결정 페이지 서버, 이미지 시안 생성, finish-reviewer/문서화 서브에이전트)은 개인 프로젝트 규모에 맞춰 생략하고, 채팅 내 구조화 질문 + 직접 반응형 검증(브라우저 패널에서 데스크톱/태블릿/모바일 DOM·computed style 확인)으로 대체했음을 사용자에게 고지함.
