"use client"

import { useState } from "react"
import { FileIcon, FolderIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { CopyButton } from "./copy-button"

export type CodeFile = { path: string; code: string; html: string }

/** Folder and file rows in path order: each folder once, files indented under it. */
function rowsOf(paths: string[]) {
  const seen = new Set<string>()
  return paths.flatMap((path) => {
    const parts = path.split("/")
    const folders = parts.slice(0, -1).flatMap((name, depth) => {
      const key = parts.slice(0, depth + 1).join("/")
      if (seen.has(key)) return []
      seen.add(key)
      return [{ kind: "folder" as const, name, depth, path: key }]
    })
    return [...folders, { kind: "file" as const, name: parts.at(-1)!, depth: parts.length - 1, path }]
  })
}

/** shadcn-style code view: a file tree on the left, one file on the right. */
export function CodeFiles({ files }: { files: CodeFile[] }) {
  const [current, setCurrent] = useState(files[0]?.path)
  const file = files.find((item) => item.path === current) ?? files[0]

  return (
    <div className="flex h-full min-h-0 max-md:flex-col">
      {files.length > 1 && (
        <nav aria-label="Files" className="shrink-0 overflow-auto border-b bg-frame py-2 md:w-60 md:border-r md:border-b-0 max-md:max-h-40">
          <ul>
            {rowsOf(files.map((item) => item.path)).map((row) => (
              <li key={`${row.kind}:${row.path}`} style={{ paddingLeft: `${row.depth * 12 + 8}px` }} className="pr-2">
                {row.kind === "folder" ? (
                  <span className="flex h-7 items-center gap-2 px-2 text-xs text-muted-foreground">
                    <FolderIcon className="size-3.5" />
                    {row.name}
                  </span>
                ) : (
                  <button
                    type="button"
                    aria-current={row.path === file?.path ? "true" : undefined}
                    onClick={() => setCurrent(row.path)}
                    className="flex h-7 w-full items-center gap-2 rounded-md px-2 text-left text-xs text-muted-foreground outline-none hover:bg-hover hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current]:bg-pressed aria-[current]:font-medium aria-[current]:text-foreground"
                  >
                    <FileIcon className="size-3.5 shrink-0" />
                    <span className="truncate">{row.name}</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
      {file && (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-background">
          <div className="flex h-9 shrink-0 items-center justify-between border-b pr-1 pl-3">
            <span className="truncate font-mono text-xs text-muted-foreground">{file.path}</span>
            <CopyButton text={file.code} />
          </div>
          <div className={cn("min-h-0 flex-1 overflow-auto [&_pre]:max-h-none")} dangerouslySetInnerHTML={{ __html: file.html }} />
        </div>
      )}
    </div>
  )
}
