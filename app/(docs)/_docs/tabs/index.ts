import type { ComponentDoc } from "../types"
import TabsBasic from "./basic"
import TabsControlled from "./controlled"
import TabsDisabled from "./disabled"
import TabsIcons from "./icons"

export const tabs: ComponentDoc = {
  usage: `<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="logs">Logs</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="logs">…</TabsContent>
</Tabs>`,
  examples: [
    { slug: "basic", title: "Basic", Component: TabsBasic },
    { slug: "icons", title: "With icons", description: "Icons size themselves to 16 px.", Component: TabsIcons },
    { slug: "controlled", title: "Controlled, with counts", description: "Hold the value yourself to filter a list or sync it to the URL.", Component: TabsControlled },
    { slug: "disabled", title: "Disabled tab", Component: TabsDisabled },
  ],
  api: [
    {
      name: "Tabs",
      base: "https://base-ui.com/react/components/tabs",
      rows: [
        ["value / defaultValue", "any", "0", "Controlled or initial tab. Matches a TabsTrigger value."],
        ["onValueChange", "(value) => void", "", "Called when the user picks a tab."],
        ["orientation", `"horizontal" | "vertical"`, `"horizontal"`, "Which arrow keys move between tabs."],
      ],
    },
    {
      name: "TabsTrigger",
      base: "https://base-ui.com/react/components/tabs",
      rows: [
        ["value", "any", "", "The value this tab selects."],
        ["disabled", "boolean", "false", "Dims the tab. It stays reachable with the arrow keys but cannot be selected."],
      ],
    },
    {
      name: "TabsContent",
      base: "https://base-ui.com/react/components/tabs",
      rows: [
        ["value", "any", "", "Shown while the matching tab is active."],
        ["keepMounted", "boolean", "false", "Keeps a hidden panel in the DOM, for forms that must keep their state."],
      ],
    },
  ],
  dos: [
    "Use tabs to switch between views of the same thing: a project's overview, deployments and logs.",
    "Keep labels to one or two words.",
    "Put the active tab in the URL when people share or reload the view.",
  ],
  donts: [
    "Don't use tabs for steps in a flow; the order is lost.",
    "Don't use tabs to pick a value in a form; use a ToggleGroup or RadioGroup.",
    "Don't hide something people need to compare side by side behind tabs.",
  ],
  accessibility: [
    "Left and Right arrows move between tabs, Home and End jump to the ends.",
    "Tab moves from the list into the active panel, which is focusable.",
    "Each panel is labelled by its tab.",
  ],
}
