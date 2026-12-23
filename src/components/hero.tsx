import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Stack, FLOORS } from "@/components/stack";
import { FakeLink } from "@/components/fake-link";
import { Magnetic } from "@/components/parts/motion";
import { PROJECTS, type Project } from "@/lib/facts";

// Hero 工廠 v2 — L10 (vertical title rail on the left edge) · B custom "the stack" (every project is one floor
// of one building; commercial podium, residential tower, future floors only outlined, the mark as the roof)
// · R11.02.05 (wipe up like a hoist → slices → zoom through) · T01.09.02 (letters rise, 3D flip, words fade up)
// · C06 (ring timer with arrows).
// Heights (品味總管 §1): phone max(440, min(560, 100svh−184)); tablet min(70svh, 640);
// laptop/desktop max(480, min(80svh, 750, 100svh−196)).
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-184px)))] md:h-[min(70svh,640px)] lg:h-[max(480px,min(80svh,750px,calc(100svh-196px)))]";

type Reveal = "none" | "rise" | "slices" | "zoom";
type Fx = "chars" | "flip" | "words";
type Slide = { key: string; rail: string; img?: string; alt?: string; rendering?: boolean; reveal: Reveal; fx: Fx; eyebrow: string; title: string; accent: string; body: string; ctas: ReactNode };

const count = (f: (p: Project) => boolean) => PROJECTS.filter(f).length;

const SLIDES: Slide[] = [
  {
    key: "stack", rail: "Oviedo Properties · Surrey, BC", reveal: "none", fx: "chars",
    eyebrow: `${PROJECTS.length} projects · one company`,
    title: "Built floor", accent: "by floor.",
    body: "Oviedo Properties is an integrated development and construction company in Surrey, BC, investing in, developing and managing commercial, residential and rental properties.",
    ctas: (
      <>
        <Magnetic><a href="#coming" className="btn btn-mint">See what's coming</a></Magnetic>
        <Magnetic><a href="#contact" className="btn btn-ghost">Contact our team</a></Magnetic>
      </>
    ),
  },
  {
    key: "towers", rail: "Coming soon · Residential", img: "/images/oviedo-towers-surrey-rendering.webp", alt: "Rendering of Oviedo Towers Surrey, four towers rising above a podium", rendering: true, reveal: "rise", fx: "flip",
    eyebrow: "Oviedo Towers Surrey · Coming soon",
    title: "Four towers.", accent: "2,000 homes.",
    body: "A new mixed-use development with homes, a hotel, offices and retail space in a vibrant urban hub.",
    ctas: (
      <>
        <a href="#contact" className="btn btn-mint">Register your interest</a>
        <FakeLink href="/residential" className="btn btn-ghost">All residential</FakeLink>
      </>
    ),
  },
  {
    key: "kgp", rail: "Now leasing · Commercial", img: "/images/oviedo-king-george-plaza.webp", alt: "King George Plaza, a commercial plaza with shops on King George Boulevard", reveal: "slices", fx: "words",
    eyebrow: "King George Plaza · 23,500 sq ft",
    title: "Room to open", accent: "on King George.",
    body: "On busy King George Blvd, near Newton and City Centre, with future SkyTrain access. Now leasing.",
    ctas: (
      <>
        <a href="#leasing" className="btn btn-mint">See leasing</a>
        <FakeLink href="/commercial" className="btn btn-ghost">All commercial</FakeLink>
      </>
    ),
  },
  {
    key: "eaton", rail: "Completed · Townhomes", img: "/images/oviedo-eaton-square-townhomes.webp", alt: "Eaton Square, a row of three-storey wood townhomes completed by Oviedo", reveal: "zoom", fx: "chars",
    eyebrow: `Eaton Square · ${count((p) => p.status === "Completed")} completed residential projects`,
    title: "Homes people", accent: "live in today.",
    body: "Eaton Square's 46 strata townhomes sold out and are complete, close to highways, parks, Scott Road SkyTrain and schools.",
    ctas: (
      <>
        <a href="#homes" className="btn btn-mint">Completed homes</a>
        <FakeLink href="/rental" className="btn btn-ghost">Rentals</FakeLink>
      </>
    ),
  },
];

const ease = (t: number) => 1 - (1 - t) ** 3;

