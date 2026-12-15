"use client"

import { useState } from "react"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { FileUpload, type FileUploadItem } from "@/components/ui/file-upload"

export default function FileUploadCompact() {
  const [files, setFiles] = useState<FileUploadItem[]>([])

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Signed contract</FieldLabel>
      <FileUpload
        variant="compact"
        accept=".pdf"
        maxSize={5 * 1024 * 1024}
        maxFiles={1}
        files={files}
        onAdd={([file]) => setFiles([{ id: file.name, name: file.name, size: file.size }])}
        onRemove={() => setFiles([])}
      />
      <FieldDescription>PDF, up to 5 MB.</FieldDescription>
    </Field>
  )
}
