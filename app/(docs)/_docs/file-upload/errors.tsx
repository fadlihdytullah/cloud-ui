"use client"

import { useState } from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import { FileUpload, type FileUploadItem } from "@/components/ui/file-upload"

export default function FileUploadErrors() {
  const [files, setFiles] = useState<FileUploadItem[]>([
    { id: "1", name: "price-list-2026.xlsx", size: 18_000_000, error: "Upload failed. Try again." },
  ])

  return (
    <Field className="w-full max-w-md">
      <FieldLabel>Price list</FieldLabel>
      <FileUpload
        accept=".xlsx,.csv"
        maxSize={20 * 1024 * 1024}
        maxFiles={1}
        hint="XLSX or CSV, up to 20 MB"
        files={files}
        onAdd={([file]) => setFiles([{ id: file.name, name: file.name, size: file.size }])}
        onRemove={() => setFiles([])}
      />
    </Field>
  )
}
