import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Check,
  ChevronRight,
  Coffee,
  Grid2X2,
  House,
  KeyRound,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  Waves,
  Wifi,
} from "lucide-react";
import {
  Button,
  FavoriteButton,
  Footer,
  Header,
  InfoDialog,
  PriceBreakdown,
  Rating,
  TripFields,
} from "@/components/stay/StayUI";
import {
  money,
  parseTrip,
  stays,
  tripError,
  tripQuery,
  type Trip,
} from "@/lib/stays";
import NotFound from "./NotFound";
export default function Listing() {
  const { id } = useParams<{ id: string }>();
  const stay = stays.find(item => item.id === id);
  const [, navigate] = useLocation();
  const [trip, setTrip] = useState<Trip>(() =>
    parseTrip(window.location.search, stay?.maxGuests)
  );
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    document.title = stay ? `${stay.name} — Away` : "Stay not found — Away";
  }, [stay]);
  if (!stay) return <NotFound />;
  const error = tripError(trip, stay.maxGuests);
  function updateTrip(value: Trip) {
    setTrip(value);
    if (!tripError(value, stay!.maxGuests))
      window.history.replaceState(
        null,
        "",
        `/listing/${stay!.id}?${tripQuery(value)}`
      );
  }
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <>
      <Header />
      <main className="detail-main" id="main-content" tabIndex={-1}>
        <div className="breadcrumbs">
          <Link href="/">
            <ArrowLeft size={14} /> All stays
          </Link>
          <ChevronRight size={12} />
          <span>{stay.country}</span>
          <ChevronRight size={12} />
          <span>{stay.place}</span>
        </div>
        <div className="detail-title-row">
          <div>
            <span className="eyebrow">YOUR LITTLE CORNER OF THE WORLD</span>
            <h1>
              {stay.name}
              <span className="title-period">.</span>
            </h1>
            <div className="detail-meta">
              <Rating stay={stay} />
              <span className="dot">·</span>
              <span>
                <MapPin size={14} />
                {stay.place}, {stay.country}
              </span>
              <span className="meta-badge">
                <Check size={12} />
                {stay.tag}
              </span>
            </div>
          </div>
          <div className="detail-actions">
            <button className="text-link" onClick={share}>
              <ArrowUpRight size={16} />
              {copied ? "Link copied" : "Share"}
            </button>
            <FavoriteButton stay={stay} />
          </div>
        </div>
        <section
          className={`gallery ${stay.gallery.length === 1 ? "single-image" : ""}`}
          aria-label="Property photos"
        >
          {Array.from(
            { length: Math.min(4, stay.gallery.length) },
            (_, index) => (
              <button
                key={index}
                className={`gallery-tile tile-${index}`}
                onClick={() => setGalleryOpen(true)}
                aria-label={`Open photo ${index + 1} of ${stay.name}`}
              >
                <img
                  src={stay.gallery[index]}
                  alt={`${stay.name} — ${index === 0 ? "the home and its surroundings" : "interior and outdoor living"}`}
                />
              </button>
            )
          )}
          <button className="gallery-view" onClick={() => setGalleryOpen(true)}>
            <Grid2X2 size={15} /> All photos
          </button>
          <span className="gallery-caption">
            <Leaf size={13} /> A place to exhale
          </span>
        </section>
        <div className="detail-columns">
          <div className="detail-content">
            <section className="host-section">
              <div>
                <h2>Entire place. Entirely yours.</h2>
                <p>
                  {stay.maxGuests} guests <span>·</span> 2 bedrooms{" "}
                  <span>·</span> 2 beds <span>·</span> 2 bathrooms
                </p>
              </div>
              <div className="host-avatar" aria-label="Demo host Alessia">
                A
              </div>
            </section>
            <div className="host-caption">
              Hosted by <strong>Alessia</strong> · Superhost · 5 years hosting{" "}
              <span className="illustrative-label">Illustrative host</span>
            </div>
            <section className="stay-highlights">
              <div>
                <KeyRound size={23} />
                <div>
                  <h3>Arrive on your own time</h3>
                  <p>Easy self check-in with a smart lock.</p>
                </div>
              </div>
              <div>
                <Sparkles size={23} />
                <div>
                  <h3>A guest-loved little escape</h3>
                  <p>Thoughtful spaces. The details that matter.</p>
                </div>
              </div>
              <div>
                <ShieldCheck size={23} />
                <div>
                  <h3>Room for a change of plans</h3>
                  <p>Flexible cancellation in this demo.</p>
                </div>
              </div>
            </section>
            <section className="about-stay">
              <span className="eyebrow">THE FEELING OF BEING HERE</span>
              <h2>A slower kind of stay.</h2>
              <p>{stay.description}</p>
              {expanded && (
                <p>
                  There’s space to share a long breakfast, find your own quiet
                  corner, and settle into the rhythm of the place. The
                  essentials are taken care of — just bring yourself. This
                  listing is fictional and is presented for a design coursework
                  demonstration.
                </p>
              )}
              <button
                className="text-link"
                onClick={() => setExpanded(value => !value)}
              >
                {expanded ? "Read less" : "More about this place"}{" "}
                <ArrowRight size={15} />
              </button>
            </section>
            <section className="amenities">
              <h2>The little things, taken care of.</h2>
              <div className="amenities-grid">
                {[
                  [Wifi, "Fast Wi-Fi"],
                  [Waves, "Private pool"],
                  [Coffee, "Fully equipped kitchen"],
                  [Sun, "Sunny outdoor terrace"],
                  [BedDouble, "Soft linen bedding"],
                  [House, "Free parking"],
                ].map(([Icon, label]) => {
                  const ItemIcon = Icon as typeof Wifi;
                  return (
                    <div key={String(label)}>
                      <ItemIcon size={22} strokeWidth={1.5} />
                      <span>{String(label)}</span>
                    </div>
                  );
                })}
              </div>
            </section>
            <section className="reviews-section">
              <div className="reviews-heading">
                <h2>
                  <Star size={19} fill="currentColor" /> {stay.rating}{" "}
                  <span>· {stay.reviews} reviews</span>
                </h2>
                <span className="illustrative-label">Illustrative reviews</span>
              </div>
              <div className="review-card">
                <div className="reviewer">
                  <span>J</span>
                  <div>
                    <strong>Jamie</strong>
                    <small>December 2026</small>
                  </div>
                  <span className="review-stars">★★★★★</span>
                </div>
                <p>
                  “Exactly the kind of place we needed. Beautiful light,
                  thoughtful details, and mornings we didn’t want to end.”
                </p>
              </div>
            </section>
          </div>
          <aside className="reservation-column">
            <form
              className="reservation-card"
              onSubmit={event => {
                event.preventDefault();
                if (!error) navigate(`/booking/${stay.id}?${tripQuery(trip)}`);
              }}
            >
              <div className="reservation-top">
                <div>
                  <strong>{money(stay.price)}</strong>
                  <span> / night</span>
                </div>
                <span>
                  <Star size={12} fill="currentColor" /> {stay.rating}
                </span>
              </div>
              <TripFields
                trip={trip}
                onChange={updateTrip}
                maxGuests={stay.maxGuests}
              />
              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                disabled={!!error}
                className="reserve-button"
              >
                Reserve your escape <ArrowRight size={17} />
              </Button>
              <p className="no-charge">You won’t be charged. This is a demo.</p>
              <PriceBreakdown stay={stay} trip={trip} />
            </form>
            <div className="booking-reassurance">
              <ShieldCheck size={20} />
              <p>
                <strong>Good stays. No surprises.</strong>
                <span>Clear prices, from the very beginning.</span>
              </p>
            </div>
          </aside>
        </div>
        <div className="detail-bottom">
          <Leaf size={18} />
          <p>Sometimes, all you need is a change of scene.</p>
          <Link href="/">
            Keep exploring <ArrowUpRight size={15} />
          </Link>
        </div>
      </main>
      <Footer />
      <InfoDialog
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        title={`${stay.name} — a closer look`}
      >
        <div className="modal-gallery">
          {stay.gallery.map((image, index) => (
            <img
              src={image}
              key={`${image}-${index}`}
              alt={`${stay.name}, photo ${index + 1}`}
            />
          ))}
        </div>
      </InfoDialog>
    </>
  );
}
