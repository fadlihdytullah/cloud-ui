import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { docs } from "@/app/(docs)/_docs"
import { components } from "@/app/(docs)/nav"

export const dynamic = "force-static"

const read = (...path: string[]) => readFile(join(process.cwd(), ...path), "utf8")
const list = (items: string[]) => items.map((text) => `- ${text}`).join("\n")

export async function GET() {
  const rules = await read("registry", "base", "AGENTS.md")
  const sections = await Promise.all(
    components.map(async (item) => {
      const doc = docs[item.name]
      if (!doc) return `## ${item.title}\n\n${item.description}`
      const examples = await Promise.all(
        doc.examples.map(async (example, index) => {
          const code = (await read("app", "(docs)", "_docs", item.name, `${example.slug}.tsx`)).replace(/^"use client"\n\n/, "")
          const name = index ? `${item.name}-demo-${example.slug}` : `${item.name}-demo`
          return `### ${example.title} (@cloud-ui/${name})\n\n${example.description ? `${example.description}\n\n` : ""}\`\`\`tsx\n${code}\`\`\``
        })
      )
      const api = doc.api
        .filter((part) => part.rows.length)
        .map((part) => `${part.name}:\n${list(part.rows.map(([prop, type, value, text]) => `\`${prop}\` (${type}${value ? `, default ${value}` : ""}): ${text}`))}`)
      return [
        `## ${item.title}`,
        item.description,
        `Install: \`npx shadcn@latest add @cloud-ui/${item.name}\``,
        `\`\`\`tsx\n${doc.usage}\n\`\`\``,
        ...(api.length ? [`### API\n\n${api.join("\n\n")}`] : []),
        `### Do\n\n${list(doc.dos)}`,
        `### Don't\n\n${list(doc.donts)}`,
        `### Accessibility\n\n${list(doc.accessibility)}`,
        ...examples,
      ].join("\n\n")
    })
  )
  const text = ["# Cloud UI: full text for agents", rules, "# Components", ...sections].join("\n\n")
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } })
}
