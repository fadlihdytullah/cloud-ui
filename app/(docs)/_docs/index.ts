import { alert } from "./alert"
import { alertDialog } from "./alert-dialog"
import { avatar } from "./avatar"
import { badge } from "./badge"
import { barList } from "./bar-list"
import { button } from "./button"
import { card } from "./card"
import { chart } from "./chart"
import { checkbox } from "./checkbox"
import { combobox } from "./combobox"
import { command } from "./command"
import { descriptionList } from "./description-list"
import { dialog } from "./dialog"
import { dropdownMenu } from "./dropdown-menu"
import { empty } from "./empty"
import { field } from "./field"
import { form } from "./form"
import { input } from "./input"
import { item } from "./item"
import { meter } from "./meter"
import { passwordInput } from "./password-input"
import { popover } from "./popover"
import { radioGroup } from "./radio-group"
import { select } from "./select"
import { sheet } from "./sheet"
import { skeleton } from "./skeleton"
import { sparkline } from "./sparkline"
import { switchDoc } from "./switch"
import { table } from "./table"
import { tabs } from "./tabs"
import { textarea } from "./textarea"
import { fileUpload } from "./file-upload"
import { toast } from "./toast"
import { toggleGroup } from "./toggle-group"
import { tooltip } from "./tooltip"
import { tracker } from "./tracker"
import { separator } from "./separator"
import { spinner } from "./spinner"
import { buttonGroup } from "./button-group"
import { inputGroup } from "./input-group"
import { breadcrumb } from "./breadcrumb"
import { pagination } from "./pagination"
import { calendar } from "./calendar"
import { datePicker } from "./date-picker"
import type { ComponentDoc } from "./types"

export const docs: Record<string, ComponentDoc> = {
  alert,
  "alert-dialog": alertDialog,
  avatar,
  badge,
  "bar-list": barList,
  button,
  card,
  chart,
  checkbox,
  combobox,
  command,
  "description-list": descriptionList,
  dialog,
  "dropdown-menu": dropdownMenu,
  empty,
  field,
  form,
  input,
  item,
  meter,
  "password-input": passwordInput,
  popover,
  "radio-group": radioGroup,
  select,
  sheet,
  skeleton,
  sparkline,
  "switch": switchDoc,
  table,
  tabs,
  textarea,
  "file-upload": fileUpload,
  toast,
  "toggle-group": toggleGroup,
  tooltip,
  tracker,
  separator,
  spinner,
  "button-group": buttonGroup,
  "input-group": inputGroup,
  breadcrumb,
  pagination,
  calendar,
  "date-picker": datePicker,
}
