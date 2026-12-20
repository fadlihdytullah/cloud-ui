import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Open the preview by 127.0.0.1 too: Next blocks its dev scripts from any other origin, and the page then renders but never hydrates.
  allowedDevOrigins: ["127.0.0.1"],
  // The docs sidebar footer sits bottom-left, where Next puts its badge by default.
  devIndicators: { position: "bottom-right" },
}

export default nextConfig
