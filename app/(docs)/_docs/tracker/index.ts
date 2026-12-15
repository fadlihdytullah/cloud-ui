import type { ComponentDoc } from "../types"
import TrackerRequests from "./requests"

export const tracker: ComponentDoc = {
  usage: `<Tracker label="Last 40 requests" items={requests.map((request) => ({ status: request.ok ? "ok" : "error", label: \`\${request.status} · \${request.path}\` }))} />`,
  examples: [{ slug: "requests", title: "Request log", description: "Grey for fine, amber for slow, red for failed.", Component: TrackerRequests }],
  api: [
    {
      name: "Tracker",
      rows: [
        ["items", "{ status, label }[]", "", "One bar each, oldest first. status is ok, warning, error or empty; label shows on hover."],
        ["label", "string", "", "What the strip shows. Screen readers hear it with the count of each status."],
      ],
    },
  ],
  dos: ["Put the summary in words next to it: \"1 failed, 2 slow\".", "Keep the time direction: oldest left, newest right, with the ends labelled."],
  donts: ["Don't show more than about 90 bars; group by hour or day instead.", "Don't use it for values; use Chart or Sparkline."],
  accessibility: ["The strip is one image with a summary like \"Last 40 requests: 37 ok, 2 slow, 1 failed\".", "Status never relies on colour alone: the summary and the hover text name it."],
}
