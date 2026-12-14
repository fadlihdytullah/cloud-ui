import type { ComponentProps } from "react"

/** Cloud UI mark: three surfaces stepping up, at 30, 60 and 100% of one ink. */
export function CloudLogo({ size = 24, ...props }: ComponentProps<"svg"> & { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="4.5" opacity="0.3" />
      <rect x="7" y="7" width="18" height="18" rx="4.5" opacity="0.6" />
      <rect x="11" y="11" width="18" height="18" rx="4.5" />
    </svg>
  )
}

export const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor">
  <rect x="3" y="3" width="18" height="18" rx="4.5" opacity="0.3"/>
  <rect x="7" y="7" width="18" height="18" rx="4.5" opacity="0.6"/>
  <rect x="11" y="11" width="18" height="18" rx="4.5"/>
</svg>`
