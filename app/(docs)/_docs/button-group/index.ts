import type { ComponentDoc } from "../types"
import ButtonGroupSplit from "./basic"
import ButtonGroupVertical from "./vertical"
import ButtonGroupInput from "./input"
import ButtonGroupDropdown from "./dropdown"
import ButtonGroupNested from "./nested"

export const buttonGroup: ComponentDoc = {
  usage: `<ButtonGroup aria-label="Deploy">
  <Button>Deploy</Button>
  <ButtonGroupSeparator />
  <Button size="icon" aria-label="More">…</Button>
</ButtonGroup>`,
  examples: [
    { slug: "basic", title: "Split button", description: "Outline buttons share a border, so they need no separator.", Component: ButtonGroupSplit },
    { slug: "dropdown", title: "With a menu", description: "Default and primary buttons have no border: divide them with ButtonGroupSeparator.", Component: ButtonGroupDropdown },
    { slug: "input", title: "With an input", description: "Put a search button or a ButtonGroupText prefix next to an Input.", Component: ButtonGroupInput },
    { slug: "vertical", title: "Vertical", Component: ButtonGroupVertical },
    { slug: "nested", title: "Nested", description: "Nested groups sit 8 px apart.", Component: ButtonGroupNested },
  ],
  api: [
    {
      name: "ButtonGroup",
      rows: [
        ["orientation", '"horizontal" | "vertical"', '"horizontal"', "Direction of the group."],
        ["className", "string", "", "Extra classes for the group."],
      ],
    },
    {
      name: "ButtonGroupSeparator",
      rows: [["orientation", '"horizontal" | "vertical"', '"vertical"', "Line between two borderless buttons."]],
    },
    {
      name: "ButtonGroupText",
      rows: [["render", "ReactElement", "", "Render another element, for example a label tied to the input."]],
    },
  ],
  dos: [
    "Use outline buttons so the shared edge reads as one control; use ButtonGroupSeparator for default or primary ones.",
    "Give icon-only buttons an `aria-label`, and the group an `aria-label` when it needs a name.",
    "Use ToggleGroup, not ButtonGroup, when the buttons keep a selected state.",
  ],
  donts: ["Don't mix variants in one group.", "Don't group unrelated actions."],
  accessibility: [
    "Renders `role=\"group\"`; label it with `aria-label` or `aria-labelledby`.",
    "Tab moves between the buttons; the focused one is raised above its neighbours so its ring is never clipped.",
  ],
}
