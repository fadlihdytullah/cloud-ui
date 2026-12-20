import { CustomersPage } from "@/components/pages/customers"

export default function Page({ tab, status }: { tab?: string; status?: string }) {
  return <CustomersPage tab={tab} status={status} />
}
