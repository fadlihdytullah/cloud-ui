import { queryInvoices } from "./data"
import { DataTablePreview } from "./preview"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams

  return (
    <div data-block="data-table">
      <DataTablePreview {...queryInvoices(params)} state={typeof params.state === "string" ? params.state : ""} />
    </div>
  )
}
