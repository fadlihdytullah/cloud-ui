import { ExampleShell, settingsNav } from "../../shell"
import { SettingsSample } from "./settings"

export function generateStaticParams() {
  return [{ section: [] }, { section: ["members"] }, { section: ["usage"] }, { section: ["notifications"] }]
}

export default async function Page({ params }: { params: Promise<{ section?: string[] }> }) {
  const { section = [] } = await params

  return (
    <ExampleShell subNav={settingsNav}>
      <div className="max-w-2xl">
        <SettingsSample section={section[0] ?? "general"} />
      </div>
    </ExampleShell>
  )
}
