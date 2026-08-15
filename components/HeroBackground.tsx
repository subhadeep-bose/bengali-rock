export default function HeroBackground() {
  return (
    <>
      <div className="hero-bg fixed inset-0 -z-20 bg-cover bg-center" aria-hidden="true" />
      <div
        className="fixed inset-0 -z-20 bg-gradient-to-b from-black/35 via-transparent to-black/80"
        aria-hidden="true"
      />
    </>
  );
}
