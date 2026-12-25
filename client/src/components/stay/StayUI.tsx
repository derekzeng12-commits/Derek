import {
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { Link, useLocation, useSearch } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  Leaf,
  Menu,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useStays } from "@/contexts/StayContext";
import {
  costsFor,
  formatDate,
  money,
  tripQuery,
  type Stay,
  type Trip,
} from "@/lib/stays";

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
}) {
  return (
    <button className={`away-button ${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}
export function InfoDialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const opener = useRef<HTMLElement | null>(null);
  return (
    <Dialog open={open} onOpenChange={value => !value && onClose()}>
      <DialogContent
        className="away-dialog"
        onOpenAutoFocus={() => {
          opener.current = document.activeElement as HTMLElement;
        }}
        onCloseAutoFocus={event => {
          event.preventDefault();
          opener.current?.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle className="dialog-title">{title}</DialogTitle>
          <DialogDescription asChild>
            <div className="dialog-copy">{children}</div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
export function Header({ compact = false }: { compact?: boolean }) {
  const [location] = useLocation();
  const search = useSearch();
  const isWishlist =
    location === "/" && new URLSearchParams(search).get("saved") === "1";
  const [info, setInfo] = useState("");
  const { favorites } = useStays();
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="wordmark" aria-label="Away home">
            away<span>.</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link
              href="/"
              className={
                location === "/" && !isWishlist ? "nav-link active" : "nav-link"
              }
              aria-current={
                location === "/" && !isWishlist ? "page" : undefined
              }
            >
              Explore stays
            </Link>
            <Link
              href="/?saved=1"
              className={isWishlist ? "nav-link active" : "nav-link"}
              aria-current={isWishlist ? "page" : undefined}
            >
              Your wishlist{" "}
              {favorites.length > 0 && (
                <span className="nav-count">{favorites.length}</span>
              )}
            </Link>
            <button
              className="nav-link"
              onClick={() => setInfo("Our little philosophy")}
            >
              Our story
            </button>
          </nav>
          <div className="header-actions">
            <span className="currency-label">USD · EN</span>
            <button
              className="profile-button"
              aria-label="Traveller menu"
              onClick={() => setInfo("Hello, traveler.")}
            >
              <Menu size={18} />
              <span className="avatar">P</span>
            </button>
          </div>
        </div>
      </header>
      <InfoDialog open={!!info} onClose={() => setInfo("")} title={info}>
        {info === "Hello, traveler." ? (
          <>
            <p>
              This is your space to explore. Save a stay to your wishlist and
              come back whenever you like.
            </p>
            <p>
              Away is a coursework prototype. No account, real booking or
              payment is required.
            </p>
            <Link
              className="text-link"
              href="/?saved=1"
              onClick={() => setInfo("")}
            >
              Open your wishlist <ArrowRight size={16} />
            </Link>
          </>
        ) : (
          <>
            <p>
              We believe a good getaway is more than a destination. It’s morning
              light, a slower pace, and a place that feels a little like you.
            </p>
            <p>
              Away is an independent Airbnb-inspired design project. All
              properties, prices and reviews are illustrative; no real bookings
              are made.
            </p>
          </>
        )}
      </InfoDialog>
    </>
  );
}
export function Footer() {
  const [info, setInfo] = useState("");
  return (
    <>
      <footer className="site-footer">
        <div className="footer-top">
          <Link href="/" className="wordmark">
            away<span>.</span>
          </Link>
          <p>A little away. A little more you.</p>
          <Link href="/" className="footer-explore">
            Find your next escape <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Away · A design study, not a booking service.</span>
          <div>
            <button onClick={() => setInfo("Privacy, simply")}>Privacy</button>
            <button onClick={() => setInfo("A note about this demo")}>
              Terms
            </button>
            <span>English (US) · USD</span>
          </div>
        </div>
      </footer>
      <InfoDialog open={!!info} onClose={() => setInfo("")} title={info}>
        <p>
          {info === "Privacy, simply"
            ? "Your wishlist is stored only in this browser. We do not send your search, trip dates or personal details to a server. Clear your browser storage to remove your saved stays."
            : "This student design prototype uses fictional listings and illustrative prices. No payment details are collected, no reservation is created, and no actual accommodation is offered."}
        </p>
      </InfoDialog>
    </>
  );
}
export function FavoriteButton({
  stay,
  className = "",
}: {
  stay: Stay;
  className?: string;
}) {
  const { favorites, toggleFavorite } = useStays();
  const saved = favorites.includes(stay.id);
  return (
    <button
      className={`favorite-button ${saved ? "saved" : ""} ${className}`}
      aria-label={
        saved
          ? `Remove ${stay.name} from wishlist`
          : `Save ${stay.name} to wishlist`
      }
      aria-pressed={saved}
      onClick={event => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(stay.id);
      }}
    >
      <Heart
        size={19}
        fill={saved ? "currentColor" : "none"}
        strokeWidth={1.8}
      />
    </button>
  );
}
export function StayCard({ stay, trip }: { stay: Stay; trip?: Trip }) {
  const href = `/listing/${stay.id}${trip ? `?${tripQuery(trip)}` : ""}`;
  return (
    <article className="stay-card">
      <div className="card-photo">
        <Link href={href} aria-label={`View ${stay.name}`}>
          <img
            src={stay.image}
            alt={`${stay.name}, a vacation home in ${stay.place}`}
            loading="lazy"
          />
        </Link>
        <span className="property-badge">
          <span /> {stay.tag}
        </span>
        <FavoriteButton stay={stay} />
        <div className="image-indicators" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
      <Link href={href} className="card-title-link">
        <div className="card-heading">
          <h3>{stay.name}</h3>
          <span>
            <Star size={12} fill="currentColor" /> {stay.rating}
          </span>
        </div>
        <p className="card-location">
          {stay.place}, {stay.country}
        </p>
        <p className="card-description">{stay.category} · Entire place</p>
        <p className="card-price">
          <strong>{money(stay.price)}</strong> <span>/ night</span>
          <span className="card-arrow">
            <ArrowUpRight size={18} />
          </span>
        </p>
      </Link>
    </article>
  );
}
export function TripFields({
  trip,
  onChange,
  maxGuests,
  inline = false,
}: {
  trip: Trip;
  onChange: (trip: Trip) => void;
  maxGuests: number;
  inline?: boolean;
}) {
  const id = useId();
  return (
    <div className={`trip-fields ${inline ? "inline" : ""}`}>
      <div className="date-fields">
        <label htmlFor={`${id}-in`}>
          <span>CHECK-IN</span>
          <input
            id={`${id}-in`}
            type="date"
            value={trip.checkIn}
            onChange={event =>
              onChange({ ...trip, checkIn: event.target.value })
            }
          />
        </label>
        <label htmlFor={`${id}-out`}>
          <span>CHECK-OUT</span>
          <input
            id={`${id}-out`}
            type="date"
            value={trip.checkOut}
            onChange={event =>
              onChange({ ...trip, checkOut: event.target.value })
            }
          />
        </label>
      </div>
      <label className="guests-field" htmlFor={`${id}-guests`}>
        <span>GUESTS</span>
        <select
          id={`${id}-guests`}
          value={trip.guests}
          onChange={event =>
            onChange({ ...trip, guests: Number(event.target.value) })
          }
        >
          {Array.from({ length: maxGuests }, (_, index) => (
            <option key={index} value={index + 1}>
              {index + 1} {index === 0 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
export function PriceBreakdown({ stay, trip }: { stay: Stay; trip: Trip }) {
  const cost = costsFor(stay, trip);
  return (
    <div className="price-breakdown">
      <div>
        <span>
          {money(stay.price)} × {cost.nights} nights
        </span>
        <span>{money(cost.subtotal)}</span>
      </div>
      <div>
        <span>Cleaning fee</span>
        <span>{money(cost.cleaning)}</span>
      </div>
      <div>
        <span>Service fee</span>
        <span>{money(cost.service)}</span>
      </div>
      <div className="price-total">
        <strong>
          Total <small>(USD)</small>
        </strong>
        <strong>{money(cost.total)}</strong>
      </div>
    </div>
  );
}
export function Rating({ stay }: { stay: Stay }) {
  return (
    <span className="rating">
      <Star size={14} fill="currentColor" /> <strong>{stay.rating}</strong>
      <span className="dot">·</span>
      <span>{stay.reviews} reviews</span>
    </span>
  );
}
export function DemoNote() {
  return (
    <span className="demo-note">
      <Leaf size={14} /> A thoughtful escape. A coursework demo.
    </span>
  );
}
