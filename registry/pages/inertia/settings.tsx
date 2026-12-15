import { SettingsPage } from "@/components/pages/settings"

/** Route: Route::get('/examples/settings/{section?}', fn (?string $section = null) => Inertia::render('examples/settings', ['section' => $section])) */
export default function Page({ section }: { section?: string | null }) {
  return <SettingsPage section={section ?? undefined} />
}
