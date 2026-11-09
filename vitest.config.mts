import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Component tests opt in to a browser-like DOM with `// @vitest-environment jsdom`.
    environment: "node",
    include: ["app/**/*.test.{ts,tsx}", "lib/**/*.test.ts"],
  },
});
