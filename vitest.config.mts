import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    include: ["tests/**/*.test.ts", "web/src/**/*.test.tsx"],
    environment: "node",
    environmentMatchGlobs: [["web/**", "jsdom"]],
    globals: true,
    setupFiles: ["web/src/test-setup.ts"],
  },
});
