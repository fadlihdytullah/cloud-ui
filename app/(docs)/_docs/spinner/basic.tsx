import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerInButton() {
  return (
    <Button variant="primary" disabled aria-busy>
      <Spinner />
      Saving
    </Button>
  )
}
