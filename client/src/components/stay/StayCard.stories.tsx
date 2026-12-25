import type { Meta, StoryObj } from "@storybook/react-vite";
import { FavoriteButton, Rating, StayCard } from "./StayUI";
import { stays } from "@/lib/stays";
const meta = {
  title: "Away/StayCard",
  component: StayCard,
  args: { stay: stays[0] },
  decorators: [
    Story => (
      <div style={{ width: 300 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StayCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Coastal: Story = {};
export const Cabin: Story = { args: { stay: stays[2] } };
export const WishlistToggle: Story = {
  render: () => <FavoriteButton stay={stays[0]} />,
};
export const RatingLabel: Story = { render: () => <Rating stay={stays[0]} /> };
