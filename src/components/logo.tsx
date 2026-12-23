import { MARK, MARK_ARCH, MARK_VIEWBOX, MARK_WAVE_1, MARK_WAVE_2, WORDMARK, WORDMARK_LETTERS, WORDMARK_VIEWBOX } from "@/lib/logo-paths";

/** The client's mark (arch + two waves), single colour. */
export function Mark({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} style={style} fill="currentColor" aria-hidden="true">
      {MARK.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} fill="currentColor" aria-hidden="true">
      <path d={WORDMARK} fillRule="evenodd" />
    </svg>
  );
}

/**
 * Header lockup, stacked the way a building goes up: the six letters land one after another like floors,
 * then the mark rises on the left. Mark 52px desktop / 40px phone (品味總管 §1), shrink-0.
 */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo lb-in flex shrink-0 items-center gap-3 ${light ? "text-chalk" : "text-[#00306B]"}`}>
      <svg viewBox={MARK_VIEWBOX} className="lb-mark h-[40px] w-auto shrink-0 md:h-[52px]" fill="currentColor" aria-hidden="true">
        <path d={MARK_ARCH} />
        <path className="lb-wave" d={MARK_WAVE_1} />
        <path className="lb-wave" d={MARK_WAVE_2} />
      </svg>
      <svg viewBox={WORDMARK_VIEWBOX} className="h-[19px] w-auto shrink-0 overflow-visible md:h-[24px]" fill="currentColor" aria-hidden="true">
        {WORDMARK_LETTERS.map((d, i) => <path key={i} className="lb-l" d={d} fillRule="evenodd" style={{ ["--d" as string]: `${0.05 + i * 0.07}s` }} />)}
      </svg>
      <span className="sr-only">Oviedo Properties</span>
    </span>
  );
}
