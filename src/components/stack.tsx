import { useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS, type Project } from "@/lib/facts";
import { MARK, MARK_VIEWBOX } from "@/lib/logo-paths";

/**
 * Hero 工廠 v2 custom background — "the stack".
 * Every project on the client's site is one floor of a single building: the seven commercial properties are the
 * wide podium, the completed homes the lower tower, BridgeCity (selling now) above them, and the seven projects
 * still to come are only outlined, not built yet. The client's mark is the roof. Point at a floor (or tap it) and
 * it slides out with its name; left alone, the building is read floor by floor from the ground up.
 */
const ORDER: Project[] = (() => {
  const com = PROJECTS.filter((p) => p.kinds.includes("commercial")).sort((a, b) => (b.sqft ?? 0) - (a.sqft ?? 0));
  const done = PROJECTS.filter((p) => !p.kinds.includes("commercial") && p.status === "Completed");
  const selling = PROJECTS.filter((p) => p.status === "Now selling");
  const soon = PROJECTS.filter((p) => p.status === "Coming soon");
  return [...com, ...done, ...selling, ...soon];
})();
export const FLOORS = ORDER;

const VB_W = 620, H = 17, GAP = 7, STEP = H + GAP;
const BASE = 742; // ground line y
const PODIUM = { x: 110, w: 330, d: 150 };
const TOWER = { x: 160, w: 230, d: 112 };

export function Stack({ paused = false, onPick, className = "" }: { paused?: boolean; onPick?: (p: Project | null) => void; className?: string }) {
  const [hi, setHi] = useState<number | null>(null);
  const [auto, setAuto] = useState(0);
  const [user, setUser] = useState(false);
  const idle = useRef<number>(0);
  const reduce = useRef(false);

  useEffect(() => { reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  // reads the building from the ground up while nobody is pointing at it
  useEffect(() => {
    if (paused || user || reduce.current) return;
    const t = setInterval(() => setAuto((a) => (a + 1) % ORDER.length), 1300);
    return () => clearInterval(t);
  }, [paused, user]);
  const cur = user ? hi : reduce.current ? null : auto;
  useEffect(() => { onPick?.(cur === null ? null : ORDER[cur] ?? null); }, [cur, onPick]);

  const floors = useMemo(() => ORDER.map((p, i) => {
    const g = p.kinds.includes("commercial") ? PODIUM : TOWER;
    const y = BASE - (i + 1) * STEP;
    return { p, i, g, y };
  }), []);
  const roofY = BASE - ORDER.length * STEP - 8;

  const touch = () => { setUser(true); clearTimeout(idle.current); idle.current = window.setTimeout(() => { setUser(false); setHi(null); }, 5000); };

  return (
    <svg viewBox={`0 96 ${VB_W} 664`} className={className} role="img" aria-label={`A building made of Oviedo's ${ORDER.length} projects, one per floor`} onPointerLeave={() => { setHi(null); setUser(false); }}>
      {/* ground */}
      <path d={`M40 ${BASE + 1} H${VB_W - 30}`} stroke="#AEBBD0" strokeOpacity=".35" strokeWidth="1.5" />
      {floors.map(({ p, i, g, y }) => {
        const dx = g.d * 0.55, dy = -g.d * 0.3;
        const on = cur === i;
        const soon = p.status === "Coming soon";
        const live = p.status === "Now selling" || p.status === "Now leasing";
        const x = g.x;
        const shift = on ? 34 : 0;
        const front = on ? "#7ED6B8" : soon ? "transparent" : "#D9D4C9";
        const top = on ? "#B5EAD7" : soon ? "transparent" : "#F6F4EF";
        const side = on ? "#4FAF90" : soon ? "transparent" : "#8F9AAE";
        const stroke = soon ? "#AEBBD0" : "none";
        return (
          <g
            key={p.slug}
            style={{ transform: `translateX(${shift}px)`, transition: "transform .55s cubic-bezier(.2,.8,.2,1)", cursor: "pointer" }}
            onPointerEnter={() => { setHi(i); touch(); }}
            onPointerDown={() => { setHi(i); touch(); }}
          >
            {/* hit area includes the glass band above the slab */}
            <rect x={x} y={y - GAP} width={g.w + dx} height={STEP} fill="transparent" />
            <polygon points={`${x},${y} ${x + g.w},${y} ${x + g.w + dx},${y + dy} ${x + dx},${y + dy}`} fill={top} stroke={stroke} strokeWidth="1.2" strokeDasharray={soon ? "4 4" : undefined} />
            <polygon points={`${x + g.w},${y} ${x + g.w + dx},${y + dy} ${x + g.w + dx},${y + dy + H} ${x + g.w},${y + H}`} fill={side} stroke={stroke} strokeWidth="1.2" strokeDasharray={soon ? "4 4" : undefined} />
            <rect x={x} y={y} width={g.w} height={H} fill={front} stroke={stroke} strokeWidth="1.2" strokeDasharray={soon ? "4 4" : undefined} />
            {live && !on && <rect x={x} y={y + H - 3} width={g.w} height={3} fill="#7ED6B8" />}
            {/* glazing between slabs: window mullions */}
            {!soon && <path d={Array.from({ length: Math.floor(g.w / 22) }, (_, k) => `M${x + 11 + k * 22} ${y + H + 1} v${GAP - 2}`).join(" ")} stroke="#AEBBD0" strokeOpacity=".28" strokeWidth="1" />}
          </g>
        );
      })}
      {/* the client's mark as the roof */}
      <svg x={TOWER.x + TOWER.w / 2 - 34} y={roofY - 62} width="96" height="70" viewBox={MARK_VIEWBOX} fill="#7ED6B8">
        {MARK.map((d, k) => <path key={k} d={d} />)}
      </svg>
    </svg>
  );
}
