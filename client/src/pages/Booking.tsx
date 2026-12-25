import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Heart,
  Leaf,
  MapPin,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import {
  Button,
  Footer,
  Header,
  InfoDialog,
  PriceBreakdown,
  TripFields,
} from "@/components/stay/StayUI";
import {
  costsFor,
  formatDate,
  money,
  parseTrip,
  stays,
  tripError,
  tripQuery,
  type Trip,
} from "@/lib/stays";
import NotFound from "./NotFound";
export default function Booking() {
  const { id } = useParams<{ id: string }>();
  const stay = stays.find(item => item.id === id);
  const [, navigate] = useLocation();
  const [trip, setTrip] = useState<Trip>(() =>
    parseTrip(window.location.search, stay?.maxGuests)
  );
  const [draft, setDraft] = useState(trip);
  const [editing, setEditing] = useState(false);
  const [confirmed, setConfirmed] = useState(
    () =>
      new URLSearchParams(window.location.search).get("demo") === "confirmed"
  );
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    document.title = confirmed
      ? "You’re a little closer to away — Away"
      : "Confirm your getaway — Away";
    if (confirmed) document.getElementById("confirmation-title")?.focus();
  }, [confirmed]);
  if (!stay) return <NotFound />;
  const cost = costsFor(stay, trip);
  function confirm(event: React.FormEvent) {
    event.preventDefault();
    if (!accepted) {
      setError(
        "Please acknowledge that this is a demo, with no real booking or payment."
      );
      return;
    }
    setError("");
    setConfirmed(true);
    window.history.replaceState(
      null,
      "",
      `/booking/${stay!.id}?${tripQuery(trip)}&demo=confirmed`
    );
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }
  function saveTrip() {
    if (tripError(draft, stay!.maxGuests)) return;
    setTrip(draft);
    window.history.replaceState(
      null,
      "",
      `/booking/${stay!.id}?${tripQuery(draft)}`
    );
    setEditing(false);
  }
  return (
    <>
      <Header />
      <main className="booking-main" id="main-content" tabIndex={-1}>
        <div className="breadcrumbs">
          <Link href={`/listing/${stay.id}?${tripQuery(trip)}`}>
            <ArrowLeft size={14} /> Back to your stay
          </Link>
        </div>
        <div className="booking-progress">
          <span className="complete">
            <Check size={12} /> Find your place
          </span>
          <i />
          <span className={confirmed ? "complete" : "current"}>
            {confirmed ? <Check size={12} /> : <span>2</span>} Make it yours
          </span>
          <i />
          <span className={confirmed ? "current" : ""}>
            <span>3</span> A little more away
          </span>
        </div>
        {confirmed ? (
          <section className="confirmation-heading">
            <span className="success-icon">
              <Check size={29} strokeWidth={1.5} />
            </span>
            <span className="eyebrow">YOUR DEMO JOURNEY IS COMPLETE</span>
            <h1 id="confirmation-title" tabIndex={-1}>
              You’re a little closer
              <br />
              to <em>away.</em>
            </h1>
            <p>
              Your demo itinerary is ready. No reservation has been made
              <br className="desktop-break" /> and no money has changed hands.
            </p>
          </section>
        ) : (
          <div className="booking-heading">
            <span className="eyebrow">GOOD DAYS ARE ON THE HORIZON</span>
            <h1>
              Make a little room
              <br />
              for <em>away.</em>
            </h1>
            <p>One last look at your next change of scene.</p>
          </div>
        )}
        <div className={`booking-columns ${confirmed ? "is-confirmed" : ""}`}>
          <div className="booking-content">
            <section className="trip-summary">
              <div className="trip-heading">
                <h2>{confirmed ? "Your demo itinerary" : "Your getaway"}</h2>
                {!confirmed && (
                  <button
                    className="text-link"
                    onClick={() => {
                      setDraft(trip);
                      setEditing(true);
                    }}
                  >
                    Edit trip
                  </button>
                )}
              </div>
              <div className="trip-row">
                <CalendarDays size={21} />
                <div>
                  <strong>
                    {formatDate(trip.checkIn)} – {formatDate(trip.checkOut)},{" "}
                    {trip.checkIn.slice(0, 4)}
                  </strong>
                  <span>{cost.nights} nights, with nowhere else to be</span>
                </div>
              </div>
              <div className="trip-row">
                <Users size={21} />
                <div>
                  <strong>
                    {trip.guests} {trip.guests === 1 ? "guest" : "guests"}
                  </strong>
                  <span>The whole place, just for you</span>
                </div>
              </div>
            </section>
            {confirmed ? (
              <>
                <section className="demo-success" role="status">
                  <CheckCircle2 size={23} />
                  <div>
                    <h3>Demo confirmed, not a real booking.</h3>
                    <p>
                      This prototype has saved your itinerary in the page URL.
                      It has not contacted a host, taken payment or booked
                      accommodation.
                    </p>
                  </div>
                </section>
                <section className="next-steps">
                  <h2>Keep that feeling going.</h2>
                  <p>
                    Take another look at your stay or find somewhere else that
                    feels like you.
                  </p>
                  <Button
                    onClick={() =>
                      navigate(`/listing/${stay.id}?${tripQuery(trip)}`)
                    }
                  >
                    Return to your stay <ArrowRight size={17} />
                  </Button>
                  <Link className="text-link" href="/">
                    Explore more places
                  </Link>
                </section>
              </>
            ) : (
              <form onSubmit={confirm}>
                <section className="demo-payment">
                  <div className="demo-payment-heading">
                    <ShieldCheck size={22} />
                    <h2>A getaway without the checkout.</h2>
                  </div>
                  <p>
                    Away is a design coursework prototype. You can explore the
                    whole journey, but no payment details are needed and nothing
                    is actually booked.
                  </p>
                  <div className="demo-payment-label">
                    <span>DEMO MODE</span>
                    <span>No card. No charge. Just a little imagination.</span>
                  </div>
                </section>
                <section className="cancellation-note">
                  <h3>A little flexibility goes a long way.</h3>
                  <p>
                    Cancellation policies shown on this site are illustrative.
                    For a real stay, always review the host’s actual terms
                    before booking.
                  </p>
                </section>
                <label className="demo-checkbox">
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={event => {
                      setAccepted(event.target.checked);
                      setError("");
                    }}
                  />
                  <span>
                    I understand this is a demo. No real reservation or payment
                    will be made.
                  </span>
                </label>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <Button type="submit" className="confirm-button">
                  Confirm demo getaway <ArrowRight size={18} />
                </Button>
                <p className="secure-note">
                  <ShieldCheck size={13} /> Your imagination is all you need.
                </p>
              </form>
            )}
          </div>
          <aside className="booking-receipt">
            <div className="receipt-photo">
              <img src={stay.image} alt={`${stay.name} in ${stay.place}`} />
              <span className="receipt-badge">{stay.tag}</span>
            </div>
            <div className="receipt-body">
              <span className="eyebrow">YOUR PLACE TO EXHALE</span>
              <h2>{stay.name}</h2>
              <p>
                <MapPin size={13} />
                {stay.place}, {stay.country}
              </p>
              <span className="rating">
                <Star size={12} fill="currentColor" />
                <strong>{stay.rating}</strong> · {stay.reviews} reviews
              </span>
              <div className="receipt-divider" />
              <h3>Good things, clearly priced.</h3>
              <PriceBreakdown stay={stay} trip={trip} />
              <p className="receipt-note">
                <Leaf size={14} /> An illustrative total. Nothing is charged.
              </p>
            </div>
          </aside>
        </div>
        <div className="booking-footer-note">
          <Heart size={16} />
          <span>
            Designed for a little less rush, and a little more possibility.
          </span>
        </div>
      </main>
      <Footer />
      <InfoDialog
        open={editing}
        onClose={() => setEditing(false)}
        title="A little change of plans"
      >
        <p>
          Adjust your dates and guests. Your total will update when you save.
        </p>
        <TripFields
          trip={draft}
          onChange={setDraft}
          maxGuests={stay.maxGuests}
        />
        {tripError(draft, stay.maxGuests) && (
          <p role="alert" className="form-error">
            {tripError(draft, stay.maxGuests)}
          </p>
        )}
        <Button
          className="save-trip-button"
          disabled={!!tripError(draft, stay.maxGuests)}
          onClick={saveTrip}
        >
          Save your trip <ArrowRight size={16} />
        </Button>
      </InfoDialog>
    </>
  );
}
