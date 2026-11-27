
import Lanyard from "@/components/Lanyard";
import TechText from "@/components/TechText";
import SplitFlapText from "@/components/SplitFlapText";
import LetterGlitch from "@/components/Letterglitch";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export default function Home() {
  return (
    <main className="relative flex min-h-svh w-full flex-col overflow-hidden bg-black text-white lg:block lg:min-h-screen">

      {/* Letter Glitch - Full Screen Background */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <LetterGlitch
          glitchColors={["#404040", "#737373", "#a3a3a3"]}
          baseColor="#0a0a0a"
          baseOpacity={0.18}
          fontSize={14}
          spacing={0.6}
          density={0.9}
          glitchAmount={0.45}
          speed={0.8}
          smooth
          interactive
          cursorRadius={140}
          flow={0.35}
          edgeFade={0.12}
          centerFade={0.35}
          intro
          backgroundColor="#000000"
        />
      </div>

      {/* Lanyard - Full Screen Canvas */}
      {/* Mobile: canvas jadi layer absolut setinggi layar di belakang teks, spacer menjaga layout */}
      <section className="absolute inset-x-0 top-0 z-10 h-svh w-full lg:inset-0 lg:h-screen">
        <Lanyard
          position={[0, 0, 20]}
          gravity={[0, -40, 0]}
          fov={15}
        />
      </section>
      <div aria-hidden className="h-[55svh] min-h-[320px] w-full shrink-0 lg:hidden" />

      {/* Welcome & About Me */}
      <div className="pointer-events-none relative z-20 w-full px-6 sm:px-10 lg:absolute lg:left-[10%] lg:top-[30%] lg:w-fit lg:-translate-y-1/2 lg:px-0">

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
          fontSize="var(--welcome-font-size)"
          loop
          padTo={8}
          intro
        />

        {/* About Me */}
        <div className="mt-6 w-full max-w-[480px] lg:absolute lg:left-0 lg:top-full lg:mt-8 lg:w-[40vw]">

          {/* Decorative Line */}
          <div className="mb-4 h-[2px] w-12 bg-neutral-400" />

          {/* About Me Heading */}
          <h2
            className={`${orbitron.className} text-lg font-bold tracking-[0.15em] text-white sm:text-xl lg:text-2xl`}
          >
            ABOUT ME
          </h2>

          {/* About Me Description */}
          <p className="mt-3 text-sm font-light leading-relaxed text-neutral-400 sm:text-base lg:mt-4">
            Hi, my name is Pniel Alfrado Salakay.
            I'm currently studying computer science at state university of Surabaya.
            I like to explore, learn new things, and whatever else comes my way
          </p>

        </div>

      </div>

      {/* Name Text */}
      <section className="pointer-events-none relative z-20 mt-6 flex h-[140px] w-full items-center justify-center px-4 lg:absolute lg:bottom-4 lg:left-0 lg:mt-0 lg:h-[200px]">
        <div className="pointer-events-auto max-w-full">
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
<div className="pointer-events-none z-50 mt-auto flex justify-center px-4 pb-6 pt-2 lg:fixed lg:bottom-5 lg:right-5 lg:mt-0 lg:p-0">
  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-neutral-900/80 px-3 py-2 backdrop-blur-md lg:gap-3 lg:px-4 lg:py-2.5">

    {/* Animated Status Indicator */}
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yellow-500" />
    </span>

    {/* Status Text */}
    <span className="font-mono text-[11px] tracking-wide text-neutral-400 lg:text-xs">
      Website Under Development
    </span>

  </div>
</div>


    </main>
  );
}
