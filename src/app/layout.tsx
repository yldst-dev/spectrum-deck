import type { Metadata, Viewport } from "next"
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css"
import type { ReactNode } from "react"
import { AppProviders } from "../presentation/providers/AppProviders.tsx"
import "./globals.css"

const SITE_URL = "https://spectrum-deck-ruddy.vercel.app"
const SITE_TITLE = "스펙트럼 덱 | 10장의 카드로 찾는 나의 지향성"
const SITE_DESCRIPTION =
  "10장의 상황 카드를 넘기며 13가지 성적 및 로맨틱 지향성 스펙트럼을 브라우저 안에서 안전하게 탐색합니다."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "스펙트럼 덱",
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "스펙트럼 덱 10장 카드 테스트 미리보기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
}

export const viewport: Viewport = {
  themeColor: "#17191E",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
