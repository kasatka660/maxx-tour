import type { Metadata } from "next";
import Tours from "../../sections/tours/Tours";
import { TOURS_PAGE_MODULE_ID } from "../../sections/tours/modules";
import "./tours-page.css";

const title = "Поиск туров — MaxxTour.by";
const description =
  "Поиск туров онлайн от MaxxTour — семейного турагентства в Минске. Сравните предложения туроператоров и выберите тур для себя и своей семьи.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tours" },
  openGraph: {
    type: "website",
    siteName: "MaxxTour.by",
    title,
    description,
    url: "/tours",
    images: ["/og-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-logo.png"],
  },
};

// Simple hero on an abstract, logo-inspired background (no photo, so the
// Santorini image stays the home page's), then the search card pulled up over
// its bottom edge (Tours variant "overlap"), as on the home page.
export default function ToursPage() {
  return (
    <div className="tours-page">
      <section className="tours-hero">
        {/* Abstract take on the logo's "o": a yellow globe with a red plane
            flying round it on a dashed route. Decorative only; hidden on
            phones (see tours-page.css). */}
        <svg
          className="tours-hero__globe"
          viewBox="0 0 640 420"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <radialGradient id="tours-globe-fill" cx="38%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#ffe98f" />
              <stop offset="100%" stopColor="#ffd72e" />
            </radialGradient>
          </defs>
          <g className="tours-hero__globe-body">
            <circle cx="400" cy="215" r="150" fill="url(#tours-globe-fill)" />
            <g className="tours-hero__globe-lines">
              <ellipse cx="400" cy="215" rx="60" ry="150" />
              <ellipse cx="400" cy="215" rx="115" ry="150" />
              <ellipse cx="400" cy="215" rx="150" ry="52" />
              <line x1="250" y1="215" x2="550" y2="215" />
            </g>
          </g>
          <ellipse
            className="tours-hero__orbit"
            cx="400"
            cy="215"
            rx="225"
            ry="72"
            transform="rotate(-16 400 215)"
          />
          <path
            className="tours-hero__route"
            d="M70 250C190 320 540 310 600 150"
          />
          <path
            className="tours-hero__plane"
            transform="translate(600 150) rotate(10) translate(-14 -14) scale(1.15)"
            d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
          />
        </svg>

        <div className="tours-hero__content">
          <h1 className="tours-hero__title">
            Поиск <span className="tours-hero__accent">туров</span>
          </h1>
          <p className="tours-hero__subtitle">
            Выберите направление, даты и количество туристов — мы покажем
            актуальные предложения туроператоров.
          </p>
        </div>
      </section>

      <Tours moduleId={TOURS_PAGE_MODULE_ID} />
    </div>
  );
}
