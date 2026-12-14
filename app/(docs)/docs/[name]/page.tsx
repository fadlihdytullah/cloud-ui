import { readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Metadata } from "next"

import { Demo } from "../../../demos"
import { Command, DocPage, DocSection, ImportCode, Pager, SourceDetails } from "../../doc"
import { components, pages } from "../../nav"

export const dynamicParams = false

export function generateStaticParams() {
  return components.map((item) => ({ name: item.name }))
}

const find = (name: string) => components.find((item) => item.name === name)!

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  return { title: `${find((await params).name).title} · Cloud UI` }
}


export default async function Page({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const item = find(name)
  const source = await readFile(join(process.cwd(), "registry", "ui", `${name}.tsx`), "utf8")
  const index = pages.findIndex((page) => page.href === `/docs/${name}`)

  return (
    <DocPage
      eyebrow="Components"
      title={item.title}
      description={item.description}
      toc={[
        { id: "preview", title: "Preview" },
        { id: "install", title: "Installation" },
        { id: "usage", title: "Usage" },
        { id: "source", title: "Source" },
      ]}
    >
      <DocSection id="preview" title="Preview">
        <div
          data-demo={name}
          className="bg-dots flex min-h-56 items-center justify-center rounded-xl border bg-card p-6 sm:p-12"
        >
          <div className="flex w-full flex-col items-center">
            <Demo name={name} />
          </div>
        </div>
      </DocSection>

      <DocSection id="install" title="Installation" description="Copies the file into components/ui. Dependencies come with it.">
        <Command>{`npx shadcn@latest add @cloud-ui/${name}`}</Command>
      </DocSection>

      <DocSection id="usage" title="Usage">
        <ImportCode source={source} from={`@/components/ui/${name}`} />
      </DocSection>

      <DocSection id="source" title="Source" description="The exact file your app gets. Change it freely once it is copied.">
        <SourceDetails source={source} path={`components/ui/${name}.tsx`} />
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
