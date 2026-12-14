import { Alert, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function AlertFormError() {
  return (
    <form className="flex w-full max-w-sm flex-col gap-4">
      <Alert variant="destructive">
        <AlertTitle>That email or password is wrong.</AlertTitle>
      </Alert>
      <Field invalid>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" defaultValue="rani@shop.harbor.example" />
      </Field>
      <Button type="button" variant="primary">
        Sign in
      </Button>
    </form>
  )
}
