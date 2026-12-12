import { useChristmasSeason } from '../hooks/useChristmasSeason';

// A Santa hat that sits on the top-left corner of the "N" in /logo.png.
// Place it inside the element that wraps the logo image, give that element
// `relative`, and make sure the wrapper is exactly the size of the image.
// Sizes are percentages of the logo, so it scales with any logo height.
// Renders nothing outside the Christmas season.
export function SantaHat() {
  const christmas = useChristmasSeason();
  if (!christmas) return null;

  return (
    <svg
      className="santa-hat pointer-events-none absolute"
      viewBox="0 0 100 90"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg">

      <defs>
        <linearGradient id="santa-hat-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EF4444" />
          <stop offset="0.55" stopColor="#C81E1E" />
          <stop offset="1" stopColor="#8F1414" />
        </linearGradient>
        <linearGradient id="santa-hat-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>

      {/* Hat body, with the tip flopping over to the left */}
      <path d="M18 68 C28 44 42 22 58 12 C66 7 74 8 80 14 C86 22 88 44 88 68 Z" fill="url(#santa-hat-red)" />
      <path d="M60 11 C46 10 31 17 20 29 L27 35 C36 26 47 20 61 20 Z" fill="url(#santa-hat-red)" />
      <path d="M66 16 C72 26 74 44 74 62" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="4" strokeLinecap="round" />

      {/* Pom-pom and fur brim */}
      <circle cx="18" cy="32" r="8.5" fill="url(#santa-hat-fur)" />
      <rect x="8" y="61" width="86" height="19" rx="9.5" fill="url(#santa-hat-fur)" />
    </svg>);

}
