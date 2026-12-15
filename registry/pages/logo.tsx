import type { ComponentProps } from "react"

/** Placeholder mark for the sample pages. Replace it with your own logo. */
export function AppLogo({ size = 24, ...props }: ComponentProps<"svg"> & { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="4.5" opacity="0.3" />
      <rect x="7" y="7" width="18" height="18" rx="4.5" opacity="0.6" />
      <rect x="11" y="11" width="18" height="18" rx="4.5" />
    </svg>
  )
}
