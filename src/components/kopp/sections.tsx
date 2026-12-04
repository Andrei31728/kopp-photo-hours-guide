import { Link, ClientOnly } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Camera, Star, Plus } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { business, historySource, openingHours } from "@/lib/kopp";
import coffeePhoto from "@/assets/kopp-1.jpg.asset.json";
import cakePhoto from "@/assets/kopp-2.jpg.asset.json";
import tablePhoto from "@/assets/kopp-3.jpg.asset.json";
import momentsPhoto from "@/assets/kopp-5.jpg.asset.json";
import baristaPhoto from "@/assets/kopp-6.jpg.asset.json";
const CoffeeBean = lazy(() => import("./coffee-bean"));
export function Sculpture() {
  return (
    <ClientOnly fallback={<div />}>
      <Suspense fallback={<div />}>
        <CoffeeBean />
      </Suspense>
    </ClientOnly>
  );
}
export function Photo({
  label,
  number = "01",
  src,
  source,
}: {
  label: string;
  number?: string;
  src?: string;
  source?: string;
}) {
  if (src)
    return (
      <figure className="editorial-photo">
        <img src={src} alt={label} loading="lazy" width={640} height={640} />
        <figcaption>
          <span>{label}</span>
          <a href={source ?? business.instagram} target="_blank" rel="noreferrer">
            @kopp.specialty.coffee ↗
          </a>
        </figcaption>
      </figure>
    );
  return (
    <div
      className="photo-placeholder"
      role="img"
      aria-label={`${label}: original KOPP photo pending permission`}
    >
      <span className="photo-number">KOPP / {number}</span>
      <div className="photo-center">
        <Camera />
        <span className="eyebrow">{label}</span>
        <span className="text-[10px]">Original KOPP photograph pending</span>
      </div>
      <div className="photo-caption">
        <span>AUTHENTIC PHOTOGRAPHY ONLY</span>
        <Plus size={12} />
      </div>
    </div>
  );
}
export function Hero() {
  return (
    <>
      <section className="hero reveal">
        <img
          className="hero-photograph"
          src={coffeePhoto.url}
          alt="KOPP coffee with festive latte art by Ionuț"
          width={640}
          height={640}
          fetchPriority="high"
        />
        <div className="hero-top">
          <span className="eyebrow">
            A LITTLE CORNER OF COTROCENI
            <br />
            BUCHAREST, ROMANIA
          </span>
          <span className="eyebrow hero-edition">
            SPECIALTY COFFEE
            <br />& EVERYDAY CONNECTIONS
          </span>
        </div>
        <div className="hero-sculpture">
          <Sculpture />
        </div>
        <h1>
          MORE THAN
          <br />
          JUST A <span className="coffee-word">COFFEE.</span>
        </h1>
        <div className="hero-bottom">
          <div>
            <p className="hero-copy">
              A little corner of Cotroceni, made for good coffee and slower moments.
            </p>
            <div className="hero-actions">
              <Button variant="editorial" asChild>
                <Link to="/the-space">
                  EXPLORE KOPP
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="editorial" asChild>
                <Link to="/find-us">
                  FIND US
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
          <a
            className="photo-notice"
            href="https://www.instagram.com/kopp.specialty.coffee/p/Dgen-8wMyjo/"
            target="_blank"
            rel="noreferrer"
          >
            KOPP · Latte art by Ionuț / @ionut_daniel28 ↗
          </a>
          <a href="#experience" className="hero-scroll" aria-label="Discover the KOPP experience">
            <span className="eyebrow">TAKE YOUR TIME</span>
            <span className="round-arrow">
              <ArrowDown size={17} />
            </span>
          </a>
        </div>
      </section>
      <div className="ticker">
        <span>SPECIALTY COFFEE</span>
        <Plus />
        <span>A HOUSE WITH A STORY</span>
        <Plus />
        <span>ROOM TO SLOW DOWN</span>
        <Plus className="ticker-extra" />
        <span className="ticker-extra">COTROCENI, WITH LOVE</span>
      </div>
    </>
  );
}
export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-heading">
        <span className="eyebrow">01 / THE KOPP EXPERIENCE</span>
        <h2>
          BEHIND A QUIET ENTRANCE,
          <br />A WORLD OF ITS OWN.
        </h2>
      </div>
      <div className="experience-layout">
        <div>
          <Photo
            label="Coffee and everyday moments at KOPP"
            src={momentsPhoto.url}
            source="https://www.instagram.com/kopp.specialty.coffee/p/DcVZ4wdtxDb/"
          />
          <div className="caption">
            <span>A HOUSE. MANY LITTLE WORLDS.</span>
            <span>COTROCENI / 01</span>
          </div>
        </div>
        <div className="experience-aside">
          <p>
            Hidden in a historic house in Cotroceni, KOPP opens into a collection of welcoming rooms
            where specialty coffee, familiar faces and a little cinematic nostalgia come together.
          </p>
          <Link to="/the-space" className="text-link">
            STEP INSIDE
            <ArrowUpRight size={16} />
          </Link>
          <Photo
            label="Around the table at KOPP"
            number="02"
            src={tablePhoto.url}
            source="https://www.instagram.com/kopp.specialty.coffee/p/DgSEiBeNnkn/"
          />
        </div>
      </div>
    </section>
  );
}
export function CoffeeStory() {
  return (
    <section className="section coffee-section">
      <div>
        <span className="eyebrow">02 / THE COFFEE RITUAL</span>
        <h2>
          SMALL BEAN.
          <br />A WHOLE WORLD.
        </h2>
        <p>
          Origin, roasting, and a little care at the bar. Specialty coffee is an invitation to
          notice the details — and find what you love in the cup.
        </p>
        <p className="mt-5">At KOPP, coffee from Italy’s Bugan Coffee Lab is part of that story.</p>
        <Button variant="editorial" asChild>
          <Link to="/coffee-food">
            COFFEE & GOOD THINGS
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div>
        <Photo
          label="Ionuț at the KOPP coffee bar"
          src={baristaPhoto.url}
          source="https://www.instagram.com/kopp.specialty.coffee/p/DdIwGIhN5qU/"
        />
        <div className="coffee-detail">
          <span>THE EVERYDAY, MADE SPECIAL.</span>
          <span>BUGAN COFFEE LAB / ITALY</span>
        </div>
      </div>
    </section>
  );
}
export function Story({ full = false }: { full?: boolean }) {
  return (
    <section className="section story-band">
      <div>
        <span className="eyebrow">03 / OUR STORY</span>
        <h2>
          ROOTED IN COTROCENI.
          <br />
          MADE FOR GOOD MOMENTS.
        </h2>
        <p>
          Some houses hold more than rooms. On Strada Doctor Joseph Lister, KOPP lives in the house
          once home to Romanian film director Nicolae Corjos.
        </p>
        <p className="mt-5">
          A room inspired by Liceenii keeps a little of that cinematic spirit alive. Around it, new
          stories unfold over coffee: a conversation, a familiar face, an unhurried afternoon.
        </p>
        {full ? (
          <>
            <p className="mt-5">
              KOPP opened on 1 February 2025. Its connection to Romanian cinema is part of the place
              itself — not a theme borrowed for the occasion.
            </p>
            <a href={historySource} className="source-link" target="_blank" rel="noreferrer">
              The house’s story, documented by Radio România Cultural ↗
            </a>
          </>
        ) : (
          <Link to="/our-story" className="text-link">
            GET TO KNOW KOPP
            <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      <Photo label="The Liceenii room" number="03" />
    </section>
  );
}
export function Reviews() {
  return (
    <section className="section reviews">
      <div>
        <span className="eyebrow">A FEW WORDS FROM OUR GUESTS</span>
        <div className="rating mt-6">
          4.9<span> / 5</span>
        </div>
        <div className="stars">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} size={16} fill="currentColor" />
          ))}
        </div>
        <span className="eyebrow">ON GOOGLE · RATING MAY CHANGE</span>
      </div>
      <div>
        <div className="review-text">
          Good coffee. A warm welcome.
          <br />
          And plenty of room to feel at home.
        </div>
        <div className="review-attribution">
          An editorial summary of recurring themes in public Google reviews.
        </div>
        <a href={business.reviews} target="_blank" rel="noreferrer" className="text-link">
          READ MORE REVIEWS
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
export function Visit() {
  return (
    <section className="section visit">
      <span className="eyebrow">04 / COME BY</span>
      <h2 className="mt-6">
        YOUR NEXT COFFEE
        <br />
        IS IN COTROCENI.
      </h2>
      <div className="visit-grid">
        <div>
          <div className="visit-info">
            <div>
              <span className="eyebrow">FIND OUR LITTLE CORNER</span>
              <h3>KOPP Specialty Coffee</h3>
              <p>
                {business.address}
                <br />
                {business.city}
              </p>
              <a className="text-link" href={business.directions} target="_blank" rel="noreferrer">
                GET DIRECTIONS
                <ArrowUpRight size={16} />
              </a>
            </div>
            <div>
              <span className="eyebrow">SAY HELLO</span>
              <div className="mt-4">
                <a className="contact-link" href={business.telephone}>
                  {business.phone}
                </a>
                <a className="contact-link" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
                <a
                  className="contact-link mt-3"
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  @kopp.specialty.coffee ↗
                </a>
              </div>
            </div>
          </div>
          <div className="mt-9 border-t border-border pt-5">
            <span className="eyebrow">OPENING HOURS</span>
            <dl className="opening-hours">
              {openingHours.map(({ day, open, close }) => (
                <div key={day}>
                  <dt>{day}</dt>
                  <dd>
                    {open}–{close}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <iframe
          className="map"
          title="KOPP Specialty Coffee location in Cotroceni"
          src={business.map}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
export function MenuExperience() {
  const [selection, setSelection] = useState<"coffee" | "sweet">("coffee");
  return (
    <section className="section">
      <div className="menu-tabs">
        <Button
          variant="ghost"
          aria-pressed={selection === "coffee"}
          onClick={() => setSelection("coffee")}
        >
          The coffee
        </Button>
        <Button
          variant="ghost"
          aria-pressed={selection === "sweet"}
          onClick={() => setSelection("sweet")}
        >
          Something sweet
        </Button>
      </div>
      <div className="menu-panel">
        <Photo
          label={selection === "coffee" ? "Coffee at KOPP" : "Sweet things at KOPP"}
          number="04"
          src={selection === "coffee" ? coffeePhoto.url : cakePhoto.url}
          source={
            selection === "coffee"
              ? "https://www.instagram.com/kopp.specialty.coffee/p/Dgen-8wMyjo/"
              : "https://www.instagram.com/kopp.specialty.coffee/p/DeExazmDT7k/"
          }
        />
        <div>
          <span className="eyebrow">
            {selection === "coffee" ? "A DAILY RITUAL" : "A LITTLE SOMETHING EXTRA"}
          </span>
          <h2>
            {selection === "coffee" ? (
              <>
                GOOD COFFEE.
                <br />
                GOOD COMPANY.
              </>
            ) : (
              <>
                SOMETHING SWEET.
                <br />
                STAY A LITTLE.
              </>
            )}
          </h2>
          <p>
            {selection === "coffee"
              ? "Specialty coffee from Bugan Coffee Lab, prepared at the KOPP bar. Take a moment, find your favourite cup, and make yourself at home."
              : "A coffee is even better with something on the side. Discover the café’s current pastry and dessert selection when you visit."}
          </p>
          <p className="menu-note">
            For today’s selection and prices, ask us at the bar or get in touch. Our current
            official menu has not yet been published here.
          </p>
          <a className="text-link" href={business.telephone}>
            ASK ABOUT TODAY’S MENU
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
export function PageTitle({ label, title, copy }: { label: string; title: string; copy: string }) {
  return (
    <section className="page-title reveal">
      <span className="eyebrow">KOPP / {label}</span>
      <h1>{title}</h1>
      <p>{copy}</p>
    </section>
  );
}
