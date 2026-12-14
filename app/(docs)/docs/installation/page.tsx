import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Code, Command, DocPage, DocSection, Pager } from "../../doc"
import { pages, registryUrl } from "../../nav"

const writes = [
  { title: "Design tokens", detail: "Light and dark colours, radius, type and motion, merged into your global CSS." },
  { title: "Inter", detail: "Set as font-sans at the weights the components use." },
  { title: "lib/ui-router.tsx", detail: "AppLink, useActivePath and useNavigate for your framework. The only file that differs between Next.js and Laravel." },
  { title: "lib/utils.ts", detail: "cn(). An existing file is kept." },
  { title: "AGENTS.md", detail: "The rules your AI agent follows. An existing file is replaced." },
  { title: "components.json", detail: "The @cloud-ui registry, so you can add items by name." },
]

const steps = (items: string[], List: "ol" | "ul" = "ol") => (
  <List className={`flex flex-col gap-2 pl-5 text-sm marker:text-muted-foreground ${List === "ol" ? "list-decimal" : "list-disc"}`}>
    {items.map((text) => (
      <li key={text} className="pl-1">
        {text}
      </li>
    ))}
  </List>
)

const index = pages.findIndex((page) => page.href === "/docs/installation")

export const metadata = { title: "Installation · Cloud UI" }

export default function Page() {
  return (
    <DocPage
      eyebrow="Get started"
      title="Installation"
      description="Cloud UI is a shadcn registry, not an npm package. You copy the code into your app once and own it from there."
      toc={[
        { id: "requirements", title: "Requirements" },
        { id: "new-app", title: "New app" },
        { id: "existing-app", title: "Existing app" },
        { id: "agent", title: "AI agent" },
        { id: "add", title: "Add components" },
        { id: "update", title: "Update" },
        { id: "check", title: "Check it works" },
      ]}
    >
      <DocSection id="requirements" title="Requirements">
        {steps([
          "React 19 and Tailwind CSS v4.",
          "Next.js with the App Router, or Laravel with Inertia and the React starter kit.",
          "Your app committed to git, so you can review every file the commands change.",
        ], "ul")}
      </DocSection>

      <DocSection id="new-app" title="New app" description="Pick one preset and run it once.">
        <Tabs defaultValue="next" className="gap-3">
          <TabsList aria-label="Framework">
            <TabsTrigger value="next">Next.js</TabsTrigger>
            <TabsTrigger value="laravel">Laravel Inertia</TabsTrigger>
          </TabsList>
          <TabsContent value="next" className="flex flex-col gap-3">
            <Command>{`npx shadcn@latest init ${registryUrl}/r/base-next.json`}</Command>
            <p className="text-sm text-muted-foreground">
              For dark mode, add next-themes, put suppressHydrationWarning on &lt;html&gt; and wrap the body in &lt;ThemeProvider attribute=&quot;class&quot;&gt;.
            </p>
          </TabsContent>
          <TabsContent value="laravel" className="flex flex-col gap-3">
            <Command>{`npx shadcn@latest init ${registryUrl}/r/base-inertia.json --force --no-reinstall`}</Command>
            <p className="text-sm text-muted-foreground">
              The starter kit already has a components.json, hence --force. It also lists /AGENTS.md in .gitignore: remove that line, or the rules never reach your repo.
            </p>
          </TabsContent>
        </Tabs>
        <Card variant="framed">
          <CardContent>
            {writes.map((item) => (
              <Item key={item.title}>
                <ItemContent>
                  <ItemTitle className="font-mono text-xs">{item.title}</ItemTitle>
                  <ItemDescription>{item.detail}</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </CardContent>
        </Card>
      </DocSection>

      <DocSection
        id="existing-app"
        title="Existing app"
        description="The same init works in an app that already has shadcn/ui. The difference is what it replaces."
      >
        <Alert variant="warning">
          <AlertTitle>Components with the same name are replaced</AlertTitle>
          <AlertDescription>
            Cloud UI is built on Base UI, not Radix. Adding button over a shadcn Radix button swaps it, and code that uses the Radix child-slot prop stops working.
          </AlertDescription>
        </Alert>
        {steps([
          "Commit, then run the init for your framework with --force.",
          "Add components one at a time with --diff, and read each change before you accept it.",
          "Swap the Radix child-slot prop for render: <DialogTrigger render={<Button />}>.",
          "Blocks go into components/blocks, so they never replace a file you have.",
          "Laravel starter kit: follow “Laravel React starter kit: adapt once” at the end of the AGENTS.md you just got. Some submit buttons do nothing until you add type=\"submit\".",
        ])}
      </DocSection>

      <DocSection id="agent" title="AI agent" description="The agent finds the catalogue through the shadcn MCP server and follows AGENTS.md.">
        <Command>npx shadcn@latest mcp init --client claude</Command>
        <p className="text-sm text-muted-foreground">
          Other clients: cursor, vscode, codex, opencode. Claude Code reads CLAUDE.md, so add one with the single line @AGENTS.md. Then ask the agent “which components does
          @cloud-ui have?” to confirm it sees them. Every component has a working example the agent can pull, such as @cloud-ui/dialog-demo.
        </p>
        <p className="text-sm text-muted-foreground">
          Agents without MCP can read {`${registryUrl}/llms.txt`}, or {`${registryUrl}/llms-full.txt`} for the rules and every component&apos;s usage and examples in one file.
        </p>
        <Code title=".mcp.json">{`{ "mcpServers": { "shadcn": { "command": "npx", "args": ["shadcn@latest", "mcp"] } } }`}</Code>
      </DocSection>

      <DocSection id="add" title="Add components" description="Each item brings the primitives and npm packages it needs.">
        <Command>npx shadcn@latest add @cloud-ui/button @cloud-ui/field @cloud-ui/input</Command>
        <Command>npx shadcn@latest add @cloud-ui/sidebar-shell @cloud-ui/user-menu</Command>
        <Code title="components.json">{`{ "registries": { "@cloud-ui": "${registryUrl}/r/{name}.json" } }`}</Code>
      </DocSection>

      <DocSection id="update" title="Update" description="The registry never changes your app on its own. You pull an update when you want it.">
        <Command>npx shadcn@latest add @cloud-ui/button --diff</Command>
        {steps([
          "A file you changed is never replaced without asking. Read the diff, then decide.",
          "New tokens after a release: run the same init again, then update components with --diff.",
          "Picked the wrong framework: replace only the router adapter with add @cloud-ui/ui-router-next --overwrite (or ui-router-inertia).",
        ])}
      </DocSection>

      <DocSection id="check" title="Check it works" description="Add a button and render it. It should be 28 px tall with a graphite fill, and dark in dark mode.">
        <Code title="app/page.tsx">{`import { Button } from "@/components/ui/button"

export default function Page() {
  return <Button variant="primary">It works</Button>
}`}</Code>
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
