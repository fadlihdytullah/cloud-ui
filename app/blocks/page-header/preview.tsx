"use client"

import { PlusIcon } from "lucide-react"

import { PageHeader, PageHeaderActions, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle } from "@/registry/blocks/page-header"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"

export function PageHeaderPreview() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHeader>
        <PageHeaderHeading>
          <Breadcrumb items={[{ label: "Catalog", href: "/catalog" }, { label: "Products" }]} />
          <PageHeaderTitle>Products</PageHeaderTitle>
          <PageHeaderDescription>Everything you sell, with its price and stock.</PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="outline">Export</Button>
          <Button variant="primary">
            <PlusIcon />
            Create product
          </Button>
        </PageHeaderActions>
      </PageHeader>
      <p className="text-sm text-muted-foreground">Filters and the table go here.</p>
    </div>
  )
}
