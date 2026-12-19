import { Breadcrumb } from "@/components/ui/breadcrumb"

export default function BreadcrumbDeepPath() {
  return (
    <Breadcrumb
      maxItems={3}
      items={[
        { label: "Catalog", href: "/catalog" },
        { label: "Skincare", href: "/catalog/skincare" },
        { label: "Serums", href: "/catalog/skincare/serums" },
        { label: "Vitamin C", href: "/catalog/skincare/serums/vitamin-c" },
        { label: "Serum 30 ml" },
      ]}
    />
  )
}
