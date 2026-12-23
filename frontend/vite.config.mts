import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";
import { house } from "./lint/house.mjs";

export default defineConfig({
  plugins: [react({ compiler: true })],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    restoreMocks: true,
    unstubEnvs: true,
    unstubGlobals: true,
  },
  ...house({
    overrides: [
      {
        files: ["src/components/feedback/select-field.tsx"],
        rules: {
          "jsx-a11y/click-events-have-key-events": "off",
          "jsx-a11y/no-noninteractive-element-to-interactive-role": "off",
          "jsx-a11y/prefer-tag-over-role": "off",
        },
      },
      {
        files: ["src/components/feedback/delete-dialog.tsx"],
        rules: {
          "jsx-a11y/click-events-have-key-events": "off",
          "jsx-a11y/no-noninteractive-element-interactions": "off",
        },
      },
      {
        files: [
          "src/components/feedback/comment-thread.tsx",
          "src/components/feedback/reply-form.tsx",
        ],
        rules: { "jsx-a11y/no-autofocus": "off" },
      },
      {
        files: ["tests/setup.ts"],
        rules: { "typescript/unbound-method": "off" },
      },
    ],
  }),
});
