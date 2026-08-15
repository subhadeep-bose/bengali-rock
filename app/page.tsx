import HeroBackground from "@/components/HeroBackground";
import GrainOverlay from "@/components/GrainOverlay";
import TopBar from "@/components/TopBar";
import PlayerRoot from "@/components/player/PlayerRoot";

export default function Page() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      <HeroBackground />
      <GrainOverlay />
      <TopBar />
      <PlayerRoot />
    </main>
  );
}
