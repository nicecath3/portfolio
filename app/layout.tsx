import { JetBrains_Mono, Noto_Sans_KR, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Metadata } from 'next';

// 본문(라틴): Space Grotesk / 코드·라벨: JetBrains Mono — DESIGN.md 타이포 규칙
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
});

// 위 두 폰트에 한글 글리프가 없어 한글은 Noto Sans KR로 받음 (unicode-range로 필요한 조각만 로드)
const notoSansKr = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  subsets: ['latin'],
  preload: false,
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: '김경률',
  url: 'https://kgrportfolio.vercel.app',
  jobTitle: 'Frontend Developer',
  knowsAbout: ['React', 'Next.js', 'TypeScript', 'Frontend Development'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansKr.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

const BASE_URL = 'https://kgrportfolio.vercel.app';

export const metadata: Metadata = {
  title: '김경률 | Frontend Developer',
  description:
    'React와 Next.js로 사용자 경험을 중심으로 한 인터랙티브 웹 애플리케이션을 개발하는 프론트엔드 개발자 김경률의 포트폴리오입니다.',
  keywords: [
    'Frontend Developer',
    '프론트엔드 개발자',
    'React',
    'Next.js',
    '김경률',
    'portfolio',
    '포트폴리오',
  ],
  authors: [{ name: '김경률' }],
  creator: '김경률',
  metadataBase: new URL(BASE_URL),
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    title: '김경률 | Frontend Developer',
    description:
      'React와 Next.js로 사용자 경험을 중심으로 한 인터랙티브 웹 애플리케이션을 개발하는 프론트엔드 개발자입니다.',
    url: BASE_URL,
    siteName: '김경률 포트폴리오',
  },
  twitter: {
    card: 'summary_large_image',
    title: '김경률 | Frontend Developer',
    description:
      'React와 Next.js로 사용자 경험을 중심으로 한 인터랙티브 웹 애플리케이션을 개발하는 프론트엔드 개발자입니다.',
  },
};
