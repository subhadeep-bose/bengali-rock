const GRAIN_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>
  <filter id='grain'>
    <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch' />
  </filter>
  <rect width='100%' height='100%' filter='url(#grain)' />
</svg>`;

const GRAIN_DATA_URI = `url("data:image/svg+xml,${encodeURIComponent(GRAIN_SVG)}")`;

export default function GrainOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 mix-blend-overlay opacity-30"
      style={{ backgroundImage: GRAIN_DATA_URI, backgroundRepeat: "repeat" }}
      aria-hidden="true"
    />
  );
}
