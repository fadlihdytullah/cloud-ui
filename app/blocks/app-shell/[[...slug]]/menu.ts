const root = "/blocks/app-shell"

export const tabs = [
  { label: "Overview", href: root },
  { label: "Deployments", href: `${root}/deployments` },
  { label: "Logs", href: `${root}/logs` },
  { label: "Usage", href: `${root}/usage` },
  { label: "Settings", href: `${root}/settings` },
]

export const settingsNav = [
  {
    label: "Project",
    items: [
      { label: "General", href: `${root}/settings` },
      { label: "Domains", href: `${root}/settings/domains` },
      { label: "Environment", href: `${root}/settings/environment` },
    ],
  },
  { label: "Access", items: [{ label: "Members", href: `${root}/settings/members` }] },
]

export const searchItems = [...tabs, ...settingsNav.flatMap((section) => section.items).slice(1)]

export const previewSlugs = searchItems.map((item) => item.href.slice(root.length).split("/").filter(Boolean))
