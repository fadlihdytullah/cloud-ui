import { ProjectsPage } from "@/components/pages/projects"

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string | string[]; status?: string | string[] }> }) {
  const { page, status } = await searchParams
  return <ProjectsPage page={typeof page === "string" ? Number(page) : undefined} status={typeof status === "string" ? status : undefined} />
}
