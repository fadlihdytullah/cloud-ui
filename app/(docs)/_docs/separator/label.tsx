import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function SeparatorLabel() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Button variant="outline">Continue with Google</Button>
      <Separator>or with email</Separator>
    </div>
  )
}
