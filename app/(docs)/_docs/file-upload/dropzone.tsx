"use client"

import { useEffect, useState } from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import { FileUpload, type FileUploadItem } from "@/components/ui/file-upload"

export default function FileUploadDropzone() {
  const [files, setFiles] = useState<FileUploadItem[]>([
    { id: "1", name: "invoice-0042.pdf", size: 248_000 },
    { id: "2", name: "delivery-photo.jpg", size: 3_400_000, progress: 40 },
  ])

  // Stand-in for real upload progress from your server.
  useEffect(() => {
    const timer = setInterval(() => {
      setFiles((current) =>
        current.map((file) => (file.progress == null ? file : { ...file, progress: file.progress >= 100 ? undefined : file.progress + 10 }))
      )
    }, 400)
    return () => clearInterval(timer)
  }, [])

  return (
    <Field className="w-full max-w-md">
      <FieldLabel>Attachments</FieldLabel>
      <FileUpload
        accept=".pdf,image/*"
        maxSize={10 * 1024 * 1024}
        maxFiles={5}
        hint="PDF or images, up to 10 MB each"
        files={files}
        onAdd={(added) =>
          setFiles((current) => [
            ...current,
            ...added.map((file) => ({ id: crypto.randomUUID(), name: file.name, size: file.size, progress: 0 })),
          ])
        }
        onRemove={(file) => setFiles((current) => current.filter((item) => item.id !== file.id))}
      />
    </Field>
  )
}
