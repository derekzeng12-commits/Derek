import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, PriceBreakdown, TripFields } from "./StayUI";
import { defaultTrip, stays, tripError, type Trip } from "@/lib/stays";
function TripStory({ invalid = false }: { invalid?: boolean }) {
  const [trip, setTrip] = useState<Trip>(
    invalid ? { ...defaultTrip, checkOut: defaultTrip.checkIn } : defaultTrip
  );
  const error = tripError(trip, stays[0].maxGuests);
  return (
    <div
      style={{ width: 340, background: "#fff", padding: 24, borderRadius: 12 }}
    >
      <TripFields
        trip={trip}
        onChange={setTrip}
        maxGuests={stays[0].maxGuests}
      />
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <PriceBreakdown stay={stays[0]} trip={trip} />
      <Button disabled={!!error} style={{ width: "100%", marginTop: 20 }}>
        Reserve your escape
      </Button>
    </div>
  );
}
const meta = { title: "Away/TripFields", component: TripStory } satisfies Meta<
  typeof TripStory
>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Editable: Story = {};
export const InvalidDates: Story = { args: { invalid: true } };
