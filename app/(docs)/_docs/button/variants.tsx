import { Button } from "@/components/ui/button"

export default function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="primary">Create invoice</Button>
      <Button>Save draft</Button>
      <Button variant="outline">Export CSV</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="link">View history</Button>
    </div>
  )
}
