// Santa's sleigh and reindeer flying across the hero at intervals during the
// Christmas season (rendered by ChristmasOverlay, behind the hero content, so
// it never covers text or the search form). A gold silhouette to match the
// black, white and gold theme. Purely decorative: the overlay ignores the
// pointer and is hidden from screen readers, and the sleigh is not shown to
// visitors who prefer reduced motion.
import { useEffect, useRef, useState } from 'react';

const FIRST_FLIGHT_MS = 4000; // first pass, after the page has loaded
const FLIGHT_EVERY_MS = 30000; // then one pass every 30 seconds

const GOLD = 'url(#xmas-sleigh-gold)';

// One reindeer, facing right, body centred on (x, y). Two leg poses
// (stretched and tucked) alternate to make it gallop.
function Reindeer({ x, y, gait }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx="26" ry="11" />
      <path d="M13 -5 L25 -26 L36 -23 L25 5 Z" />
      <ellipse cx="34" cy="-26" rx="9" ry="6.5" transform="rotate(18 34 -26)" />
      <ellipse cx="42" cy="-21.5" rx="7" ry="4.2" transform="rotate(28 42 -21.5)" />
      <ellipse cx="27" cy="-32" rx="5" ry="2" transform="rotate(-35 27 -32)" />
      <path d="M-24 -6 L-35 -13 L-28 -1 Z" />
      <g fill="none" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M31 -31 C29 -40 25 -46 18 -50 M26 -42 L19 -42 M22 -46 L19 -54" />
        <path d="M35 -31 C37 -41 41 -47 47 -51 M39 -42 L45 -40 M42 -46 L43 -54" />
      </g>
      <g
        className="xmas-legs-a"
        style={{ animationDelay: gait }}
        fill="none"
        stroke={GOLD}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round">

        <polyline points="17,5 35,13 44,9" />
        <polyline points="12,7 29,19 38,17" />
        <polyline points="-17,5 -34,13 -46,11" />
        <polyline points="-12,7 -29,19 -41,22" />
      </g>
      <g
        className="xmas-legs-b"
        style={{ animationDelay: gait }}
        fill="none"
        stroke={GOLD}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round">

        <polyline points="17,5 27,16 20,23" />
        <polyline points="12,7 21,18 15,25" />
        <polyline points="-17,5 -24,18 -15,24" />
        <polyline points="-12,7 -18,20 -9,25" />
      </g>
    </g>);

}

// A small four-point sparkle for the trail.
function Sparkle({ x, y, size, delay }) {
  const s = size;
  return (
    <path
      className="xmas-sparkle"
      style={{ animationDelay: delay, transformOrigin: `${x}px ${y}px` }}
      d={`M${x} ${y - s} L${x + s * 0.25} ${y - s * 0.25} L${x + s} ${y} L${x + s * 0.25} ${y + s * 0.25} L${x} ${y + s} L${x - s * 0.25} ${y + s * 0.25} L${x - s} ${y} L${x - s * 0.25} ${y - s * 0.25} Z`} />);

}

const SPARKLES = [
{ x: -10, y: 104, size: 5, delay: '0s' },
{ x: -32, y: 96, size: 3.5, delay: '-0.3s' },
{ x: -50, y: 110, size: 4.5, delay: '-0.6s' },
{ x: -72, y: 100, size: 3, delay: '-0.9s' },
{ x: -92, y: 108, size: 4, delay: '-0.2s' },
{ x: -112, y: 98, size: 2.5, delay: '-0.7s' },
{ x: -132, y: 106, size: 3, delay: '-0.4s' }];


