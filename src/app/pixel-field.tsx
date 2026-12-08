// Twinkling pixel field behind the top banner. Server-rendered SVG with CSS
// animations only (no client JS). Positions come from a seeded random
// generator, so every render produces the same pattern. People who prefer
// reduced motion see the squares hold still.

const W = 2400;
const H = 1200;
const CELL = 40; // grid step, in viewBox units
const SIZE = 20; // square size

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Pixel = { x: number; y: number; ember: boolean; dur: number; delay: number };

const pixels: Pixel[] = (() => {
  const rand = mulberry32(2027);
  const out: Pixel[] = [];
  for (let y = 0; y < H; y += CELL) {
    for (let x = 0; x < W; x += CELL) {
      const r = rand();
      if (r > 0.12) continue; // ~12% of cells hold a square
      const ember = r < 0.012; // ~1 in 10 squares is Ember
      out.push({
        x,
        y,
        ember,
        dur: +(ember ? 5 + rand() * 6 : 3 + rand() * 5).toFixed(2),
        delay: -+(rand() * 10).toFixed(2), // negative: start mid-cycle
      });
    }
  }
  return out;
})();

export function PixelField({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`qcc-pixel-field ${className}`}
    >
      {pixels.map((p, i) => (
        <rect
          key={i}
          x={p.x}
          y={p.y}
          width={SIZE}
          height={SIZE}
          className={p.ember ? "qcc-px-ember" : "qcc-px"}
          style={{ animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }}
        />
      ))}
    </svg>
  );
}
