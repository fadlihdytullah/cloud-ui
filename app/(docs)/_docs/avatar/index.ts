import type { ComponentDoc } from "../types"
import AvatarBasic from "./basic"
import AvatarFallbackOnly from "./fallback"
import AvatarGroup from "./group"
import AvatarInitials from "./initials"
import AvatarSizes from "./sizes"

export const avatar: ComponentDoc = {
  usage: `<Avatar>
  <AvatarImage src={user.avatar} alt="" />
  <AvatarFallback>{initials(user.name)}</AvatarFallback>
</Avatar>`,
  examples: [
    { slug: "basic", title: "Image with fallback", description: "The initials show until the image loads.", Component: AvatarBasic },
    { slug: "fallback", title: "Fallback only", description: "With no image, or one that fails to load, the initials stay.", Component: AvatarFallbackOnly },
    { slug: "sizes", title: "Sizes and shapes", description: "Size it with className. Square corners mark a team or company.", Component: AvatarSizes },
    { slug: "group", title: "Group", description: "Overlap with negative space and a ring in the surface colour.", Component: AvatarGroup },
    { slug: "initials", title: "initials()", description: "Takes the first letters of the first two words, split on spaces, dots, dashes and underscores.", Component: AvatarInitials },
  ],
  api: [
    { name: "Avatar", base: "https://base-ui.com/react/components/avatar", rows: [] },
    {
      name: "AvatarImage",
      base: "https://base-ui.com/react/components/avatar",
      rows: [
        ["src", "string", "", "The image. Hidden until it loads."],
        ["alt", "string", "", "Leave empty when the name is shown next to it."],
      ],
    },
    {
      name: "AvatarFallback",
      base: "https://base-ui.com/react/components/avatar",
      rows: [["delay", "number", "", "Wait this many ms before showing, to avoid a flash when the image is cached."]],
    },
    { name: "initials", rows: [["(name: string)", "string", "", "Up to two letters, uppercased by the avatar's CSS."]] },
  ],
  dos: [
    "Always pass an AvatarFallback, so a missing image still shows who it is.",
    "Show the person's name next to the avatar wherever there is room.",
    "Use rounded-md for teams and companies, round for people.",
  ],
  donts: [
    "Don't use an avatar as the only way to tell people apart.",
    "Don't call initials() from a server component; it lives in a client file.",
    "Don't use colours per person; the fallback uses one neutral fill.",
  ],
  accessibility: [
    "Use alt=\"\" when the name is next to the avatar, so it isn't read twice.",
    "When the avatar stands alone, give the image an alt with the name.",
  ],
}
