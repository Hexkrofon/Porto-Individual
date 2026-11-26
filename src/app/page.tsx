
import Lanyard from "@/components/Lanyard";
import TechText from "@/components/TechText";
import SplitFlapText from "@/components/SplitFlapText";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black text-white">

      {/* Lanyard - Full Screen Canvas */}
      <section className="absolute inset-0 z-10 h-screen w-full">
        <Lanyard
          position={[0, 0, 20]}
          gravity={[0, -40, 0]}
          fov={15}
        />
      </section>

      {/* Welcome & About Me */}
      <div className="pointer-events-none absolute left-[10%] top-[30%] z-20 w-fit -translate-y-1/2">

        {/* Welcome Text */}
        <SplitFlapText
          words={["WELCOME", "HELLO :)"]}
          flipDuration={0.12}
          stagger={0.06}
          cycleDelay={2400}
          charset="alphanumeric"
          flipsPerChar={8}
          order="left"
          align="left"
          tileStyle="board"
          tileColor="#4a4a4a"
          textColor="#f8fafc"
          glare={0}
          depth={0.5}
          tileRadius={8}
          gap="clamp(2px, 0.5vw, 6px)"
          fontSize="clamp(1.25rem, 3.5vw, 4rem)"
          loop
          padTo={8}
          intro
        />

        {/* About Me */}
        <div className="absolute left-0 top-full mt-8 w-[40vw] max-w-[480px]">

          {/* Decorative Line */}
          <div className="mb-4 h-[2px] w-12 bg-neutral-400" />

          {/* About Me Heading */}
          <h2
            className={`${orbitron.className} text-xl font-bold tracking-[0.15em] text-white md:text-2xl`}
          >
            ABOUT ME
          </h2>

          {/* About Me Description */}
          <p className="mt-4 text-sm font-light leading-relaxed text-neutral-400 md:text-base">
            Hi, my name is Pniel Alfrado Salakay.
            I'm currently studying computer science at state university of Surabaya.
            I like to explore, learn new things, and whatever else comes my way
          </p>

        </div>

      </div>

      {/* Name Text */}
      <section className="pointer-events-none absolute bottom-4 left-0 z-20 flex h-[200px] w-full items-center justify-center px-4">
        <div className="pointer-events-auto">
          <TechText
            text="ALDO"
            fontFamily={orbitron.style.fontFamily}
            fontWeight={700}
            fontSize={150}
            color="#ffffff"
            accentColor="#ffffff"
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="assemble"
            introDuration={2}
            clickKick
            guides={false}
          />
        </div>
      </section>


{/* Development Status */}
<div className="pointer-events-none fixed bottom-5 right-5 z-50">
  <div className="flex items-center gap-3 rounded-full border border-white/10 bg-neutral-900/80 px-4 py-2.5 backdrop-blur-md">

    {/* Animated Status Indicator */}
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yellow-500" />
    </span>

    {/* Status Text */}
    <span className="font-mono text-xs tracking-wide text-neutral-400">
      Website Under Development
    </span>

  </div>
</div>


    </main>
  );
}
