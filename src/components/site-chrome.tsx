import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, MENU } from "@/lib/facts";
import { MARK, MARK_VIEWBOX, WORDMARK, WORDMARK_VIEWBOX } from "@/lib/logo-paths";
import { FakeLink } from "@/components/fake-link";
import { Logo } from "@/components/logo";

// Header on the night colour (reversed logo, 品味總管 §1: mark 52px desktop / 40px phone, shrink-0).
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-haze/15 bg-night/95 text-chalk backdrop-blur">
      <div className="wrap flex h-[76px] items-center justify-between gap-4 md:h-[92px]">
        <Link to="/" className="shrink-0 no-underline" aria-label="Oviedo Properties home">
          <Logo light />
        </Link>
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
          {MENU.slice(0, 5).map((m) => (
            <FakeLink key={m.href} href={m.href} className="text-[16px] font-medium no-underline transition-colors hover:text-mint">{m.label}</FakeLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={FACTS.phoneHref} className="tnum hidden text-[16px] font-semibold no-underline hover:text-mint lg:block">{FACTS.phone}</a>
          <a href="#contact" className="btn btn-mint !min-h-[44px] !px-5 !text-[15px] max-md:hidden">Get in touch</a>
          <button
            className="grid h-11 w-11 place-items-center xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[2px] w-6 bg-chalk transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-[2px] w-4 bg-chalk transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[14px] h-[2px] w-6 bg-chalk transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap pb-6 xl:hidden" aria-label="Mobile">
          {MENU.map((m) => (
            <FakeLink key={m.href} href={m.href} className="block border-b border-haze/15 py-3 font-display text-[30px] font-bold uppercase leading-tight no-underline">{m.label}</FakeLink>
          ))}
          <a href={FACTS.phoneHref} className="btn btn-mint mt-6">{FACTS.phone}</a>
        </nav>
      )}
    </header>
  );
}

/** Footer moment: the wordmark huge, cut into five floors; each floor slides a different distance with the cursor. */
function SlicedWordmark() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
    const host = el.closest("footer")!;
    const slices = [...el.querySelectorAll<HTMLElement>(".slice")];
    const move = (e: PointerEvent) => {
      const nx = e.clientX / innerWidth - 0.5;
      slices.forEach((s, i) => { s.style.transform = `translateX(${nx * (i - 2) * 46}px)`; });
    };
    const leave = () => slices.forEach((s) => { s.style.transform = ""; });
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => { host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);
  const N = 5;
  return (
    <div ref={box} className="relative aspect-[238/39] w-full select-none" aria-hidden="true">
      {Array.from({ length: N }, (_, i) => (
        <div key={i} className="slice absolute inset-0" style={{ clipPath: `inset(${(i / N) * 100}% 0 ${100 - ((i + 1) / N) * 100 + 0.4}% 0)` }}>
          <svg viewBox={WORDMARK_VIEWBOX} className="h-full w-full" fill={i % 2 ? "#1C3058" : "#22396A"}>
            <path d={WORDMARK} fillRule="evenodd" />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="floors-night relative overflow-hidden bg-night text-chalk">
      <div className="wrap relative pt-16 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="max-w-[13ch] font-display text-[48px] font-bold uppercase leading-[0.95] md:text-[76px]">Let's add <span className="text-mint">the next floor.</span></p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-mint">Get in touch</a>
              <a href={FACTS.phoneHref} className="btn btn-ghost">{FACTS.phone}</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 text-[16px] leading-[1.75]">
            <div>
              <p className="label mb-3 text-mint">Pages</p>
              {MENU.map((m) => <FakeLink key={m.href} href={m.href} className="block no-underline hover:text-mint">{m.label}</FakeLink>)}
            </div>
            <div>
              <p className="label mb-3 text-mint">Office</p>
              <a href={FACTS.mapUrl} target="_blank" rel="noopener" className="block no-underline hover:text-mint">{FACTS.street}<br />{FACTS.city}<br />{FACTS.postal}</a>
              <a href={`mailto:${FACTS.email}`} className="mt-3 block break-all no-underline hover:text-mint">{FACTS.email}</a>
            </div>
          </div>
        </div>
        <div className="mt-14 flex items-end gap-4 md:mt-20 md:gap-8">
          <svg viewBox={MARK_VIEWBOX} className="h-auto w-[16%] shrink-0 translate-y-[12%] text-mint" fill="currentColor" aria-hidden="true">{MARK.map((d, i) => <path key={i} d={d} />)}</svg>
          <div className="flex-1 translate-y-[18%]"><SlicedWordmark /></div>
        </div>
      </div>
      <div className="relative border-t border-haze/15 bg-night">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[14px] text-haze md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {FACTS.name}. All rights reserved.</span>
          <span>Design concept for portfolio purposes only. Not the official website of Oviedo Properties.</span>
          <span>Concept design by <a href={PREVIEW_OWNER.url} className="no-underline hover:text-mint">{PREVIEW_OWNER.name}</a></span>
          {PREVIEW_MODE && <span className="w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</span>}
        </div>
      </div>
    </footer>
  );
}

export function Loader() {
  const slabs = [0, 1, 2, 3, 4, 5];
  return (
    <div className="ld-sheet" aria-hidden="true">
      <svg viewBox={MARK_VIEWBOX} className="ld-mark" fill="currentColor">{MARK.map((d, i) => <path key={i} d={d} />)}</svg>
      <div className="flex flex-col-reverse items-center">
        {slabs.map((i) => <span key={i} className={`ld-slab ${i < 2 ? "wide" : ""}`} style={{ animationDelay: `${0.1 + i * 0.15}s` }} />)}
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
