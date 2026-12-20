import { Separator } from "@/components/ui/separator"

export default function SeparatorBasic() {
  return (
    <div className="w-full max-w-xs text-sm">
      <p className="font-medium">Harbor &amp; Pine</p>
      <p className="text-muted-foreground">Billing and plans</p>
      <Separator className="my-3" />
      <div className="flex h-5 items-center gap-3">
        <span>Plans</span>
        <Separator orientation="vertical" />
        <span>Invoices</span>
        <Separator orientation="vertical" />
        <span>Usage</span>
      </div>
    </div>
  )
}
