import type { ComponentDoc } from "../types"
import SkeletonList from "./list"
import SkeletonRow from "./row"
import SkeletonStats from "./stats"

export const skeleton: ComponentDoc = {
  usage: `<div role="status" aria-label="Loading customer">
  <Skeleton className="size-9 rounded-full" />
  <Skeleton className="h-3.5 w-2/3" />
</div>`,
  examples: [
    { slug: "row", title: "Row", Component: SkeletonRow },
    { slug: "list", title: "List", description: "Match the real rows so nothing jumps when data arrives.", Component: SkeletonList },
    { slug: "stats", title: "Stats", Component: SkeletonStats },
  ],
  api: [{ name: "Skeleton", rows: [["className", "string", "", "Set the size and shape: h-3.5 w-24 for a line, size-9 rounded-full for an avatar."]] }],
  dos: [
    "Draw the shape of the content that is coming, at the same size.",
    "Wrap the group in role=\"status\" with an aria-label.",
    "Keep headers and titles that are already known; skeleton only the data.",
  ],
  donts: [
    "Don't show a skeleton for an empty result; use Empty.",
    "Don't use it for actions in progress; disable the button and change its label.",
    "Don't skeleton a whole page for a request that usually takes under 300 ms.",
  ],
  accessibility: [
    "Each Skeleton is aria-hidden; the role=\"status\" wrapper announces the loading.",
    "The pulse stops when the user prefers reduced motion.",
  ],
}
