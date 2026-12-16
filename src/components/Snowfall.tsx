/**
 * Gentle snowfall over the home-page slider while the Seasonal Offers run.
 * Pure CSS (no extra packages). Clicks pass through, it is hidden from screen
 * readers, phones get half the flakes, and it switches off for visitors who
 * ask for reduced motion (see .snow-* rules in globals.css).
 */

// Fixed positions and timings (no randomness, so server and browser match)
const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 41 + 7) % 100, // % across the width
  size: 3 + ((i * 7) % 6), // px
  duration: 11 + ((i * 5) % 9), // seconds to fall
  delay: -((i * 17) % 150) / 10, // negative: already falling when the page opens
  sway: 15 + ((i * 3) % 25), // px side to side
  opacity: 0.35 + ((i * 13) % 45) / 100,
  desktopOnly: i % 2 === 1,
}));

export default function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="snow pointer-events-none absolute inset-0 overflow-hidden"
    >
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={`snow-flake absolute -top-3 rounded-full bg-white ${
            f.desktopOnly ? "hidden sm:block" : ""
          }`}
          style={
            {
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.duration}s, ${f.duration / 3}s`,
              animationDelay: `${f.delay}s, ${f.delay}s`,
              "--sway": `${f.sway}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
