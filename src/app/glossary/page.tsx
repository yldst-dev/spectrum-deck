import { Suspense } from "react"
import { GlossaryPageView } from "../../presentation/components/game/GlossaryPageView.tsx"

export default function GlossaryPage() {
  return (
    <Suspense fallback={null}>
      <GlossaryPageView />
    </Suspense>
  )
}
