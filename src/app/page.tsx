"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Orbitron } from "next/font/google";

const Lanyard = dynamic(() => import("@/components/Lanyard"), { ssr: false });
const TechText = dynamic(() => import("@/components/TechText"), { ssr: false });
const SplitFlapText = dynamic(() => import("@/components/SplitFlapText"), { ssr: false });

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export default function Home() {
  const [screen, setScreen] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const resize = () => setScreen({ width: window.innerWidth, height: window.innerHeight });
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const desktop = screen.width >= 1024 && screen.height >= 600;
  const landscape = !desktop && screen.width > screen.height;
  const mode = desktop ? "desktop" : landscape ? "landscape" : "portrait";
  const nameFontSize = desktop
    ? Math.min(150, screen.width * 0.12)
    : landscape
      ? Math.min(85, screen.width * 0.09)
      : Math.min(100, (screen.width || 360) * 0.18);

  return (
    <main className={`portfolio ${mode} relative w-full overflow-x-hidden bg-black text-white`}>
      <section className="lanyard-stage" aria-label="Interactive lanyard">
        {screen.width > 0 && (
          <Lanyard key={mode} position={[0, 0, 20]} gravity={[0, -40, 0]} fov={desktop ? 15 : 20} />
        )}
      </section>

      <section className="intro-section pointer-events-none z-20">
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
          fontSize={desktop ? "clamp(1.25rem, 3.5vw, 4rem)" : landscape ? "clamp(1rem, 3vw, 2rem)" : "clamp(1.25rem, 6vw, 2.5rem)"}
          loop
          padTo={8}
          intro
        />
        <div className="about-section mt-6">
          <div className="mb-4 h-[2px] w-12 bg-neutral-400" />
          <h2 className={`${orbitron.className} text-xl font-bold tracking-[0.15em] text-white md:text-2xl`}>
            ABOUT ME
          </h2>
          <p className="description mt-4 font-light leading-relaxed text-neutral-400">
            Hi, my name is Pniel Alfrado Salakay. I&apos;m currently studying computer science at the State University of Surabaya. I like to explore, learn new things, and whatever else comes my way.
          </p>
        </div>
      </section>

      <section className="name-section pointer-events-none z-20 flex w-full items-center justify-center">
        <div className="pointer-events-auto max-w-full">
          <TechText
            text="ALDO"
            fontFamily={orbitron.style.fontFamily}
            fontWeight={700}
            fontSize={nameFontSize}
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

      <div className="development-note pointer-events-none z-50 flex justify-center">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-neutral-900/80 px-3 py-2 backdrop-blur-md md:gap-3 md:px-4">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-500" />
          </span>
          <span className="font-mono text-[10px] tracking-wide text-neutral-400 md:text-xs">Website Under Development</span>
        </div>
      </div>

      <style jsx>{`
        .portfolio {
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-bottom: 20px;
        }
        .lanyard-stage {
          position: relative;
          width: 100%;
          height: clamp(280px, 45svh, 420px);
          flex-shrink: 0;
          z-index: 10;
        }
        .lanyard-stage > :global(div) {
          width: 100% !important;
          height: 100% !important;
          min-height: 0 !important;
        }
        .intro-section {
          position: relative;
          width: 100%;
          min-width: 0;
          padding: 12px 7%;
        }
        .about-section { width: 100%; max-width: 480px; }
        .description { font-size: 15px; line-height: 1.8; }
        .name-section { position: relative; min-height: 110px; margin-top: 24px; padding: 0 16px; }
        .development-note { position: relative; margin: 12px 0 8px; }

        .landscape.portfolio {
          display: grid;
          grid-template-columns: minmax(0, 55fr) minmax(0, 45fr);
          align-items: center;
          padding-bottom: 12px;
        }
        .landscape .lanyard-stage { grid-column: 2; grid-row: 1; height: 280px; }
        .landscape .intro-section { grid-column: 1; grid-row: 1; padding: 24px 0 12px 10%; }
        .landscape .about-section { margin-top: 16px; max-width: 95%; }
        .landscape .description { font-size: 13px; line-height: 1.6; }
        .landscape .name-section { grid-column: 1 / -1; min-height: 90px; margin-top: 0; }
        .landscape .development-note { grid-column: 1 / -1; justify-self: end; margin: 4px 16px 8px 0; }

        .desktop.portfolio { display: block; min-height: max(100svh, 720px); padding-bottom: 0; }
        .desktop .lanyard-stage { position: absolute; inset: 0; width: 100%; height: 100%; }
        .desktop .intro-section { position: absolute; top: 20%; left: 10%; width: 45%; padding: 0; }
        .desktop .description { font-size: 16px; line-height: 1.8; }
        .desktop .name-section { position: absolute; bottom: 16px; left: 0; height: 200px; margin-top: 0; }
        .desktop .development-note { position: fixed; bottom: 20px; right: 20px; margin: 0; }
      `}</style>
    </main>
  );
}
