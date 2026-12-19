import { CustomersPage } from "@/components/pages/customers"

export const metadata = { title: "Oru Studio · Customers" }

export default async function Page({ searchParams }: { searchParams: Promise<{ tab?: string | string[]; status?: string | string[] }> }) {
  const { tab, status } = await searchParams
  return <CustomersPage tab={typeof tab === "string" ? tab : undefined} status={typeof status === "string" ? status : undefined} />
}
