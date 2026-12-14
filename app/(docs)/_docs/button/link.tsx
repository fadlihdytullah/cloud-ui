import { AppLink } from "@/lib/ui-router"
import { buttonVariants } from "@/components/ui/button"

export default function ButtonLink() {
  return (
    <AppLink href="#link" className={buttonVariants({ variant: "outline" })}>
      Open billing
    </AppLink>
  )
}
