import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./StayUI";
const meta = {
  title: "Away/Button",
  component: Button,
  args: { children: "Reserve your escape" },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "ghost"] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = {
  args: { variant: "secondary", children: "Keep exploring" },
};
export const Ghost: Story = {
  args: { variant: "ghost", children: "Reset filters" },
};
export const Disabled: Story = { args: { disabled: true } };
