import { ProjectsPage } from "@/components/pages/projects"

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  const { page } = await searchParams
  return <ProjectsPage page={typeof page === "string" ? Number(page) : undefined} />
}
