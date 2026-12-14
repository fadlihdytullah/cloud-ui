import { readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Metadata } from "next"

import { Command, DocPage, DocSection, ImportCode, Pager, SourceDetails } from "../../../doc"
import { blocks, pages } from "../../../nav"
import { Screen } from "../../../screen"

export const dynamicParams = false

export function generateStaticParams() {
  return blocks.map((item) => ({ name: item.name }))
}

const find = (name: string) => blocks.find((item) => item.name === name)!

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  return { title: `${find((await params).name).title} · Cloud UI` }
}

export default async function Page({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const item = find(name)
  const source = await readFile(join(process.cwd(), "registry", "blocks", `${name}.tsx`), "utf8")
  const index = pages.findIndex((page) => page.href === `/docs/blocks/${name}`)

  return (
    <DocPage eyebrow="Blocks" title={item.title} description={item.description} wide>
      <Screen src={`/blocks/${name}`} title={item.title} />

      <DocSection id="install" title="Installation" description="Copies the block into components/blocks with the primitives it uses.">
        <Command>{`npx shadcn@latest add @cloud-ui/${name}`}</Command>
      </DocSection>

      <DocSection id="usage" title="Usage">
        <ImportCode source={source} from={`@/components/blocks/${name}`} />
      </DocSection>

      <DocSection id="source" title="Source" description="The exact file your app gets. Change it freely once it is copied.">
        <SourceDetails source={source} path={`components/blocks/${name}.tsx`} />
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
