import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertVariants() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <AlertTitle>Maintenance on 20 December</AlertTitle>
        <AlertDescription>Databases in Frankfurt restart between 02:00 and 02:15 UTC.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Domain verified</AlertTitle>
        <AlertDescription>shop.harbor.example now points to this project.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>90% of your bandwidth is used</AlertTitle>
        <AlertDescription>Upgrade before 31 December to avoid throttling.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>The last deploy failed</AlertTitle>
        <AlertDescription>The build ran out of memory. Raise the build size and try again.</AlertDescription>
      </Alert>
    </div>
  )
}
