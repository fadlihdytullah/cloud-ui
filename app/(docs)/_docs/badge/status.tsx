import { Badge } from "@/components/ui/badge"

export default function BadgeStatus() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success">Running</Badge>
      <Badge variant="warning">Building</Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="secondary">Stopped</Badge>
    </div>
  )
}
