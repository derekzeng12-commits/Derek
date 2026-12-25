import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";
import path from "node:path";
const config: StorybookConfig = {
  stories: ["../client/src/**/*.stories.tsx"],
  framework: "@storybook/react-vite",
  staticDirs: [
    { from: "../client/public/images", to: "/images" },
    { from: "../client/public/fonts", to: "/fonts" },
  ],
  async viteFinal(config) {
    return mergeConfig(config, {
      publicDir: false,
      resolve: {
        alias: { "@": path.resolve(import.meta.dirname, "../client/src") },
      },
    });
  },
};
export default config;
