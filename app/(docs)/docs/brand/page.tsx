import { Code, DocPage, DocSection, Pager } from "../../doc"
import { CloudLogo, logoSvg } from "../../logo"
import { pages } from "../../nav"

export const metadata = { title: "Brand · Cloud UI" }

const index = pages.findIndex((page) => page.href === "/docs/brand")

const sheen =
  "bg-solid bg-linear-to-b from-solid-foreground/20 to-solid-foreground/0 shadow-[0_-0.5px_0_color-mix(in_oklab,var(--color-solid-foreground)_30%,transparent),0_0_0_0.5px_color-mix(in_oklab,var(--color-solid-foreground)_40%,transparent),0_1px_2px_var(--color-shade)]"

const panel = "flex flex-col gap-4 rounded-xl border bg-card p-4"
const caption = "text-xs text-muted-foreground"

export default function Page() {
  return (
    <DocPage
      eyebrow="Get started"
      title="Brand"
      description="The Cloud UI mark is three surfaces stepping up: frame, page and card. It is drawn in one ink at three strengths, the same way the interface layers its surfaces."
      toc={[
        { id: "mark", title: "Mark" },
        { id: "construction", title: "Construction" },
        { id: "sizes", title: "Sizes" },
        { id: "lockups", title: "Lockups" },
        { id: "usage", title: "Usage" },
        { id: "svg", title: "SVG" },
      ]}
    >
      <DocSection id="mark" title="Mark">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid aspect-[4/3] place-items-center rounded-xl border bg-frame">
            <CloudLogo size={112} />
          </div>
          <div className="dark grid aspect-[4/3] place-items-center rounded-xl border bg-frame text-foreground">
            <CloudLogo size={112} />
          </div>
        </div>
      </DocSection>

      <DocSection id="construction" title="Construction" description="Built on a 32-unit grid with the same corner ratio as the controls. Each grid line is 4 units, one step of the stack.">
        <div className="grid gap-3 sm:grid-cols-[14rem_1fr]">
          <div className="aspect-square overflow-hidden rounded-xl border bg-card [background-image:linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] [background-size:12.5%_12.5%]">
            <CloudLogo className="size-full" />
          </div>
          <ul className="grid content-start gap-2 text-sm">
            {[
              ["Three squares", "18 units each, offset 4 units down and right."],
              ["Corners", "4.5 units, a quarter of the side."],
              ["Strength", "Back 30%, middle 60%, front 100% of one ink. Never three colours."],
              ["Ink", "Foreground on light and dark. White on the solid app tile."],
            ].map(([title, body]) => (
              <li key={title} className="rounded-lg border bg-card px-3 py-2.5">
                <p className="font-medium">{title}</p>
                <p className="text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </DocSection>

      <DocSection id="sizes" title="Sizes" description="16px is the smallest size. Below it the back layer disappears.">
        <div className={panel}>
          <div className="flex items-end gap-6">
            {[16, 20, 24, 32, 48, 64].map((size) => (
              <figure key={size} className="flex flex-col items-center gap-2">
                <CloudLogo size={size} />
                <figcaption className={caption}>{size}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </DocSection>

      <DocSection id="lockups" title="Lockups">
        <div className="grid gap-3 sm:grid-cols-2">
          <figure className={panel}>
            <figcaption className={caption}>Wordmark: Inter semibold, gap of 0.4 times the mark</figcaption>
            <div className="flex flex-col items-start gap-4">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <CloudLogo size={20} />
                Cloud UI
              </span>
              <span className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
                <CloudLogo size={32} />
                Cloud UI
              </span>
            </div>
          </figure>
          <figure className={panel}>
            <figcaption className={caption}>App icon: the mark in white on the solid tile, with the primary button sheen</figcaption>
            <div className="flex items-end gap-4">
              {[64, 40, 24].map((size) => (
                <div
                  key={size}
                  className={`grid place-items-center text-solid-foreground ${sheen}`}
                  style={{ width: size, height: size, borderRadius: size * 0.24 }}
                >
                  <CloudLogo size={size * 0.62} />
                </div>
              ))}
            </div>
          </figure>
        </div>
      </DocSection>

      <DocSection id="usage" title="Usage">
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div className={panel}>
            <p className="font-medium">Do</p>
            <ul className="flex list-disc flex-col gap-1.5 pl-4 text-muted-foreground">
              <li>Use the foreground ink, so the mark follows the theme.</li>
              <li>Keep clear space of a quarter of the mark on every side.</li>
              <li>Put it on the solid tile on photos and coloured backgrounds.</li>
            </ul>
          </div>
          <div className={panel}>
            <p className="font-medium">Don’t</p>
            <ul className="flex list-disc flex-col gap-1.5 pl-4 text-muted-foreground">
              <li>Colour the layers differently, or use cobalt for the mark.</li>
              <li>Add shadows, outlines or gradients outside the app tile.</li>
              <li>Rotate it, flip the stack or change the offsets.</li>
            </ul>
          </div>
        </div>
      </DocSection>

      <DocSection id="svg" title="SVG" description="It draws in currentColor, so set the colour with text-foreground or any text colour. The favicon is app/icon.svg.">
        <Code title="cloud-ui.svg">{logoSvg}</Code>
      </DocSection>

      <Pager previous={pages[index - 1]} next={pages[index + 1]} />
    </DocPage>
  )
}
