import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Footer, Header, InfoDialog } from "./StayUI";
function ChromeStory() {
  return <Header />;
}
const meta = {
  title: "Away/Navigation",
  component: ChromeStory,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ChromeStory>;
export default meta;
type Story = StoryObj<typeof meta>;
export const SharedHeader: Story = {};
export const SharedFooter: Story = { render: () => <Footer /> };
function DialogStory() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ padding: 24 }}>
      <Button onClick={() => setOpen(true)}>Open demo notice</Button>
      <InfoDialog
        open={open}
        onClose={() => setOpen(false)}
        title="A note about this demo"
      >
        <p>
          No real reservation or payment is made. Press Escape or the close
          button to return.
        </p>
      </InfoDialog>
    </div>
  );
}
export const AccessibleDialog: Story = { render: () => <DialogStory /> };
