import { alert } from "./alert"
import { alertDialog } from "./alert-dialog"
import { avatar } from "./avatar"
import { badge } from "./badge"
import { button } from "./button"
import { card } from "./card"
import { checkbox } from "./checkbox"
import { combobox } from "./combobox"
import { descriptionList } from "./description-list"
import { dialog } from "./dialog"
import { dropdownMenu } from "./dropdown-menu"
import { empty } from "./empty"
import { field } from "./field"
import { input } from "./input"
import { item } from "./item"
import { passwordInput } from "./password-input"
import { popover } from "./popover"
import { radioGroup } from "./radio-group"
import { select } from "./select"
import { sheet } from "./sheet"
import { skeleton } from "./skeleton"
import { switchDoc } from "./switch"
import { table } from "./table"
import { tabs } from "./tabs"
import { textarea } from "./textarea"
import { fileUpload } from "./file-upload"
import { toast } from "./toast"
import { toggleGroup } from "./toggle-group"
import { tooltip } from "./tooltip"
import type { ComponentDoc } from "./types"

export const docs: Record<string, ComponentDoc> = {
  alert,
  "alert-dialog": alertDialog,
  avatar,
  badge,
  button,
  card,
  checkbox,
  combobox,
  "description-list": descriptionList,
  dialog,
  "dropdown-menu": dropdownMenu,
  empty,
  field,
  input,
  item,
  "password-input": passwordInput,
  popover,
  "radio-group": radioGroup,
  select,
  sheet,
  skeleton,
  "switch": switchDoc,
  table,
  tabs,
  textarea,
  "file-upload": fileUpload,
  toast,
  "toggle-group": toggleGroup,
  tooltip,
}
