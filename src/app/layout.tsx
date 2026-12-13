import type { Metadata } from "next"
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css"
import type { ReactNode } from "react"
import { AppProviders } from "../presentation/providers/AppProviders.tsx"
import "./globals.css"

export const metadata: Metadata = {
  title: "스펙트럼 덱 | 10장의 카드로 찾는 나의 지향성",
  description:
    "10장의 상황 카드를 넘기며 13가지 성적 및 로맨틱 지향성 스펙트럼을 브라우저 안에서 안전하게 탐색합니다.",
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
