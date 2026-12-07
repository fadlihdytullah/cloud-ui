import { defineConfig } from "vitest/config"

Object.assign(process.env, { NODE_ENV: "test" })

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: { environment: "jsdom", include: ["tests/**/*.test.tsx"] },
})
