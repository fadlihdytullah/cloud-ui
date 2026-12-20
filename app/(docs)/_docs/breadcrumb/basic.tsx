import { Breadcrumb } from "@/components/ui/breadcrumb"

export default function BreadcrumbBasic() {
  return (
    <Breadcrumb
      items={[
        { label: "Catalog", href: "/catalog" },
        { label: "Products", href: "/catalog/products" },
        { label: "Serum 30 ml" },
      ]}
    />
  )
}
