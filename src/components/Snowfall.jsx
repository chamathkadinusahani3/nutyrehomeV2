// Site-wide falling snow for the Christmas season (mounted in App.jsx).
// A fixed layer over the page content, below the header (z-40) and modals:
// it ignores the pointer, is hidden from screen readers, and is switched off
// for visitors who prefer reduced motion (see .xmas-snowfall in index.css).
import { seededRandom } from '../utils/seededRandom';

const FLAKE_COUNT = 36;

const FLAKES = (() => {
  const rand = seededRandom(1225);
  return Array.from({ length: FLAKE_COUNT }, (_, i) => {
    const size = 2 + rand() * 3.8;
    const fall = 16 - size * 1.4 + rand() * 4; // bigger flakes are "closer" and fall faster
    return {
      id: i,
      left: `${(rand() * 100).toFixed(2)}%`,
      size,
      opacity: 0.4 + (size / 5.8) * 0.5,
      blur: size < 3 ? 0.5 : 0,
      fall: `${fall.toFixed(1)}s`,
      delay: `-${(rand() * fall).toFixed(1)}s`,
      sway: `${(8 + rand() * 22).toFixed(0)}px`,
      swayDuration: `${(2.8 + rand() * 3).toFixed(1)}s`,
      // Half of the flakes are left out on small screens.
      desktopOnly: i % 2 === 1
    };
  });
})();

export function Snowfall() {
  return (
    <div
      className="xmas-snowfall pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true">

      {FLAKES.map((flake) =>
      <span
        key={flake.id}
        className={`xmas-flake-track ${flake.desktopOnly ? 'hidden sm:block' : ''}`}
        style={{
          left: flake.left,
          '--fall': flake.fall,
          '--delay': flake.delay
        }}>

          <span
          className="xmas-flake"
          style={{
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            filter: flake.blur ? `blur(${flake.blur}px)` : undefined,
            '--sway': flake.sway,
            '--sway-duration': flake.swayDuration
          }} />

        </span>
      )}
    </div>);

}