function SleighSilhouette() {
  return (
    <svg
      className="xmas-sleigh-svg h-auto w-full"
      viewBox="-150 8 600 116"
      xmlns="http://www.w3.org/2000/svg">

      <defs>
        <linearGradient id="xmas-sleigh-gold" x1="0" y1="8" x2="0" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE082" />
          <stop offset="0.5" stopColor="#F9C80E" />
          <stop offset="1" stopColor="#E0A800" />
        </linearGradient>
        <linearGradient id="xmas-sleigh-trail" x1="-150" y1="0" x2="10" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE082" stopOpacity="0" />
          <stop offset="1" stopColor="#FFE082" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Sparkle trail */}
      <path d="M-150 106 C-100 100 -40 98 10 104 C-40 110 -100 110 -150 106 Z" fill="url(#xmas-sleigh-trail)" />
      <g fill="#FFF8DC">
        {SPARKLES.map((sparkle) =>
        <Sparkle key={`${sparkle.x}`} {...sparkle} />
        )}
      </g>

      <g fill={GOLD}>
        {/* Reins from Santa's hand to the lead reindeer */}
        <path
          d="M90 50 C140 58 170 66 200 66 L392 66"
          fill="none"
          stroke="#FFE082"
          strokeWidth="1.4"
          strokeOpacity="0.9" />


        <Reindeer x={212} y={70} gait="0s" />
        <Reindeer x={302} y={64} gait="-0.17s" />
        <Reindeer x={392} y={70} gait="-0.33s" />

        {/* Santa and his sack */}
        <circle cx="30" cy="54" r="15" />
        <path d="M23 41 L30 33 L37 41 Z" />
        <ellipse cx="62" cy="62" rx="17" ry="19" />
        <circle cx="68" cy="38" r="9" />
        <path d="M59 33 L78 31 C75 22 64 15 50 20 Z" />
        <circle cx="49" cy="21" r="3.8" />
        <ellipse cx="68.5" cy="32" rx="10.5" ry="3.2" />
        <ellipse cx="74" cy="45" rx="6" ry="8" />
        <path d="M66 56 L90 50" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />

        {/* Sleigh */}
        <path d="M12 44 C8 44 6 48 8 54 L18 90 C20 96 26 98 34 98 L112 98 C130 98 142 88 146 72 L150 60 C151 55 147 53 144 56 L136 66 C131 72 124 76 116 76 L46 76 C40 76 36 72 34 66 L26 48 C24 45 18 44 12 44 Z" />
        <path d="M30 87 L124 87" fill="none" stroke="#B8860B" strokeWidth="1.5" strokeOpacity="0.6" />
        <g fill="none" stroke={GOLD} strokeLinecap="round" strokeWidth="4.5">
          <path d="M147 64 C157 55 159 45 151 41 C145 39 142 47 148 50" />
          <path d="M44 98 L44 110 M104 98 L104 110" />
          <path d="M4 110 L132 110 C152 110 164 100 162 90 C161 84 154 84 154 90" />
        </g>
      </g>
    </svg>);

}

// Fills its positioned parent (the hero overlay) and flies the sleigh across
// it, rising from the left to the top right. Flies only while that area is
// on screen and the tab is visible.
export function SantaSleigh() {
  const areaRef = useRef(null);
  const [flight, setFlight] = useState(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let onScreen = true;
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    if (areaRef.current) observer.observe(areaRef.current);

    let count = 0;
    const launch = () => {
      if (document.hidden || !onScreen) return; // don't fly while nobody is looking
      count += 1;
      // Vary the height a little on each pass.
      setFlight({ id: count, lift: Math.round(Math.random() * 10) });
    };

    const first = setTimeout(launch, FIRST_FLIGHT_MS);
    const repeat = setInterval(launch, FLIGHT_EVERY_MS);
    return () => {
      observer.disconnect();
      clearTimeout(first);
      clearInterval(repeat);
    };
  }, []);

  return (
    <div ref={areaRef} className="absolute inset-0">
      {flight &&
      <div
        key={flight.id}
        className="xmas-sleigh-track absolute inset-0"
        style={{ '--sleigh-lift': `${flight.lift}%` }}
        onAnimationEnd={(event) => {
          if (event.animationName === 'xmas-sleigh-fly') setFlight(null);
        }}>

          <div className="xmas-sleigh">
            <div className="xmas-sleigh-bob">
              <SleighSilhouette />
            </div>
          </div>
        </div>
      }
    </div>);

}
