export interface projectType {
  id: string;
  title: string;
  description: string[];
  stack: string[];
  github: string;
  live: string;
}

export const projects: projectType[] = [
  {
    id: '01',
    title: '포트폴리오 웹사이트',
    description: [
      '이슈 트래커 보드 테마로 경력·프로젝트를 티켓 카드 형태로 구성',
      '경력별 실제 화면 캡처 갤러리와 키보드·모달 접근성을 갖춘 라이트박스',
      'Resend API 문의 폼, metadata·sitemap·robots·JSON-LD 기반 SEO 구성',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'SCSS',
      'Resend',
      'GitHub',
      'Vercel',
    ],
    github: 'https://github.com/nicecath3/portfolio',
    live: 'https://kgrportfolio.vercel.app/web',
  },
  {
    id: '02',
    title: 'CryptoSim — 가상 코인 투자 시뮬레이터',
    description: [
      '업비트 실시간 WebSocket 기반 전 코인 시세 스트리밍, SVG 캔들 차트 (7개 단위)',
      '시장가·지정가 주문, 미체결 주문 관리, 수수료 계산, 보유 코인 수익률 관리',
      '업비트 REST API 429 오류를 Next.js Route Handler 서버 프록시로 해결',
    ],
    stack: ['Next.js', 'TypeScript', 'SCSS', 'WebSocket', 'GitHub', 'Vercel'],
    github: 'https://github.com/nicecath3/crypto-dashboard',
    live: 'https://kgrcrypto.vercel.app',
  },
  {
    id: '03',
    title: 'RandomTrip — 랜덤 여행지 추천 서비스',
    description: [
      'SVG 지도 기반 2단계 룰렛(도 → 시·군)과 도로 표지판 결과 화면',
      '카카오 로컬 API 관광지·맛집·카페 최대 45개, OpenWeather 5일 예보',
      'URL 공유 링크·뒤로가기 기록, 키보드 선택·화면낭독기 알림 등 접근성 대응',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'SCSS',
      'd3-geo',
      'topojson',
      'Kakao API',
      'OpenWeather API',
      'GitHub',
      'Vercel',
    ],
    github: 'https://github.com/nicecath3/random-trip',
    live: 'https://kgrrt.vercel.app',
  },
  {
    id: '04',
    title: 'SkinQuiz — 피부타입 진단 & 화장품 추천 서비스',
    description: [
      '7가지 질문 기반 피부타입 분석 후 맞춤 화장품 추천',
      'Supabase Auth 이메일 로그인, 찜하기, 피부 기록 저장',
      '피부타입별 탭 탐색, 비로그인 퀴즈 이용 지원',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Supabase',
      'GitHub',
      'Vercel',
    ],
    github: 'https://github.com/nicecath3/skincare-quiz',
    live: 'https://kgrsq.vercel.app',
  },
  {
    id: '05',
    title: '증시 캘린더 — 한국·미국 증시 일정 캘린더',
    description: [
      '네 마녀의 날·FOMC·CPI 등 증시 변동성 일정을 월별 캘린더와 변동성 지도로 시각화',
      '시장 예상·실제 발표 결과 비교, 주식 용어 사전과 연간 일정 페이지 제공',
      'GitHub Actions + Claude가 매일 밤 웹 검색으로 데이터 갱신 후 Vercel 자동 배포',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Claude Code',
      'GitHub Actions',
      'GitHub',
      'Vercel',
    ],
    github: 'https://github.com/nicecath3/stock-calendar',
    live: 'https://kgrstock.vercel.app',
  },
  {
    id: '06',
    title: '잇다 — 팀 일정 캘린더',
    description: [
      '반복 일정(이 일정만·이후·전체 수정), 시간대·서머타임, 공휴일·음력을 라이브러리 없이 직접 계산',
      '끌어서 옮기기·되돌리기, 직접 만든 가상 스크롤로 일정 1만 개 목록 전환 2.1초 → 0.13초',
      'Supabase RLS 권한·트랜잭션 저장·동시 수정 충돌 감지·실시간 반영, 단위·DB·E2E 테스트',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Storybook',
      'Vitest',
      'Playwright',
      'GitHub',
      'Vercel',
    ],
    github: 'https://github.com/nicecath3/team-calendar',
    live: 'https://kgrcalendar.vercel.app',
  },
];
