import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"

export default function DescriptionListLong() {
  return (
    <DescriptionList className="w-full max-w-md">
      <DescriptionItem label="Connection string">
        <code className="font-mono text-xs">postgres://app:••••@db-sg-1.internal.harbor.dev:5432/storefront_production</code>
      </DescriptionItem>
      <DescriptionItem label="Backups">Daily at 02:00 UTC, kept for 14 days</DescriptionItem>
    </DescriptionList>
  )
}
