import { SettingsPage } from "@/components/pages/settings"

export function generateStaticParams() {
  return [{ section: [] }, { section: ["members"] }, { section: ["usage"] }, { section: ["notifications"] }]
}

export default async function Page({ params }: { params: Promise<{ section?: string[] }> }) {
  const { section = [] } = await params
  return <SettingsPage section={section[0]} />
}
