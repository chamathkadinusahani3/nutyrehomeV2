// Seasonal decoration for the hero: Santa's sleigh flying past at intervals,
// snow-covered fir branches with gold baubles (desktop only) and a snow drift
// along the bottom edge. It sits behind the hero content. The falling snow
// itself is site-wide (Snowfall.jsx, mounted in App.jsx).
// Purely decorative: it ignores the pointer and is hidden from screen readers.
// Shown only while useChristmasSeason() is true.
import { seededRandom } from '../utils/seededRandom';
import { SantaSleigh } from './SantaSleigh';

/* ---------- Snow-covered branches ---------- */

const NEEDLE_GREENS = ['#1d4a33', '#245a3e', '#2c6a49', '#367a55'];

// Main boughs enter from the top-right corner of a 460 x 400 viewBox.
const BOUGHS = [
{ x1: 485, y1: -25, x2: 185, y2: 112, needle: 34 },
{ x1: 485, y1: 88, x2: 248, y2: 214, needle: 30 },
{ x1: 485, y1: 192, x2: 330, y2: 298, needle: 24 }];


const BAUBLES = [
{ bough: 0, t: 0.5, drop: 48, r: 13 },
{ bough: 0, t: 0.83, drop: 34, r: 10 },
{ bough: 1, t: 0.63, drop: 40, r: 12 },
{ bough: 2, t: 0.72, drop: 32, r: 10 }];


function pointOn({ x1, y1, x2, y2 }, t) {
  return { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t };
}

function buildBranch(branch, rand) {
  const { x1, y1, x2, y2, needle } = branch;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  // Normal pointing "up" the screen, used to place snow on top of the bough.
  let nx = -uy;
  let ny = ux;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const angle = Math.atan2(uy, ux) * 180 / Math.PI;

  const needles = [];
  for (let s = 5; s < length + 6; s += 4.5) {
    const t = Math.min(s / length, 1);
    const px = x1 + ux * s;
    const py = y1 + uy * s;
    for (const side of [1, -1]) {
      const reach = needle * (1 - 0.55 * t) * (0.85 + rand() * 0.3);
      needles.push({
        x1: px,
        y1: py,
        x2: px + nx * side * reach * 0.75 + ux * reach * 0.65,
        y2: py + ny * side * reach * 0.75 + uy * reach * 0.65,
        color: NEEDLE_GREENS[Math.floor(rand() * NEEDLE_GREENS.length)]
      });
    }
  }

  const snow = [];
  // Overlapping clumps so the snow reads as one soft, lumpy layer.
  for (let s = length * 0.05; s < length * 0.92; s += 8 + rand() * 6) {
    const t = s / length;
    const lift = needle * (1 - 0.55 * t) * (0.5 + rand() * 0.12);
    snow.push({
      cx: x1 + ux * s + nx * lift,
      cy: y1 + uy * s + ny * lift,
      rx: (9.5 - 4 * t) * (0.8 + rand() * 0.4),
      ry: (4 - 1.5 * t) * (0.85 + rand() * 0.3),
      angle: angle + (rand() - 0.5) * 18
    });
  }

  return { needles, snow };
}

const BRANCH_PARTS = (() => {
  const rand = seededRandom(2412);
  const stems = [];
  const needles = [];
  const snow = [];

  BOUGHS.forEach((bough) => {
    const dx = bough.x2 - bough.x1;
    const dy = bough.y2 - bough.y1;
    const length = Math.hypot(dx, dy);
    const baseAngle = Math.atan2(dy, dx);
    const twigs = [
    { t: 0.38, turn: -0.55, size: 0.36 },
    { t: 0.62, turn: 0.5, size: 0.3 }];


    const parts = [bough];
    twigs.forEach(({ t, turn, size }) => {
      const start = pointOn(bough, t);
      const twigLength = length * size;
      parts.push({
        x1: start.x,
        y1: start.y,
        x2: start.x + Math.cos(baseAngle + turn) * twigLength,
        y2: start.y + Math.sin(baseAngle + turn) * twigLength,
        needle: bough.needle * 0.72
      });
    });

    parts.forEach((part, index) => {
      stems.push({ ...part, width: index === 0 ? 3.4 : 2 });
      const built = buildBranch(part, rand);
      needles.push(...built.needles);
      snow.push(...built.snow);
    });
  });

  const baubles = BAUBLES.map((bauble) => {
    const anchor = pointOn(BOUGHS[bauble.bough], bauble.t);
    return { ...bauble, ax: anchor.x, ay: anchor.y };
  });

  return { stems, needles, snow, baubles };
})();

