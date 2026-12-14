import { Alert, AlertTitle } from "@/components/ui/alert"

export default function AlertTitleOnly() {
  return (
    <Alert className="w-full max-w-md">
      <AlertTitle>This project is read-only while the transfer is pending.</AlertTitle>
    </Alert>
  )
}
