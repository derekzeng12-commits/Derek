import { describe, expect, it } from "vitest";
import {
  costsFor,
  defaultTrip,
  filterStays,
  formatDate,
  money,
  nightsFor,
  parseTrip,
  stays,
  tripError,
  tripQuery,
} from "../client/src/lib/stays";

describe("stay search and filters", () => {
  it("shows the complete collection by default", () =>
    expect(filterStays("", "All stays")).toHaveLength(stays.length));
  it("finds a country ignoring case and spaces", () =>
    expect(filterStays("  ITALY  ", "All stays").map(stay => stay.id)).toEqual([
      "casa-blue",
      "cove-retreat",
    ]));
  it("requires all search words to match", () =>
    expect(
      filterStays("tropical bali", "All stays").map(stay => stay.id)
    ).toEqual(["tropical-hideaway"]));
  it("combines category and price", () =>
    expect(filterStays("", "Beachfront", 230).map(stay => stay.id)).toEqual([
      "cove-retreat",
    ]));
  it("shows a useful empty result", () =>
    expect(filterStays("neverland", "All stays")).toEqual([]));
  it("filters saved items only", () =>
    expect(
      filterStays("", "All stays", 500, true, ["pine-and-peace"]).map(
        stay => stay.id
      )
    ).toEqual(["pine-and-peace"]));
  it("starts with an empty wishlist", () =>
    expect(filterStays("", "All stays", 500, true, [])).toEqual([]));
});

describe("trip validation and totals", () => {
  it("accepts the default trip", () =>
    expect(tripError(defaultTrip, 4)).toBe(""));
  it("counts UTC nights consistently", () =>
    expect(nightsFor(defaultTrip)).toBe(3));
  it("rejects same-day check-out", () =>
    expect(
      tripError({ ...defaultTrip, checkOut: defaultTrip.checkIn })
    ).toContain("after"));
  it("rejects reversed dates", () =>
    expect(tripError({ ...defaultTrip, checkOut: "2027-01-14" })).toContain(
      "after"
    ));
  it("rejects a nonexistent calendar date", () =>
    expect(tripError({ ...defaultTrip, checkIn: "2027-02-30" })).toContain(
      "valid"
    ));
  it("rejects missing dates", () =>
    expect(tripError({ ...defaultTrip, checkIn: "" })).toContain("valid"));
  it("rejects stays longer than 30 nights", () =>
    expect(tripError({ ...defaultTrip, checkOut: "2027-03-01" })).toContain(
      "30"
    ));
  it("rejects excessive guests", () =>
    expect(tripError({ ...defaultTrip, guests: 5 }, 4)).toContain("4 guests"));
  it("rejects zero and fractional guests", () => {
    expect(tripError({ ...defaultTrip, guests: 0 })).not.toBe("");
    expect(tripError({ ...defaultTrip, guests: 1.5 })).not.toBe("");
  });
  it("uses the nightly rate, one cleaning fee and rounded service fee", () => {
    const cost = costsFor(stays[0], defaultTrip);
    expect(cost.subtotal).toBe(stays[0].price * 3);
    expect(cost.cleaning).toBe(45);
    expect(cost.service).toBe(Math.round(stays[0].price * 3 * 0.12));
    expect(cost.total).toBe(cost.subtotal + cost.cleaning + cost.service);
  });
  it("does not show a negative charge for invalid dates", () =>
    expect(
      costsFor(stays[0], { ...defaultTrip, checkOut: defaultTrip.checkIn })
        .total
    ).toBe(0));
  it("preserves trip details through the route query", () =>
    expect(parseTrip(`?${tripQuery(defaultTrip)}`, 4)).toEqual(defaultTrip));
  it("falls back safely for a malformed URL", () =>
    expect(parseTrip("?guests=bad&checkIn=garbage", 4)).toEqual(defaultTrip));
  it("formats money and dates in the declared locale", () => {
    expect(money(1250)).toBe("$1,250");
    expect(formatDate("2027-01-15")).toBe("Jan 15");
  });
});
