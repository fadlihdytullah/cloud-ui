import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export default function SheetDetails() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>View deployment</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>dpl_8f2a1c</SheetTitle>
          <SheetDescription>harbor-storefront, deployed 12 minutes ago.</SheetDescription>
        </SheetHeader>
        <DescriptionList className="mx-4">
          <DescriptionItem label="Branch">main</DescriptionItem>
          <DescriptionItem label="Commit">Fix checkout rounding</DescriptionItem>
          <DescriptionItem label="Region">Singapore</DescriptionItem>
          <DescriptionItem label="Build time">48 s</DescriptionItem>
        </DescriptionList>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
          <Button variant="primary">Redeploy</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
