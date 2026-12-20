// @vitest-environment node
import { spawnSync } from "node:child_process"
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

import { afterAll, describe, expect, it } from "vitest"

import registry from "@/registry.json"

const folder = mkdtempSync(join(tmpdir(), "cloudui-rules-"))
afterAll(() => rmSync(folder, { recursive: true, force: true }))

function check(source: string) {
  const file = join(folder, "page.tsx")
  writeFileSync(file, source)
  return spawnSync("node", ["scripts/check-rules.mjs", "--app", file], { encoding: "utf8" })
}

describe("app rule check", () => {
  it.each([
    ['<div className="bg-[#0f172a]" />', "hardcoded colour"],
    ['<p className="text-zinc-500" />', "raw palette class"],
    ["<DialogTrigger asChild />", "asChild"],
    ['<div className="outline-none focus-visible:outline-2" />', "outline-none cancels"],
    ['import Link from "next/link"', "framework router"],
    ['import { useRouter } from "next/navigation"', "framework router"],
    ['import { Link, router } from "@inertiajs/react"', "framework router"],
    ["<button onClick={save}>Save</button>", "raw element"],
    ["<input\n  value={name} />", "raw element"],
    ["<table>", "raw element"],
    ['<input type="checkbox" checked={on} />', "raw element"],
    ["<textarea rows={3} />", "raw element"],
    ["function Combobox() {}", "component the registry has"],
    ["function DataTable() {}", "component the registry has"],
    ["export const Button = () => null", "component the registry has"],
    ['import {\n  Link,\n  router,\n} from "@inertiajs/react"', "framework router"],
    ['import {\n  useRouter,\n} from "next/navigation"', "framework router"],
    ["<div style={{ color: 'oklch(0.7 0.1 200)' }} />", "hardcoded colour"],
    ['import { Form } from "@base-ui/react/form"', "Base UI Form directly"],
    ['import { useFieldRootContext } from "@base-ui/react/internals/field-root-context"', "Base UI internals"],
  ])("rejects %s", (source, message) => {
    const result = check(source)
    expect(result.status).toBe(1)
    expect(result.stderr).toContain(message)
  })

  it("accepts a screen built from the registry", () => {
    const result = check(`import { redirect, useSearchParams } from "next/navigation"
import { router } from "@inertiajs/react"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/blocks/data-table"
function ProjectTable() {
  return <form><input
    name="token"
    value={token}
    type="hidden"
  /><Button className="bg-primary">Save</Button></form>
}
`)
    expect(result.stderr).toBe("")
    expect(result.status).toBe(0)
  })
})

describe("form primitive", () => {
  it("is the only file in registry/ and app/ that imports Base UI Form", () => {
    const importers = ["registry", "app"].flatMap((root) =>
      readdirSync(root, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name))
        .map((entry) => join(entry.parentPath, entry.name))
        .filter((file) => /from ["']@base-ui\/react\/form["']/.test(readFileSync(file, "utf8")))
    )
    expect(importers).toEqual(["registry/ui/form.tsx"])
  })

  it("is a registry dependency of every block that uses it", () => {
    const users = registry.items.filter((item) => item.files.some((file) => readFileSync(file.path, "utf8").includes('"@/components/ui/form"')))
    expect(users.map((item) => item.name).sort()).toEqual(["form-page", "login-form", "settings-form"])
    for (const item of users) expect(item.registryDependencies).toContain("@cloud-ui/form")
  })
})

describe("base presets", () => {
  it("keeps use client lines in Laravel apps, so the CLI does not ask to overwrite untouched files", () => {
    const preset = registry.items.find((item) => item.name === "base-inertia") as { config?: { rsc?: boolean } }
    expect(preset.config?.rsc).toBe(true)
  })
})
