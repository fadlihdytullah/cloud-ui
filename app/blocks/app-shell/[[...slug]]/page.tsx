import { previewSlugs } from "./menu"
import { AppShellPreview } from "./preview"

export function generateStaticParams() {
  return previewSlugs.map((slug) => ({ slug }))
}

export default function Page() {
  return (
    <div data-block="app-shell">
      <AppShellPreview />
    </div>
  )
}
