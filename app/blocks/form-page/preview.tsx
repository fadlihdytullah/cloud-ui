"use client"

import { useState } from "react"
import type { DateRange } from "react-day-picker"

import { FormActions, FormPage, FormSection } from "@/registry/blocks/form-page"
import { PageHeader, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle } from "@/registry/blocks/page-header"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DateRangePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Switch } from "@/components/ui/switch"

export function FormPagePreview() {
  const [period, setPeriod] = useState<DateRange>()
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <PageHeader>
        <PageHeaderHeading>
          <Breadcrumb items={[{ label: "Coupons", href: "/blocks/form-page" }, { label: "Create coupon" }]} />
          <PageHeaderTitle>Create coupon</PageHeaderTitle>
          <PageHeaderDescription>Customers enter the code at checkout.</PageHeaderDescription>
        </PageHeaderHeading>
      </PageHeader>
      <FormPage onSubmit={(event) => event.preventDefault()}>
        <FormSection title="Details" description="Name and code shown to your team and customers.">
          <Field>
            <FieldLabel>Coupon name</FieldLabel>
            <Input required name="name" />
            <FieldError match="valueMissing">Enter a coupon name.</FieldError>
          </Field>
          <Field>
            <FieldLabel>Coupon code</FieldLabel>
            <Input required name="code" pattern="[A-Za-z0-9]+" />
            <FieldDescription>Letters and numbers, no spaces.</FieldDescription>
            <FieldError match="valueMissing">Enter a code customers can type.</FieldError>
            <FieldError match="patternMismatch">Use letters and numbers only.</FieldError>
          </Field>
        </FormSection>
        <FormSection title="Discount">
          <Field>
            <FieldLabel>Max. discount</FieldLabel>
            <InputGroup>
              <InputGroupAddon>Rp</InputGroupAddon>
              <InputGroupInput name="max" inputMode="numeric" placeholder="0" className="text-right tabular-nums" />
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel>Period</FieldLabel>
            <DateRangePicker name="period" value={period} onValueChange={setPeriod} className="w-full" />
          </Field>
          <label className="flex items-center gap-2.5 text-sm">
            <Switch /> Publish coupon
          </label>
        </FormSection>
        <FormActions>
          <Button type="button">Cancel</Button>
          <Button type="submit" variant="primary">
            Create coupon
          </Button>
        </FormActions>
      </FormPage>
    </div>
  )
}
