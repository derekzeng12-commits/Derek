import type { Preview } from "@storybook/react-vite";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { StayProvider } from "../client/src/contexts/StayContext";
import "../client/src/index.css";
const memory = memoryLocation({ path: "/" });
const preview: Preview = {
  decorators: [
    Story => (
      <Router hook={memory.hook}>
        <StayProvider>
          <Story />
        </StayProvider>
      </Router>
    ),
  ],
  parameters: {
    layout: "padded",
    backgrounds: {
      options: {
        warm: { name: "Warm white", value: "#fbfaf7" },
        white: { name: "White", value: "#ffffff" },
      },
    },
  },
};
export default preview;