function runReveal(el: HTMLElement, kind: Reveal, done: () => void) {
  if (kind === "none") { el.style.clipPath = ""; el.style.transform = ""; done(); return; }
  const dur = kind === "zoom" ? 1100 : 1000;
  const start = performance.now();
  const W = el.clientWidth, Hh = el.clientHeight;
  const tick = (now: number) => {
    const t = ease(Math.min(1, (now - start) / dur));
    if (kind === "rise") el.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`;
    else if (kind === "zoom") { el.style.clipPath = `inset(${(1 - t) * 30}% ${(1 - t) * 30}%)`; el.style.transform = `scale(${1.35 - 0.35 * t})`; }
    else {
      const N = 8, d: string[] = [];
      for (let i = 0; i < N; i++) {
        const y0 = (i / N) * Hh, y1 = ((i + 1) / N) * Hh + 0.5;
        const local = Math.max(0, Math.min(1, t * 1.5 - i * 0.06));
        const w = local * W;
        d.push(i % 2 ? `M${W - w} ${y0} H${W} V${y1} H${W - w} Z` : `M0 ${y0} H${w} V${y1} H0 Z`);
      }
      el.style.clipPath = `path("${d.join(" ")}")`;
    }
    if (t < 1) requestAnimationFrame(tick);
    else { el.style.clipPath = ""; el.style.transform = ""; done(); }
  };
  requestAnimationFrame(tick);
}

function runText(root: HTMLElement, fx: Fx, wait = 0) {
  const chars = root.querySelectorAll<HTMLElement>("[data-c]");
  const words = root.querySelectorAll<HTMLElement>("[data-w]");
  const title = root.querySelector<HTMLElement>("[data-title]");
  const rest = root.querySelectorAll<HTMLElement>("[data-in]");
  const o = (d: number, dur = 800): KeyframeAnimationOptions => ({ duration: dur, delay: wait + d, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
  if (fx === "chars") chars.forEach((c, i) => c.animate([{ opacity: 0, transform: "translateY(60%)" }, { opacity: 1, transform: "none" }], o(40 + i * 28, 650)));
  else if (fx === "words") words.forEach((w, i) => w.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], o(60 + i * 90, 700)));
  else if (title) title.animate([{ opacity: 0, transform: "perspective(700px) rotateX(-80deg)", transformOrigin: "50% 100%" }, { opacity: 1, transform: "none", transformOrigin: "50% 100%" }], o(60, 950));
  rest.forEach((r, i) => r.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: wait + 280 + i * 90, easing: "ease-out", fill: "both" }));
}

function Split({ text, fx }: { text: string; fx: Fx }) {
  if (fx === "flip") return <>{text}</>;
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span data-w className="inline-block whitespace-nowrap">
            {fx === "chars" ? Array.from(w).map((c, j) => <span key={j} data-c className="tx-c">{c}</span>) : w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [reduce, setReduce] = useState(false);
  const [hold, setHold] = useState(false);
  const [prog, setProg] = useState(0);
  const [floor, setFloor] = useState<Project | null>(null);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const media = useRef<(HTMLDivElement | null)[]>([]);
  const busy = useRef(false);
  const progRef = useRef(0);

  useEffect(() => { setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const go = useCallback((n: number) => {
    if (busy.current) return;
    const next = (n + SLIDES.length) % SLIDES.length;
    setCur((c) => { if (c === next) return c; setPrev(c); return next; });
  }, []);

  useEffect(() => {
    const el = refs.current[cur];
    const m = media.current[cur];
    if (!el) return;
    if (reduce) { setPrev(null); return; }
    busy.current = true;
    const s = SLIDES[cur]!;
    if (m && prev !== null) runReveal(m, s.reveal, () => { busy.current = false; setPrev(null); });
    else { busy.current = false; setPrev(null); }
    const wait = prev === null && document.documentElement.classList.contains("ld") ? 1900 : 0;
    runText(el, s.fx, wait);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, reduce]);

  useEffect(() => {
    if (reduce) return;
    const D = cur === 0 ? 11000 : 7000;
    let last = performance.now();
    let raf = 0;
    progRef.current = 0;
    const tick = (now: number) => {
      const dt = now - last; last = now;
      if (!document.hidden && !hold) progRef.current = Math.min(1, progRef.current + dt / D);
      setProg(progRef.current);
      if (progRef.current >= 1) { go(cur + 1); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cur, reduce, hold, go]);

  const fi = floor ? FLOORS.indexOf(floor) : -1;
  const R = 19, C = 2 * Math.PI * R;

  return (
    <section className="relative bg-night pb-[28px] md:pb-[48px]" aria-roledescription="carousel" aria-label="Oviedo Properties highlights">
      <div className={`floors-night relative overflow-hidden ${HERO_H}`}>
        {SLIDES.map((s, i) => (
          <div
            key={s.key}
            ref={(el) => { refs.current[i] = el; }}
            className={`hs ${i === cur ? "on" : i === prev ? "out" : ""}`}
            aria-hidden={i !== cur}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${SLIDES.length}`}
          >
            <div ref={(el) => { media.current[i] = el; }} className="absolute inset-0">
              {s.img && (
                <>
                  <img src={s.img} alt={s.alt} className={`absolute inset-0 h-full w-full object-cover ${i === cur && !reduce ? "hs-push" : ""}`} draggable={false} />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,24,48,.92)_0%,rgba(12,24,48,.7)_42%,rgba(12,24,48,.08)_78%)] max-md:bg-[linear-gradient(0deg,rgba(12,24,48,.95)_0%,rgba(12,24,48,.8)_55%,rgba(12,24,48,.3)_100%)]" />
                  {s.rendering && <span className="absolute right-3 top-3 rounded-full bg-night/75 px-3 py-1 text-[13px] font-semibold text-chalk md:right-6 md:top-6">Rendering</span>}
                </>
              )}
            </div>

            {/* L10: the vertical title rail */}
            <div aria-hidden="true" className="absolute inset-y-0 left-0 z-[3] hidden w-[64px] items-center justify-center border-r border-haze/15 lg:flex">
              <span className="label whitespace-nowrap text-haze [writing-mode:vertical-rl] rotate-180">{s.rail}</span>
            </div>

            {i === 0 ? (
              <div className="hs-text wrap relative grid h-full grid-rows-[1fr_auto] lg:grid-cols-[1fr_1fr] lg:grid-rows-1 lg:pl-[104px]" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
                <div className="relative order-2 flex flex-col justify-end pb-[78px] text-chalk lg:order-1 lg:justify-center lg:pb-4">
                  <p data-in className="label text-mint">{s.eyebrow}</p>
                  <h1 data-title className="mt-3 text-[clamp(46px,13vw,60px)] md:text-[76px] lg:text-[min(104px,12svh)]">
                    <Split text={s.title} fx={s.fx} /> <span className="text-mint"><Split text={s.accent} fx={s.fx} /></span>
                  </h1>
                  <p data-in className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-haze max-md:hidden md:text-[18px] [@media(max-height:700px)]:hidden">{s.body}</p>
                  <p data-in className="mt-3 text-[16px] leading-[1.5] text-haze md:hidden">Development and construction in Surrey, BC: homes, commercial space and rentals.</p>
                  <div data-in className="mt-5 flex flex-wrap gap-3 md:mt-7">{s.ctas}</div>
                </div>
                <div className="relative order-1 min-h-0 lg:order-2">
                  <div className="absolute bottom-[-4px] right-0 top-3 w-full max-md:w-[82%] lg:bottom-16 lg:top-6 lg:w-[80%]"><Stack paused={i !== cur} onPick={setFloor} className="h-full w-full" /></div>
                  {/* the floor being read */}
                  <p aria-live="polite" className="absolute left-0 top-6 max-w-[40%] text-[14px] leading-snug text-haze max-md:hidden lg:top-10 lg:left-0 lg:max-w-[30%]">
                    {floor ? (
                      <>
                        <span className="tnum label text-mint">Floor {String(fi + 1).padStart(2, "0")} / {FLOORS.length} · one project per floor</span><br />
                        <span className="font-display text-[26px] uppercase leading-none text-chalk">{floor.name}</span><br />
                        {floor.status}{floor.size ? ` · ${floor.size}` : ""}{floor.place ? ` · ${floor.place}` : ""}
                      </>
                    ) : <>Each floor is one of our projects.<br />Point at one; outlined floors are coming soon.</>}
                  </p>
                </div>
              </div>
            ) : (
              <div className="hs-text wrap relative flex h-full flex-col justify-end pb-[90px] pt-14 md:justify-center md:pb-14 lg:pl-[104px]" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
                <div className="max-w-[620px] text-chalk">
                  <p data-in className="label text-mint">{s.eyebrow}</p>
                  <h2 data-title className="mt-3 text-[clamp(42px,11vw,52px)] md:text-[68px] lg:text-[86px]">
                    <Split text={s.title} fx={s.fx} /> <span className="text-mint"><Split text={s.accent} fx={s.fx} /></span>
                  </h2>
                  <p data-in className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-chalk/90 md:text-[18px]">{s.body}</p>
                  <div data-in className="mt-6 flex flex-wrap gap-3">{s.ctas}</div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* C06: ring timer between arrows */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 text-chalk md:bottom-6 md:right-8">
          <button className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-chalk/10" aria-label="Previous slide" onClick={() => go(cur - 1)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M11 3 5 9l6 6" /></svg>
          </button>
          <div className="relative grid h-12 w-12 place-items-center" aria-live="polite">
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle cx="24" cy="24" r={R} fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth="2" />
              <circle cx="24" cy="24" r={R} fill="none" stroke="#7ED6B8" strokeWidth="2" strokeDasharray={C} strokeDashoffset={C * (1 - (reduce ? 1 : prog))} />
            </svg>
            <span className="tnum text-[14px] font-bold"><span className="sr-only">Slide </span>{cur + 1}<span className="opacity-60">/{SLIDES.length}</span></span>
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-chalk/10" aria-label="Next slide" onClick={() => go(cur + 1)}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m7 3 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
