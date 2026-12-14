import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertAction() {
  return (
    <Alert variant="warning" className="w-full max-w-md">
      <AlertTitle>Your card expires this month</AlertTitle>
      <AlertDescription>Update it before 1 January so the next invoice goes through.</AlertDescription>
      <Button variant="outline" size="sm" className="mt-2 w-fit">
        Update card
      </Button>
    </Alert>
  )
}
