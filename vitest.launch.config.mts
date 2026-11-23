import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/** Release gate (`pnpm check:launch`): fails while required-for-launch content is still pending. */
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["tests/launch/**/*.test.ts"],
  },
});
