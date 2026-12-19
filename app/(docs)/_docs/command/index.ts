import type { ComponentDoc } from "../types"
import CommandBasic from "./basic"
import CommandGroups from "./groups"

export const command: ComponentDoc = {
  usage: `<CommandDialog open={open} onOpenChange={setOpen}>
  <CommandTrigger render={<Button variant="outline" />}>Search pages</CommandTrigger>
  <CommandContent title="Search pages" items={pages} itemToStringValue={(page) => page.label}>
    <CommandInput aria-label="Search pages" placeholder="Search pages" />
    <CommandEmpty>No page matches. Try another word.</CommandEmpty>
    <CommandList>
      {(page) => (
        <CommandItem key={page.href} value={page} render={<AppLink href={page.href} />}>
          {page.label}
        </CommandItem>
      )}
    </CommandList>
  </CommandContent>
</CommandDialog>`,
  examples: [
    { slug: "basic", title: "Basic", description: "Type to filter, arrows to move, Enter to open. Escape closes and focus returns to the button.", Component: CommandBasic },
    { slug: "groups", title: "Groups and shortcuts", description: "Pass groups as items and render each with CommandGroup.", Component: CommandGroups },
  ],
  api: [
    {
      name: "CommandDialog",
      base: "https://base-ui.com/react/components/dialog",
      rows: [
        ["open / defaultOpen", "boolean", "false", "Controlled or initial open state. Control it to open the palette from a shortcut such as ⌘K."],
        ["onOpenChange", "(open: boolean) => void", "", "Called when the trigger, Escape, the backdrop or an item opens or closes it."],
      ],
    },
    { name: "CommandTrigger", base: "https://base-ui.com/react/components/dialog", rows: [["render", "ReactElement", "", "The button that opens the palette, for example <Button variant=\"outline\" />."]] },
    {
      name: "CommandContent",
      base: "https://base-ui.com/react/components/autocomplete",
      rows: [
        ["title", "string", "", "Names the dialog for screen readers. Not shown."],
        ["items", "T[] | { items: T[] }[]", "", "Every command, or groups of them. The list filters them as the user types."],
        ["itemToStringValue", "(item: T) => string", "", "The text an object item is filtered by."],
        ["filter", "(item: T, query: string) => boolean", "", "Replaces the default match, which looks for the query anywhere in the text."],
      ],
    },
    { name: "CommandInput", base: "https://base-ui.com/react/components/autocomplete", rows: [["aria-label", "string", "", "Name the search, for example Search pages."]] },
    { name: "CommandList", base: "https://base-ui.com/react/components/autocomplete", rows: [["children", "(item: T) => ReactNode", "", "Renders each matching item, or each group when items are grouped."]] },
    {
      name: "CommandGroup",
      base: "https://base-ui.com/react/components/autocomplete",
      rows: [
        ["heading", "ReactNode", "", "The group's label above its items."],
        ["items", "T[]", "", "The group's items, from the group passed to CommandList."],
        ["children", "(item: T) => ReactNode", "", "Renders each matching item in the group."],
      ],
    },
    {
      name: "CommandItem",
      base: "https://base-ui.com/react/components/autocomplete",
      rows: [
        ["value", "T", "", "The item from items it stands for."],
        ["onClick", "(event) => void", "", "Runs the command, on click or Enter. The palette closes after it."],
        ["render", "ReactElement", "", "<AppLink href /> for an item that navigates."],
        ["disabled", "boolean", "false", "Shown but cannot run."],
      ],
    },
    { name: "CommandEmpty", base: "https://base-ui.com/react/components/autocomplete", rows: [["children", "ReactNode", "", "Shown in place of the list when nothing matches."]] },
    { name: "CommandShortcut", rows: [["children", "ReactNode", "", "The item's own keyboard shortcut, shown on the right. Display only."]] },
  ],
  dos: [
    "Open it with ⌘K on a Mac and Ctrl+K elsewhere, and show the shortcut on the trigger.",
    "Write CommandEmpty as a sentence: No page matches. Try another word.",
    "Render items that go somewhere as AppLink, so they are real links.",
  ],
  donts: [
    "Don't animate it; the palette opens and closes instantly.",
    "Don't filter the items yourself; pass them all and the list filters.",
    "Don't use it to pick a form value; that is a Combobox.",
  ],
  accessibility: [
    "Focus moves to the search input when it opens; the first match is highlighted.",
    "Arrow keys move through the matches and Enter runs the highlighted one.",
    "Escape closes it and focus returns to the trigger.",
  ],
}
