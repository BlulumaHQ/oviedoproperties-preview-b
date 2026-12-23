import { useEffect, useRef, useState, type FormEvent } from "react";
import { Hero } from "@/components/hero";
import { Layout } from "@/components/site-chrome";
import { FakeLink } from "@/components/fake-link";
import { Mark } from "@/components/logo";
import { CountUp, Magnetic, Tilt } from "@/components/parts/motion";
import { DIVISIONS, FACTS, PROJECTS, img } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "-10% 0px" });
    el.querySelectorAll(".rv").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
  return ref;
}

const soon = PROJECTS.filter((p) => p.status === "Coming soon" || p.status === "Now selling").sort((a) => (a.status === "Now selling" ? -1 : 0));
const leasing = PROJECTS.filter((p) => p.status === "Now leasing");
const done = PROJECTS.filter((p) => p.status === "Completed");

/* 1 — the company in one paragraph and four honest counts from the project list */
function About() {
  const ref = useInView<HTMLElement>();
  const stats = [
    { n: PROJECTS.length, l: "projects on our books" },
    { n: leasing.length, l: "commercial properties leasing now" },
    { n: done.length, l: "residential projects completed" },
    { n: PROJECTS.filter((p) => p.status === "Coming soon").length, l: "projects coming soon" },
  ];
  return (
    <section ref={ref} id="about" className="roof floors relative overflow-hidden bg-concrete pb-20 md:pb-28" style={{ ["--pt" as string]: "88px" }}>
      <Mark className="pointer-events-none absolute -right-[12%] top-[8%] h-auto w-[62%] max-w-[760px] text-[#00306B] opacity-[0.06] max-md:w-[110%]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="rv">
          <p className="label text-mint-d">One company, every floor</p>
          <h2 className="mt-3 max-w-[12ch] text-[46px] text-ink md:text-[68px]">We invest, build <span className="text-mint-d">and manage.</span></h2>
          <p className="mt-6 max-w-[54ch] text-[18px] leading-[1.7] text-quiet">{FACTS.about}</p>
          <ul className="mt-8 grid gap-4">
            {DIVISIONS.map((d) => (
              <li key={d.key} className="flex gap-4">
                <Mark className="mt-1 h-[22px] w-[27px] shrink-0 text-[#00306B]" />
                <p className="text-[17px] text-quiet"><span className="font-semibold text-ink">{d.title}.</span> {d.body} <FakeLink href={d.href} className="ulink whitespace-nowrap text-ink">More</FakeLink></p>
              </li>
            ))}
          </ul>
        </div>
        <dl className="grid grid-cols-2 content-start gap-px self-start bg-ink/15">
          {stats.map((s, i) => (
            <div key={s.l} className="rv bg-concrete p-6 md:p-8" style={{ transitionDelay: `${i * 90}ms` }}>
              <dd className="tnum font-display text-[64px] font-bold leading-none text-ink md:text-[88px]"><CountUp n={s.n} /></dd>
              <dt className="mt-2 text-[16px] text-quiet">{s.l}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* 2 — what's coming: a reel of the projects on the way, cards tilt toward the cursor */
function Coming() {
  const ref = useInView<HTMLElement>();
  const reel = useRef<HTMLUListElement>(null);
  const nudge = (d: number) => reel.current?.scrollBy({ left: d * Math.min(420, reel.current.clientWidth * 0.8), behavior: "smooth" });
  return (
    <section ref={ref} id="coming" className="roof floors relative bg-chalk pb-20 md:pb-28" style={{ ["--pt" as string]: "88px" }}>
      <div className="wrap">
        <div className="rv flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-mint-d">The next floors</p>
            <h2 className="mt-3 max-w-[14ch] text-[46px] text-ink md:text-[68px]">Selling now <span className="text-mint-d">and coming soon.</span></h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => nudge(-1)} aria-label="Scroll projects left" className="grid h-12 w-12 place-items-center rounded-full border border-ink/40 text-ink hover:bg-ink hover:text-chalk"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M11 3 5 9l6 6" /></svg></button>
            <button onClick={() => nudge(1)} aria-label="Scroll projects right" className="grid h-12 w-12 place-items-center rounded-full border border-ink/40 text-ink hover:bg-ink hover:text-chalk"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m7 3 6 6-6 6" /></svg></button>
          </div>
        </div>
      </div>
      <ul ref={reel} className="reel mt-10 flex gap-5 overflow-x-auto px-5 pb-4 md:px-10 lg:px-[max(40px,calc((100vw-1320px)/2+40px))]" tabIndex={0} aria-label="Projects selling now and coming soon">
        {soon.map((p) => (
          <li key={p.slug} className="w-[82vw] shrink-0 sm:w-[380px]">
            <Tilt max={5}>
              <FakeLink href={`/projects/${p.slug}`} className="block overflow-hidden rounded-[20px] bg-white no-underline shadow-[0_18px_40px_-20px_rgba(16,26,46,.35)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={img(p.slug)} alt={`${p.name}${p.rendering ? " (rendering)" : ""}`} loading="lazy" className="h-full w-full object-cover" draggable={false} />
                  <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[13px] font-bold ${p.status === "Now selling" ? "bg-mint text-night" : "bg-night/80 text-chalk"}`}>{p.status}</span>
                  {p.rendering && <span className="absolute bottom-3 right-3 rounded-full bg-night/70 px-2.5 py-0.5 text-[13px] text-chalk">Rendering</span>}
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="text-[32px] text-ink">{p.name}</h3>
                  <p className="mt-1 text-[16px] font-semibold text-ink">{[p.type, p.size].filter(Boolean).join(" · ")}</p>
                  <p className="mt-2 text-[16px] leading-[1.55] text-quiet">{p.teaser}</p>
                </div>
              </FakeLink>
            </Tilt>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 3 — now leasing: the list on the left, the building on the right swaps as you point or scroll */
function Leasing() {
  const ref = useInView<HTMLElement>();
  const [cur, setCur] = useState(0);
  return (
    <section ref={ref} id="leasing" className="floors-night relative bg-night py-20 text-chalk md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <div className="rv">
            <p className="label text-mint">Commercial · Now leasing</p>
            <h2 className="mt-3 max-w-[13ch] text-[46px] md:text-[68px]">Open your doors <span className="text-mint">with us.</span></h2>
          </div>
          <ul className="mt-10 border-t border-haze/25">
            {leasing.map((p, i) => (
              <li key={p.slug} className="border-b border-haze/25">
                <button
                  onPointerEnter={() => setCur(i)}
                  onFocus={() => setCur(i)}
                  onClick={() => setCur(i)}
                  aria-pressed={cur === i}
                  className={`flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors ${cur === i ? "text-mint" : "text-chalk hover:text-mint"}`}
                >
                  <span className="font-display text-[30px] uppercase leading-none md:text-[36px]">{p.name}</span>
                  <span className="tnum shrink-0 text-[16px] font-semibold">{p.size}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href="#contact" className="btn btn-mint">Ask about a space</a></Magnetic>
            <a href={FACTS.phoneHref} className="btn btn-ghost">Call {FACTS.phone}</a>
          </div>
        </div>
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-night2">
            {leasing.map((p, i) => (
              <img key={p.slug} src={img(p.slug)} alt={i === cur ? `${p.name}, a commercial property leased by Oviedo` : ""} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ${i === cur ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} draggable={false} />
            ))}
          </div>
          <div className="mt-5 grid gap-1" aria-live="polite">
            <p className="label text-haze">{leasing[cur]!.place}</p>
            <p className="max-w-[52ch] text-[17px] leading-[1.6] text-chalk/90">{leasing[cur]!.teaser}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 4 — completed homes: a mosaic of the residential projects already standing */
function Homes() {
  const ref = useInView<HTMLElement>();
  return (
    <section ref={ref} id="homes" className="roof relative bg-concrete2 pb-20 md:pb-28" style={{ ["--pt" as string]: "88px" }}>
      <div className="wrap">
        <div className="rv flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-mint-d">Completed residential</p>
            <h2 className="mt-3 max-w-[14ch] text-[46px] text-ink md:text-[68px]">Already <span className="text-mint-d">standing.</span></h2>
          </div>
          <p className="max-w-[42ch] text-[17px] text-quiet">We build more than homes, we create spaces for lasting memories, designed to stand the test of time.</p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {done.map((p, i) => (
            <li key={p.slug} className="rv group relative overflow-hidden rounded-[18px]" style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
              <FakeLink href={`/projects/${p.slug}`} className="block h-full no-underline">
                <img src={img(p.slug)} alt={`${p.name}, completed by Oviedo`} loading="lazy" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" draggable={false} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-3 pt-10 text-chalk md:p-4 md:pt-12">
                  <span className="block font-display text-[22px] uppercase leading-none md:text-[28px]">{p.name}</span>
                  <span className="mt-1 block text-[14px] text-chalk/90">{p.size}{p.kinds.includes("rental") ? " · Rental" : ""}</span>
                </span>
              </FakeLink>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/15 pt-8">
          <Mark className="h-8 w-auto text-[#00306B]" />
          <p className="max-w-[60ch] flex-1 text-[17px] text-quiet"><span className="font-semibold text-ink">Rental properties.</span> We offer rental homes in desirable neighborhoods, managed by our dedicated in-house team.</p>
          <FakeLink href="/rental" className="btn btn-night">Rental homes</FakeLink>
        </div>
      </div>
    </section>
  );
}

/* 5 — contact */
function Contact() {
  const ref = useInView<HTMLElement>();
  const { state, send } = useContact();
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); send(Object.fromEntries(new FormData(e.currentTarget).entries())); };
  const field = "mt-2 block w-full rounded-[12px] border border-ink/30 bg-white px-4 py-3 text-[17px] text-ink outline-none transition-colors focus:border-mint-d focus:ring-2 focus:ring-mint/50";
  return (
    <section ref={ref} id="contact" className="relative bg-night2 py-20 text-chalk md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="rv">
          <p className="label text-mint">Contact</p>
          <h2 className="mt-3 max-w-[12ch] text-[46px] md:text-[68px]">Tell us what <span className="text-mint">you're building.</span></h2>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.7] text-haze">Buying, leasing, renting or building with us: send a note or call, and a real person from our Surrey office will answer.</p>
          <a href={FACTS.phoneHref} className="tnum mt-8 block font-display text-[48px] font-bold leading-none text-chalk no-underline hover:text-mint md:text-[64px]">{FACTS.phone}</a>
          <a href={`mailto:${FACTS.email}`} className="ulink mt-4 inline-block break-all text-[18px] text-chalk">{FACTS.email}</a>
          <p className="mt-6 text-[17px] text-haze"><a href={FACTS.mapUrl} target="_blank" rel="noopener" className="no-underline hover:text-mint">{FACTS.street}, {FACTS.city} {FACTS.postal}</a></p>
        </div>
        <form onSubmit={submit} className="rv rounded-[24px] bg-chalk p-6 text-ink md:p-9">
          {state === "done" ? (
            <div role="status" className="py-10">
              <Mark className="h-12 w-auto text-[#00306B]" />
              <p className="mt-5 font-display text-[40px] font-bold uppercase leading-none">Thank you.</p>
              <p className="mt-3 text-[17px] text-quiet">Our team will reply soon. For anything urgent, call {FACTS.phone}.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-[15px] font-semibold">Name<input name="name" required autoComplete="name" className={field} /></label>
              <label className="text-[15px] font-semibold">Phone <span className="font-normal text-quiet">(optional)</span><input name="phone" type="tel" autoComplete="tel" className={field} /></label>
              <label className="text-[15px] font-semibold sm:col-span-2">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
              <label className="text-[15px] font-semibold sm:col-span-2">Message<textarea name="message" required rows={5} className={field} placeholder="What are you looking for?" /></label>
              <label className="absolute -left-[9999px]" aria-hidden="true">Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <Magnetic><button type="submit" disabled={state === "sending"} className="btn btn-night disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button></Magnetic>
                {state === "error" && <p role="alert" className="text-[16px] font-semibold text-[#B42318]">That didn't go through. Please call {FACTS.phone}.</p>}
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <Layout>
      <Hero />
      <Coming />
      <About />
      <Leasing />
      <Homes />
      <Contact />
    </Layout>
  );
}
