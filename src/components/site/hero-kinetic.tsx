import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";

// Hero工廠 H03 Kinetic Statement: one giant word per slide.
// Sticky header (94px phone / 106px desktop) + section top padding sits above the framed stage (stage starts at 114 / 130 / 138px):
// desktop min(80svh, 750); laptop also <= 100svh - 138 - 64 so the next section peeks; tablet min(70svh, 640); phone max(440, min(560, 100svh - 114 - 120)).
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-234px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-202px)))]";

const P = (f: string) => `/assets/projects/${f}`;

const giant =
  "block font-heading text-[clamp(64px,15vw,210px)] font-bold leading-[0.86] tracking-[-0.035em] text-primary-foreground";

function Statement({
  eyebrow,
  word,
  line,
  children,
  main = false,
  lead,
}: {
  eyebrow: string;
  word: ReactNode;
  line: string;
  children: ReactNode;
  main?: boolean;
  lead?: string;
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="flex h-full flex-col justify-end px-6 pb-20 pt-10 sm:px-8 md:px-10 md:pb-24 lg:px-14">
      <span data-hero-in className="eyebrow !text-primary-foreground/85">
        {eyebrow}
      </span>
      <H className="m-0">
        {lead && (
          <span
            data-hero-in
            className="mb-3 block font-body text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/80 md:text-base"
          >
            {lead}
          </span>
        )}
        <span data-hero-title className={giant}>
          {word}
        </span>
      </H>
      <div
        data-hero-in
        className="mt-6 flex flex-col gap-5 md:mt-8 md:flex-row md:items-end md:justify-between"
      >
        <p className="max-w-xl text-base leading-7 text-primary-foreground/85 md:text-lg [@media(max-height:700px)]:hidden">
          {line}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">{children}</div>
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  {
    kind: "designed",
    canvas: "none",
    reveal: "fade",
    textFx: "chars",
    content: (
      <Statement
        main
        eyebrow="Oviedo Properties · Surrey, BC"
        lead="Premium real estate development in Surrey"
        word={
          <>
            Built to last<span className="text-secondary">.</span>
          </>
        }
        line="Residential, commercial and rental properties, developed, built and managed by one in-house team."
      >
        <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
          <Link to="/contact">Book a Consultation</Link>
        </Button>
        <Button asChild size="lg" variant="inverse" className="rounded-full px-8">
          <Link to="/residential">View Listings</Link>
        </Button>
      </Statement>
    ),
  },
  {
    kind: "photo",
    src: P("altus-2.jpg"),
    alt: "Altus residences in White Rock at dusk",
    reveal: "slices",
    textFx: "lines",
    content: (
      <Statement
        eyebrow="Residential · Now Selling"
        word={
          <>
            Live<span className="text-secondary">.</span>
          </>
        }
        line="Altus: 126 concrete residences with private outdoor space and ocean or mountain views."
      >
        <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
          <Link to="/projects/$projectSlug" params={{ projectSlug: "altus" }}>
            See Altus <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="inverse" className="rounded-full px-8">
          <Link to="/residential">All Residential</Link>
        </Button>
      </Statement>
    ),
  },
  {
    kind: "photo",
    src: P("newton-landmark-2.jpg"),
    alt: "Newton Landmark glass office and retail building",
    reveal: "shutters",
    textFx: "chars",
    content: (
      <Statement
        eyebrow="Commercial · Now Leasing"
        word={
          <>
            Lease<span className="text-secondary">.</span>
          </>
        }
        line="Retail and office space across Surrey, managed in-house by the team that built it."
      >
        <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
          <Link to="/commercial">
            Available Space <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="inverse" className="rounded-full px-8">
          <Link to="/contact">Talk to Leasing</Link>
        </Button>
      </Statement>
    ),
  },
  {
    kind: "photo",
    src: P("oviedo-towers-surrey-3.jpg"),
    alt: "Oviedo Towers Surrey mixed-use development rendering",
    reveal: "zoom",
    textFx: "blur",
    content: (
      <Statement
        eyebrow="Oviedo Towers Surrey · Coming Soon"
        word={
          <>
            Next<span className="text-secondary">.</span>
          </>
        }
        line="Four towers, 2,000 homes, a hotel, offices and retail. Register early for first access."
      >
        <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
          <Link to="/contact">
            Register Interest <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="inverse" className="rounded-full px-8">
          <Link to="/projects/$projectSlug" params={{ projectSlug: "oviedo-towers-surrey" }}>
            Project Details
          </Link>
        </Button>
      </Statement>
    ),
  },
];

export function HeroKinetic() {
  return (
    <HeroStage
      slides={SLIDES}
      className={`rounded-[2rem] border border-white/10 shadow-[var(--shadow-elegant)] ${HERO_H}`}
      overlay="linear-gradient(180deg, oklch(0.16 0.02 255 / 0.35) 0%, oklch(0.16 0.02 255 / 0.45) 40%, oklch(0.14 0.02 255 / 0.88) 100%)"
      designedBg="radial-gradient(80% 70% at 88% 12%, oklch(0.42 0.09 255 / 0.85) 0%, transparent 60%), repeating-linear-gradient(0deg, oklch(1 0 0 / 0.04) 0 1px, transparent 1px 96px), linear-gradient(140deg, oklch(0.16 0.02 255) 0%, oklch(0.24 0.05 255) 100%)"
      accent="oklch(0.82 0.019 84)"
    />
  );
}
