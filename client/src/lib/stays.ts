export const coastalImage = "/images/coastal-hero.webp";
export const interiorImage = "/images/coastal-interior.webp";

export type Category =
  | "All stays"
  | "Beachfront"
  | "Cabins"
  | "Design"
  | "Countryside"
  | "Amazing pools";
export type Stay = {
  id: string;
  name: string;
  place: string;
  country: string;
  category: Category;
  image: string;
  gallery: string[];
  price: number;
  rating: string;
  reviews: number;
  description: string;
  maxGuests: number;
  tag: string;
};
export const stays: Stay[] = [
  {
    id: "casa-blue",
    name: "Casa Blue",
    place: "Amalfi Coast",
    country: "Italy",
    category: "Beachfront",
    image: coastalImage,
    gallery: [
      coastalImage,
      interiorImage,
      "/images/stone-villa.webp",
      interiorImage,
    ],
    price: 245,
    rating: "4.98",
    reviews: 86,
    maxGuests: 4,
    tag: "Guest favorite",
    description:
      "A little closer to the sea. A little further from everything else. Wake up to Mediterranean light, spend slow afternoons by your private pool, and watch the coastline turn gold from the terrace.",
  },
  {
    id: "tropical-hideaway",
    name: "Tropical Hideaway",
    place: "Ubud",
    country: "Bali",
    category: "Amazing pools",
    image: "/images/bali-villa.jpeg",
    gallery: ["/images/bali-villa.jpeg", "/images/tropical-villa.jpg"],
    price: 168,
    rating: "4.96",
    reviews: 64,
    maxGuests: 6,
    tag: "Guest favorite",
    description:
      "An open-air villa tucked into the green heart of Bali. Your own pool, warm wooden interiors and a quiet terrace make room for unhurried days.",
  },
  {
    id: "pine-and-peace",
    name: "Pine & Peace",
    place: "Woodstock",
    country: "New York",
    category: "Cabins",
    image: "/images/forest-cabin.jpg",
    gallery: ["/images/forest-cabin.jpg"],
    price: 189,
    rating: "4.94",
    reviews: 112,
    maxGuests: 4,
    tag: "Superhost",
    description:
      "A warm timber cabin surrounded by the stillness of the forest. Curl up with a book, cook something good, and leave your notifications behind.",
  },
  {
    id: "the-stone-house",
    name: "The Stone House",
    place: "Mallorca",
    country: "Spain",
    category: "Countryside",
    image: "/images/stone-villa.webp",
    gallery: ["/images/stone-villa.webp", interiorImage],
    price: 215,
    rating: "4.97",
    reviews: 73,
    maxGuests: 4,
    tag: "Guest favorite",
    description:
      "A sun-washed stone house with views that go on forever. Beautifully simple spaces, a peaceful garden and the sea just a short walk away.",
  },
  {
    id: "slow-living-villa",
    name: "Slow Living Villa",
    place: "Amed",
    country: "Bali",
    category: "Design",
    image: "/images/tropical-villa.jpg",
    gallery: ["/images/tropical-villa.jpg", "/images/bali-villa.jpeg"],
    price: 156,
    rating: "4.92",
    reviews: 48,
    maxGuests: 4,
    tag: "Superhost",
    description:
      "Clean lines, soft light and a mountain-framed pool. A thoughtfully designed escape for days without a schedule.",
  },
  {
    id: "cove-retreat",
    name: "The Cove Retreat",
    place: "Praiano",
    country: "Italy",
    category: "Beachfront",
    image: interiorImage,
    gallery: [interiorImage, coastalImage],
    price: 228,
    rating: "4.95",
    reviews: 57,
    maxGuests: 2,
    tag: "Guest favorite",
    description:
      "An intimate hideaway above the Mediterranean. Natural textures, an airy living room and a terrace for two. A place to feel wonderfully away.",
  },
];
export const categories: Category[] = [
  "All stays",
  "Beachfront",
  "Cabins",
  "Design",
  "Countryside",
  "Amazing pools",
];
export function filterStays(
  query: string,
  category: Category,
  maxPrice = 500,
  savedOnly = false,
  favorites: string[] = []
) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return stays.filter(
    stay =>
      words.every(word =>
        `${stay.name} ${stay.place} ${stay.country}`
          .toLowerCase()
          .includes(word)
      ) &&
      (category === "All stays" || stay.category === category) &&
      stay.price <= maxPrice &&
      (!savedOnly || favorites.includes(stay.id))
  );
}
export type Trip = { checkIn: string; checkOut: string; guests: number };
export const defaultTrip: Trip = {
  checkIn: "2027-01-15",
  checkOut: "2027-01-18",
  guests: 2,
};
function dateValue(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const time = Date.parse(`${value}T00:00:00Z`);
  if (
    !Number.isFinite(time) ||
    new Date(time).toISOString().slice(0, 10) !== value
  )
    return NaN;
  return time;
}
export function tripError(trip: Trip, maxGuests = 6) {
  const start = dateValue(trip.checkIn),
    end = dateValue(trip.checkOut);
  if (!Number.isFinite(start) || !Number.isFinite(end))
    return "Please choose valid check-in and check-out dates.";
  if (end <= start) return "Check-out must be after check-in.";
  if ((end - start) / 86400000 > 30)
    return "Please choose a stay of 30 nights or fewer.";
  if (
    !Number.isInteger(trip.guests) ||
    trip.guests < 1 ||
    trip.guests > maxGuests
  )
    return `Choose between 1 and ${maxGuests} guests.`;
  return "";
}
export function nightsFor(trip: Trip) {
  return Math.round(
    (dateValue(trip.checkOut) - dateValue(trip.checkIn)) / 86400000
  );
}
export function costsFor(stay: Stay, trip: Trip) {
  const valid = !tripError(trip, stay.maxGuests);
  const nights = valid ? nightsFor(trip) : 0;
  const subtotal = stay.price * nights;
  const cleaning = nights ? 45 : 0;
  const service = Math.round(subtotal * 0.12);
  return {
    nights,
    subtotal,
    cleaning,
    service,
    total: subtotal + cleaning + service,
  };
}
export function tripQuery(trip: Trip) {
  return new URLSearchParams({
    checkIn: trip.checkIn,
    checkOut: trip.checkOut,
    guests: String(trip.guests),
  }).toString();
}
export function parseTrip(search: string, maxGuests = 6): Trip {
  const params = new URLSearchParams(search);
  const trip = {
    checkIn: params.get("checkIn") || defaultTrip.checkIn,
    checkOut: params.get("checkOut") || defaultTrip.checkOut,
    guests: Number(params.get("guests") || 2),
  };
  return tripError(trip, maxGuests)
    ? { ...defaultTrip, guests: Math.min(2, maxGuests) }
    : trip;
}
export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
export const money = (value: number) => `$${value.toLocaleString("en-US")}`;
