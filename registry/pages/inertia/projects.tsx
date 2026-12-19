import { ProjectsPage } from "@/components/pages/projects"

export default function Page({ page, status }: { page?: number; status?: string }) {
  return <ProjectsPage page={page} status={status} />
}