function ChristmasBranches({ className }) {
  const { stems, needles, snow, baubles } = BRANCH_PARTS;
  return (
    <svg
      className={className}
      viewBox="0 0 460 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">

      <defs>
        <radialGradient id="xmas-gold" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#FFF8DC" />
          <stop offset="0.25" stopColor="#FFE082" />
          <stop offset="0.6" stopColor="#F9C80E" />
          <stop offset="1" stopColor="#9C7206" />
        </radialGradient>
        <linearGradient id="xmas-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E3ECF2" />
        </linearGradient>
      </defs>

      <g strokeLinecap="round">
        {stems.map((stem, i) =>
        <line
          key={`stem-${i}`}
          x1={stem.x1}
          y1={stem.y1}
          x2={stem.x2}
          y2={stem.y2}
          stroke="#2a1f17"
          strokeWidth={stem.width} />

        )}
      </g>

      {baubles.map((bauble, i) => {
        const cy = bauble.ay + bauble.drop + bauble.r;
        return (
          <g
            key={`bauble-${i}`}
            className="xmas-bauble"
            style={{
              transformOrigin: `${bauble.ax}px ${bauble.ay}px`,
              animationDelay: `-${i * 1.3}s`
            }}>

            <line
              x1={bauble.ax}
              y1={bauble.ay}
              x2={bauble.ax}
              y2={cy - bauble.r - 3}
              stroke="#FFE082"
              strokeOpacity="0.75"
              strokeWidth="1" />

            <rect
              x={bauble.ax - 3.5}
              y={cy - bauble.r - 4}
              width="7"
              height="5"
              rx="1.2"
              fill="#C9A227" />

            <circle cx={bauble.ax} cy={cy} r={bauble.r} fill="url(#xmas-gold)" />
            <ellipse
              cx={bauble.ax - bauble.r * 0.35}
              cy={cy - bauble.r * 0.4}
              rx={bauble.r * 0.28}
              ry={bauble.r * 0.18}
              fill="#FFFFFF"
              fillOpacity="0.7"
              transform={`rotate(-30 ${bauble.ax - bauble.r * 0.35} ${cy - bauble.r * 0.4})`} />

          </g>);

      })}

      <g strokeLinecap="round" strokeWidth="2.4">
        {needles.map((n, i) =>
        <line key={`needle-${i}`} x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke={n.color} />
        )}
      </g>

      {/* Blue-grey underside gives the snow some volume. */}
      <g fill="#C8D6E0" fillOpacity="0.85">
        {snow.map((s, i) =>
        <ellipse
          key={`snow-shade-${i}`}
          cx={s.cx}
          cy={s.cy + 1.4}
          rx={s.rx}
          ry={s.ry}
          transform={`rotate(${s.angle} ${s.cx} ${s.cy + 1.4})`} />

        )}
      </g>
      <g fill="url(#xmas-snow)">
        {snow.map((s, i) =>
        <ellipse
          key={`snow-${i}`}
          cx={s.cx}
          cy={s.cy}
          rx={s.rx}
          ry={s.ry}
          transform={`rotate(${s.angle} ${s.cx} ${s.cy})`} />

        )}
      </g>
    </svg>);

}

/* ---------- Snow drift ---------- */

function SnowDrift() {
  return (
    <svg
      className="absolute inset-x-0 bottom-0 h-10 w-full sm:h-14 lg:h-16"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg">

      <defs>
        <linearGradient id="xmas-drift-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M0 44 C120 22 240 30 360 40 S600 18 760 34 S1040 50 1180 30 S1380 26 1440 38 V80 H0 Z"
        fill="url(#xmas-drift-haze)" />

      <path
        d="M0 58 C160 40 300 52 460 50 S720 36 900 52 S1200 60 1320 46 S1420 50 1440 54 V80 H0 Z"
        fill="#FFFFFF" />

    </svg>);

}

export function ChristmasOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <SantaSleigh />
      <ChristmasBranches className="xmas-branches absolute -right-3 -top-3 hidden w-[340px] lg:block xl:w-[420px] 2xl:w-[480px]" />
      <SnowDrift />
    </div>);

}
