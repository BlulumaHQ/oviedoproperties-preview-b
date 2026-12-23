import { Link } from "@tanstack/react-router";
import { MARK, MARK_VIEWBOX } from "@/lib/logo-paths";
import { FACTS } from "@/lib/facts";

// 404: a small building with one floor missing: the floor you asked for isn't here.
export function NotFound() {
  const floors = Array.from({ length: 9 }, (_, i) => i);
  return (
    <section className="floors-night relative overflow-hidden bg-night text-chalk">
      <div className="wrap grid items-center gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
        <div>
          <p className="label text-mint">Error 404</p>
          <h1 className="mt-3 max-w-[12ch] text-[56px] md:text-[96px]">This floor <span className="text-mint">isn't built.</span></h1>
          <p className="mt-5 max-w-[46ch] text-[18px] text-haze">The page you were looking for isn't here. Take the stairs back to the homepage, or call us at <a href={FACTS.phoneHref} className="ulink text-chalk">{FACTS.phone}</a>.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-mint">Back to the homepage</Link>
            <a href={`mailto:${FACTS.email}`} className="btn btn-ghost">Email our team</a>
          </div>
        </div>
        <div className="mx-auto flex w-[220px] flex-col-reverse items-center gap-[7px] md:w-[260px]" aria-hidden="true">
          {floors.map((i) => i === 4 ? (
            <div key={i} className="relative h-[18px] w-full rounded-[2px] border-2 border-dashed border-mint"><span className="label absolute -right-14 top-1/2 -translate-y-1/2 text-mint">404</span></div>
          ) : (
            <div key={i} className="h-[18px] w-full rounded-[2px] bg-concrete2" style={{ opacity: 0.55 + i * 0.05 }} />
          ))}
          <svg viewBox={MARK_VIEWBOX} className="mb-2 h-auto w-[90px] text-mint" fill="currentColor">{MARK.map((d, k) => <path key={k} d={d} />)}</svg>
        </div>
      </div>
    </section>
  );
}
