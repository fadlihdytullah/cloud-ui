import { Button } from "@/components/ui/button"

export default function ButtonDisabled() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="primary" disabled>
        Create invoice
      </Button>
      <Button disabled>Save draft</Button>
      <Button variant="outline" disabled>
        Export CSV
      </Button>
    </div>
  )
}
