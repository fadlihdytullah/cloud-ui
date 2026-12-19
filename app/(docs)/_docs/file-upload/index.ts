import type { ComponentDoc } from "../types"
import FileUploadCompact from "./compact"
import FileUploadDropzone from "./dropzone"
import FileUploadErrors from "./errors"
import FileUploadNative from "./native"

export const fileUpload: ComponentDoc = {
  usage: `const [files, setFiles] = useState<FileUploadItem[]>([])

<Field>
  <FieldLabel>Attachments</FieldLabel>
  <FileUpload
    accept=".pdf,image/*"
    maxSize={10 * 1024 * 1024}
    hint="PDF or images, up to 10 MB each"
    files={files}
    onAdd={(added) => upload(added)}
    onRemove={(file) => remove(file.id)}
  />
</Field>`,
  examples: [
    { slug: "dropzone", title: "Dropzone", description: "For documents and attachments. Each file shows its progress, then its size.", Component: FileUploadDropzone },
    { slug: "compact", title: "Compact", description: "One file in a form row, the same height as the fields around it.", Component: FileUploadCompact },
    { slug: "errors", title: "Errors", description: "Rejected files get a message under the dropzone; a failed upload shows its error in the row.", Component: FileUploadErrors },
    { slug: "native", title: "Plain input", description: "Input with type=\"file\" is styled too, for a quick form that posts the file itself.", Component: FileUploadNative },
  ],
  api: [
    {
      name: "FileUpload",
      rows: [
        ["variant", "\"dropzone\" | \"compact\"", "\"dropzone\"", "A drop area with a list of files, or an Upload button for one file in a form row."],
        ["files", "FileUploadItem[]", "", "The files to list: { id, name, size, progress?, error? }. progress 0–100 shows a bar; leave it out when the file is stored."],
        ["onAdd", "(files: File[]) => void", "", "Gets the picked or dropped files that passed accept, maxSize and maxFiles. Start the upload here."],
        ["onRemove", "(file: FileUploadItem) => void", "", "Shows a remove button on each row."],
        ["accept", "string", "", "Same syntax as the native attribute: \".pdf,image/*\"."],
        ["maxSize", "number", "", "Largest file in bytes."],
        ["maxFiles", "number", "", "1 picks a single file and replaces it; more caps the list."],
        ["hint", "string", "", "Accepted types and size in words, shown in the dropzone."],
        ["disabled", "boolean", "false", ""],
        ["name", "string", "", "Name on the inner file input. The input is cleared after each pick, so a form post won't carry the files; upload them from onAdd, or use Input type=\"file\" for a plain post."],
        ["className", "string", "", "Extra classes on the wrapper."],
      ],
    },
  ],
  dos: [
    "Upload from onAdd and pass each file's progress back, so long uploads show movement.",
    "Say the accepted types and size limit in the hint or a FieldDescription.",
    "Check type and size again on the server: the browser check is only a convenience.",
  ],
  donts: [
    "Don't use a raw input type=\"file\"; use FileUpload, or Input type=\"file\" for a plain form post.",
    "Don't use the dropzone for one file inside a dense form; use the compact variant.",
    "Don't hide a failed upload: keep the row and set its error.",
  ],
  accessibility: [
    "The real file input stays in the page, so the FieldLabel names it and keyboard users open the picker with Enter or Space.",
    "Rejected files are announced through an alert; progress bars carry the file name and percentage.",
    "Each remove button is named after its file.",
  ],
}
