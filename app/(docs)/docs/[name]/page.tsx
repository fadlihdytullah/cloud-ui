import { readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Metadata } from "next"

import { Demo } from "../../../demos"
import { docs } from "../../_docs"
import { Code, Command, DocPage, DocSection, Example, Guidelines, ImportCode, Pager, PropsTable, SourceDetails, prose } from "../../doc"
import { components, pages } from "../../nav"

export const dynamicParams = false

export function generateStaticParams() {
  return components.map((item) => ({ name: item.name }))
}

const find = (name: string) => components.find((item) => item.name === name)!

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  return { title: `${find((await params).name).title} · Cloud UI` }
}

const read = (...path: string[]) => readFile(join(process.cwd(), ...path), "utf8")

export default async function Page({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const item = find(name)
  const doc = docs[name]
  const source = await read("registry", "ui", `${name}.tsx`)
  const index = pages.findIndex((page) => page.href === `/docs/${name}`)
  const examples = await Promise.all(
    (doc?.examples ?? []).map(async (example) => ({
      ...example,
      id: `example-${example.slug}`,
      code: (await read("app", "(docs)", "_docs", name, `${example.slug}.tsx`)).replace(/^"use client"\n\n/, ""),
    }))
  )
  const [hero, ...rest] = examples
  const also = (item.registryDependencies ?? []).map((dep) => dep.replace("@cloud-ui/", "")).filter((dep) => dep !== "utils")

  const toc = [
    { id: "preview", title: "Preview" },
    { id: "install", title: "Installation" },
    { id: "usage", title: "Usage" },
    ...(rest.length ? [{ id: "examples", title: "Examples" }, ...rest.map(({ id, title }) => ({ id, title: `· ${title}` }))] : []),
    ...(doc ? [{ id: "api", title: "API reference" }, { id: "guidelines", title: "Guidelines" }, { id: "accessibility", title: "Accessibility" }] : []),
    { id: "source", title: "Source" },
  ]

  return (
    <DocPage eyebrow="Components" title={item.title} description={item.description} toc={toc}>
      <DocSection id="preview" title="Preview" description={hero?.description}>
        <div data-demo={name}>
          {hero ? (
            <Example code={hero.code}>
              <hero.Component />
            </Example>
          ) : (
            <div className="bg-dots flex min-h-56 items-center justify-center rounded-xl border bg-card p-6 sm:p-12">
              <div className="flex w-full flex-col items-center">
                <Demo name={name} />
              </div>
            </div>
          )}
        </div>
      </DocSection>

      <DocSection
        id="install"
        title="Installation"
        description={
          also.length ? `Copies the file into components/ui, with ${also.join(", ")} and the npm dependencies.` : "Copies the file into components/ui. Dependencies come with it."
        }
      >
        <Command>{`npx shadcn@latest add @cloud-ui/${name}`}</Command>
      </DocSection>

      <DocSection id="usage" title="Usage">
        <ImportCode source={source} from={`@/components/ui/${name}`} />
        {doc && <Code title="Usage">{doc.usage}</Code>}
      </DocSection>

      {rest.length > 0 && (
        <DocSection id="examples" title="Examples">
          <div className="flex flex-col gap-10">
            {rest.map((example) => (
              <Example key={example.slug} id={example.id} title={example.title} description={example.description} code={example.code}>
                <example.Component />
              </Example>
            ))}
          </div>
        </DocSection>
      )}

      {doc && (
        <>
          <DocSection id="api" title="API reference" description="Props this registry adds or sets. Everything else passes through to Base UI.">
            <div className="flex flex-col gap-6">
              {doc.api.map((part) => (
                <PropsTable key={part.name} name={part.name} base={part.base} rows={part.rows} />
              ))}
            </div>
          </DocSection>

          <DocSection id="guidelines" title="Guidelines">
            <Guidelines dos={doc.dos} donts={doc.donts} />
          </DocSection>

          <DocSection id="accessibility" title="Accessibility">
            <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm marker:text-muted-foreground">
              {doc.accessibility.map((text) => (
                <li key={text}>{prose(text)}</li>
              ))}
            </ul>
          </DocSection>
        </>
      )}

      <DocSection id="source" title="Source" description="The exact file your app gets. Change it freely once it is copied.">
        <SourceDetails source={source} path={`components/ui/${name}.tsx`} />
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
