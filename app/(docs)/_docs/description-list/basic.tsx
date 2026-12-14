import { Badge } from "@/components/ui/badge"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"

export default function DescriptionListBasic() {
  return (
    <DescriptionList className="w-full max-w-md">
      <DescriptionItem label="Customer">Oru Studio</DescriptionItem>
      <DescriptionItem label="Status">
        <Badge variant="warning">Due Friday</Badge>
      </DescriptionItem>
      <DescriptionItem label="Amount">$4,970.25</DescriptionItem>
      <DescriptionItem label="Issued">12 Dec 2026</DescriptionItem>
    </DescriptionList>
  )
}
