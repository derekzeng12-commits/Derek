import { useEffect, useState } from "react";
import { Link, useSearch } from "wouter";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Heart,
  House,
  Mountain,
  Palmtree,
  Search,
  SlidersHorizontal,
  Sparkles,
  TreePine,
  Waves,
  X,
} from "lucide-react";
import {
  Button,
  Footer,
  Header,
  InfoDialog,
  StayCard,
} from "@/components/stay/StayUI";
import { useStays } from "@/contexts/StayContext";
import {
  categories,
  coastalImage,
  filterStays,
  money,
  defaultTrip,
  type Category,
} from "@/lib/stays";
const icons = [House, Waves, TreePine, Sparkles, Mountain, Palmtree];
export default function Home() {
  const search = useSearch();
  const savedOnly = new URLSearchParams(search).get("saved") === "1";
  const [query, setQuery] = useState("");
  const [input, setInput] = useState("");
  const [category, setCategory] = useState<Category>("All stays");
  const [maxPrice, setMaxPrice] = useState(500);
  const [filterOpen, setFilterOpen] = useState(false);
  const [dates, setDates] = useState("Any week");
  const [guests, setGuests] = useState("Any guests");
  const { favorites } = useStays();
  const guestCount =
    guests === "Just me" ? 1 : guests === "A little group" ? 4 : 2;
  const trip = {
    ...defaultTrip,
    guests: guestCount,
    checkOut:
      dates === "A weekend away"
        ? "2027-01-17"
        : dates === "A longer escape"
          ? "2027-01-22"
          : defaultTrip.checkOut,
  };
  const results = filterStays(
    query,
    category,
    maxPrice,
    savedOnly,
    favorites
  ).filter(stay => guests === "Any guests" || stay.maxGuests >= guestCount);
  useEffect(() => {
    document.title = savedOnly
      ? "Your wishlist — Away"
      : "Away — Find your kind of getaway";
  }, [savedOnly]);
  function runSearch(event: React.FormEvent) {
    event.preventDefault();
    setQuery(input);
    document.getElementById("stays")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  }
  return (
    <>
      <Header />
      <main className="home-main" id="main-content" tabIndex={-1}>
        <div className="intro-strip">
          <span>GOOD PLACES. BETTER MOMENTS.</span>
          <span>
            Made for getting a little away <ArrowUpRight size={15} />
          </span>
        </div>
        <section className="hero" aria-label="Your next getaway">
          <img
            className="hero-photo"
            src={coastalImage}
            alt="A Mediterranean villa terrace overlooking the turquoise sea"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <span /> LESS EVERYDAY. MORE AWAY.
            </span>
            <h1>
              Somewhere worth
              <br />
              <em>slowing down.</em>
            </h1>
            <p>
              Extraordinary stays for ordinary days.
              <br />
              Find a place that feels a little more like you.
            </p>
            <a className="hero-cta" href="#stays">
              Explore our stays <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-location">
            <span>ON OUR RADAR</span>
            <strong>The Mediterranean edit</strong>
            <span>Sun-washed spaces. Endless blue.</span>
          </div>
          <form className="search-bar" onSubmit={runSearch}>
            <label className="search-destination">
              <span>WHERE</span>
              <div>
                <Search size={18} />
                <input
                  aria-label="Search destinations or stays"
                  placeholder="Your next happy place"
                  value={input}
                  onChange={event => setInput(event.target.value)}
                />
                {input && (
                  <button
                    type="button"
                    className="clear-search"
                    aria-label="Clear search"
                    onClick={() => {
                      setInput("");
                      setQuery("");
                    }}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </label>
            <label className="search-select">
              <span>WHEN</span>
              <select
                aria-label="Travel flexibility, using illustrative January 2027 dates"
                value={dates}
                onChange={event => setDates(event.target.value)}
              >
                <option>Any week</option>
                <option>A weekend away</option>
                <option>A longer escape</option>
              </select>
            </label>
            <label className="search-select">
              <span>WHO</span>
              <select
                aria-label="Travel party"
                value={guests}
                onChange={event => setGuests(event.target.value)}
              >
                <option>Any guests</option>
                <option>Just me</option>
                <option>Two of us</option>
                <option>A little group</option>
              </select>
            </label>
            <Button type="submit" className="search-submit">
              Find a stay <Search size={17} />
            </Button>
          </form>
        </section>
        <section className="stays-section" id="stays">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A STAY FOR EVERY STATE OF MIND</span>
              <h2>
                {savedOnly
                  ? "Your little collection."
                  : "Find your kind of getaway."}
              </h2>
            </div>
            <p>
              {savedOnly ? (
                "Good places, saved for later."
              ) : (
                <>
                  Thoughtfully chosen.
                  <br />
                  Never ordinary.
                </>
              )}
            </p>
          </div>
          <div className="browse-toolbar">
            <div className="category-tabs" aria-label="Stay categories">
              {categories.map((item, index) => {
                const Icon = icons[index];
                return (
                  <button
                    key={item}
                    className={`category-tab ${category === item ? "selected" : ""}`}
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                  >
                    <Icon size={19} strokeWidth={1.6} />
                    {item}
                  </button>
                );
              })}
            </div>
            <button
              className={`filter-button ${maxPrice < 500 ? "has-filter" : ""}`}
              onClick={() => setFilterOpen(true)}
            >
              <SlidersHorizontal size={16} /> Filters{" "}
              {maxPrice < 500 && <span className="filter-dot" />}
            </button>
          </div>
          {(query || maxPrice < 500 || savedOnly) && (
            <div className="results-info" role="status">
              {results.length} {results.length === 1 ? "stay" : "stays"}{" "}
              {savedOnly
                ? "in your wishlist"
                : query
                  ? `for “${query}”`
                  : `under ${money(maxPrice)} / night`}
              <button
                onClick={() => {
                  setInput("");
                  setQuery("");
                  setCategory("All stays");
                  setMaxPrice(500);
                  setGuests("Any guests");
                  setDates("Any week");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
          <div className="stays-grid">
            {results.map(stay => (
              <StayCard key={stay.id} stay={stay} trip={trip} />
            ))}
          </div>
          {results.length === 0 && (
            <div className="empty-state">
              {savedOnly ? <Heart size={35} /> : <Search size={35} />}
              <h3>
                {savedOnly
                  ? "Your next favorite is out there."
                  : "A little too far off the map."}
              </h3>
              <p>
                {savedOnly
                  ? "Tap the heart on any stay to save it here."
                  : "No stays match just yet. Try another place or adjust your filters."}
              </p>
              {savedOnly ? (
                <Link href="/" className="away-button secondary">
                  Browse all stays
                </Link>
              ) : (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuery("");
                    setInput("");
                    setCategory("All stays");
                    setMaxPrice(500);
                    setGuests("Any guests");
                    setDates("Any week");
                  }}
                >
                  Clear filters
                </Button>
              )}
            </div>
          )}
          <div className="collection-note">
            <span>
              <span className="tiny-star">✧</span> Small collection. Big
              possibilities.
            </span>
            <span>{results.length} thoughtfully selected stays</span>
          </div>
        </section>
        <section className="editorial-banner">
          <div className="editorial-symbol">
            <House size={36} strokeWidth={1.1} />
          </div>
          <div>
            <span className="eyebrow">NOT JUST WHERE. HOW IT FEELS.</span>
            <h2>A little away. A little more you.</h2>
            <p>
              Places with a point of view, for people who need a change of
              scene.
            </p>
          </div>
          <a className="editorial-link" href="#stays">
            Find your place <ArrowUpRight size={18} />
          </a>
        </section>
      </main>
      <Footer />
      <InfoDialog
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Find your sweet spot"
      >
        <p>
          Choose a nightly budget. Prices are in USD, before cleaning and
          service fees.
        </p>
        <label className="range-label" htmlFor="price-range">
          Maximum price <strong>{money(maxPrice)} / night</strong>
        </label>
        <input
          id="price-range"
          className="price-range"
          type="range"
          min="150"
          max="500"
          step="5"
          value={maxPrice}
          onChange={event => setMaxPrice(Number(event.target.value))}
        />
        <div className="filter-modal-actions">
          <Button variant="ghost" onClick={() => setMaxPrice(500)}>
            Reset
          </Button>
          <Button onClick={() => setFilterOpen(false)}>
            Show {results.length} stays <ArrowRight size={16} />
          </Button>
        </div>
      </InfoDialog>
    </>
  );
}
