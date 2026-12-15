import { readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Metadata } from "next"

import { Code, Command, DocPage, DocSection, highlight, ImportCode, Pager, pre, Prose } from "../../../doc"
import { blocks, pages } from "../../../nav"
import { Screen } from "../../../screen"

export const dynamicParams = false

export function generateStaticParams() {
  return blocks.map((item) => ({ name: item.name }))
}

const find = (name: string) => blocks.find((item) => item.name === name)!

/** The block's section of docs/blocks.md, split into prose and code, so the docs and the markdown never drift. */
async function guide(name: string) {
  const markdown = await readFile(join(process.cwd(), "docs", "blocks.md"), "utf8")
  const section = markdown.split(/^## /m).find((part) => part.startsWith(`\`${name}\``))
  if (!section) return []
  return section
    .slice(section.indexOf("\n") + 1)
    .split(/^```(\w*)\n([\s\S]*?)^```$/m)
    .reduce<{ kind: "text" | "code"; lang?: string; body: string }[]>((parts, piece, index, all) => {
      if (index % 3 === 0) piece.split(/\n{2,}/).filter((text) => text.trim()).forEach((text) => parts.push({ kind: "text", body: text.trim().replace(/\n/g, " ") }))
      if (index % 3 === 2) parts.push({ kind: "code", lang: all[index - 1], body: piece.trimEnd() })
      return parts
    }, [])
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  return { title: `${find((await params).name).title} · Cloud UI` }
}

export default async function Page({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const item = find(name)
  const source = await readFile(join(process.cwd(), "registry", "blocks", `${name}.tsx`), "utf8")
  const parts = await guide(name)
  const index = pages.findIndex((page) => page.href === `/docs/blocks/${name}`)

  return (
    <DocPage eyebrow="Blocks" title={item.title} description={item.description} wide>
      <Screen
        src={`/blocks/${name}`}
        title={item.title}
        install={`npx shadcn@latest add @cloud-ui/${name}`}
        files={[{ path: `components/blocks/${name}.tsx`, code: source, html: await highlight(source, "tsx", `${pre} line-numbers`) }]}
      />

      <DocSection id="install" title="Installation" description="Copies the block into components/blocks with the primitives it uses.">
        <Command>{`npx shadcn@latest add @cloud-ui/${name}`}</Command>
      </DocSection>

      <DocSection id="usage" title="Usage">
        <ImportCode source={source} from={`@/components/blocks/${name}`} />
        {parts.map((part, index) =>
          part.kind === "text" ? (
            <Prose key={index}>{part.body}</Prose>
          ) : part.lang === "bash" ? (
            <Command key={index}>{part.body}</Command>
          ) : (
            <Code key={index} title="Example">
              {part.body}
            </Code>
          )
        )}
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
