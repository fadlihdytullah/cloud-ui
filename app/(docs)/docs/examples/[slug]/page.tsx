import type { Metadata } from "next"

import { DocPage, Pager } from "../../../doc"
import { examples, pages } from "../../../nav"
import { Screen } from "../../../screen"

export const dynamicParams = false

const slugOf = (src: string) => src.split("/").pop()!

export function generateStaticParams() {
  return examples.map((item) => ({ slug: slugOf(item.src) }))
}

const find = (slug: string) => examples.find((item) => slugOf(item.src) === slug)!

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: `${find((await params).slug).title} · Cloud UI` }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const item = find((await params).slug)
  const index = pages.findIndex((page) => page.href === item.href)

  return (
    <DocPage eyebrow="Sample pages" title={item.title} description={item.description} wide>
      <Screen src={item.src} title={item.title} />
      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
