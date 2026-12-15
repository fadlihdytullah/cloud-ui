"use client"

import { useState, type ChangeEvent, type DragEvent } from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { FileIcon, UploadIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"

type FileUploadItem = {
  id: string
  name: string
  size: number
  /** 0 to 100 while uploading; leave out once the file is stored. */
  progress?: number
  /** Shown instead of the size, in red. */
  error?: string
}

type FileUploadProps = {
  variant?: "dropzone" | "compact"
  files: FileUploadItem[]
  onAdd: (files: File[]) => void
  onRemove?: (file: FileUploadItem) => void
  /** Same syntax as the native attribute: ".pdf,image/*". */
  accept?: string
  /** Bytes. */
  maxSize?: number
  maxFiles?: number
  /** Types and size limit in words, shown in the dropzone. */
  hint?: string
  disabled?: boolean
  name?: string
  className?: string
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 ** 2) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 ** 2).toFixed(1).replace(/\.0$/, "")} MB`
}

function accepts(file: File, accept?: string) {
  if (!accept) return true
  const name = file.name.toLowerCase()
  return accept.split(",").some((rule) => {
    const type = rule.trim().toLowerCase()
    if (type.startsWith(".")) return name.endsWith(type)
    if (type.endsWith("/*")) return file.type.startsWith(type.slice(0, -1))
    return file.type === type
  })
}

/** Splits picked files into those to add and a message for the rest. */
function checkFiles(picked: File[], { accept, maxSize, maxFiles, current }: { accept?: string; maxSize?: number; maxFiles?: number; current: number }) {
  const problems: string[] = []
  let ok = picked.filter((file) => {
    if (!accepts(file, accept)) return problems.push(`${file.name} is not an accepted file type.`), false
    if (maxSize && file.size > maxSize) return problems.push(`${file.name} is larger than ${formatSize(maxSize)}.`), false
    return true
  })
  if (maxFiles && current + ok.length > maxFiles) {
    if (maxFiles > 1) problems.push(`Up to ${maxFiles} files.`)
    ok = maxFiles === 1 ? ok.slice(0, 1) : ok.slice(0, Math.max(0, maxFiles - current))
  }
  return { ok, problem: problems.join(" ") }
}

function FileUpload({ variant = "dropzone", files, onAdd, onRemove, accept, maxSize, maxFiles, hint, disabled, name, className }: FileUploadProps) {
  const [dragging, setDragging] = useState(false)
  const [problem, setProblem] = useState("")
  const single = maxFiles === 1

  function add(picked: File[]) {
    if (disabled || !picked.length) return
    const result = checkFiles(picked, { accept, maxSize, maxFiles, current: single ? 0 : files.length })
    setProblem(result.problem)
    if (result.ok.length) onAdd(result.ok)
  }

  const input = (
    <InputPrimitive
      type="file"
      name={name}
      accept={accept}
      multiple={!single}
      disabled={disabled}
      className="peer sr-only"
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        add(Array.from(event.target.files ?? []))
        event.target.value = ""
      }}
    />
  )

  const drop = {
    onDragOver: (event: DragEvent) => {
      event.preventDefault()
      if (!disabled) setDragging(true)
    },
    onDragLeave: () => setDragging(false),
    onDrop: (event: DragEvent) => {
      event.preventDefault()
      setDragging(false)
      add(Array.from(event.dataTransfer.files))
    },
  }

  return (
    <div data-slot="file-upload" className={cn("flex flex-col gap-2", className)}>
      {variant === "dropzone" ? (
        <label
          {...drop}
          data-dragging={dragging || undefined}
          className="group relative flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-dashed border-input bg-card px-4 py-6 text-center transition-colors duration-150 hover:bg-hover has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:border-ring has-focus-visible:ring-1 has-focus-visible:ring-ring data-dragging:border-ring data-dragging:bg-primary/5"
        >
          {input}
          <span className="mb-1 flex size-8 items-center justify-center rounded-md border bg-background text-muted-foreground shadow-xs group-data-dragging:text-primary">
            <UploadIcon className="size-4" />
          </span>
          <span className="text-sm font-medium">
            {dragging ? "Drop to upload" : <>Drop {single ? "a file" : "files"} here or <span className="text-primary">browse</span></>}
          </span>
          {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
        </label>
      ) : (
        <div {...drop} className="flex min-w-0 items-center gap-2">
          <label className={cn(buttonVariants({ variant: "default" }), "cursor-pointer has-disabled:pointer-events-none has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring")}>
            {input}
            <UploadIcon />
            {files.length && single ? "Replace" : "Upload"}
          </label>
          {!files.length && <span className="truncate text-sm text-muted-foreground">{hint ?? "No file chosen"}</span>}
        </div>
      )}

      {problem && (
        <p role="alert" className="text-xs text-destructive">
          {problem}
        </p>
      )}

      {files.length > 0 && (
        <ul className={cn("flex flex-col", variant === "dropzone" && "divide-y rounded-lg border bg-background")}>
          {files.map((file) => {
            const uploading = file.progress != null && !file.error
            return (
              <li key={file.id} className={cn("flex min-w-0 items-center gap-3", variant === "dropzone" ? "px-3 py-2" : "py-1")}>
                {variant === "dropzone" && (
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <FileIcon className="size-4" />
                  </span>
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex min-w-0 items-baseline gap-2">
                    <span className="truncate text-sm font-medium">{file.name}</span>
                    <span className={cn("shrink-0 text-xs tabular-nums", file.error ? "text-destructive" : "text-muted-foreground")}>
                      {file.error ?? (uploading ? `${Math.round(file.progress!)}%` : formatSize(file.size))}
                    </span>
                  </div>
                  {uploading && (
                    <div
                      role="progressbar"
                      aria-label={`Uploading ${file.name}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(file.progress!)}
                      className="h-1 overflow-hidden rounded-full bg-muted"
                    >
                      <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out" style={{ width: `${file.progress}%` }} />
                    </div>
                  )}
                </div>
                {onRemove && (
                  <Button variant="ghost" size="icon-sm" aria-label={`Remove ${file.name}`} disabled={disabled} onClick={() => onRemove(file)}>
                    <XIcon />
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { FileUpload, formatSize, type FileUploadItem, type FileUploadProps }
