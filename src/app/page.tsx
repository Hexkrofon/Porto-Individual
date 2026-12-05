
import Lanyard from "@/components/Lanyard";
import TechText from "@/components/TechText";
import SplitFlapText from "@/components/SplitFlapText";
import LetterGlitch from "@/components/Letterglitch";
import { Orbitron } from "next/font/google";
import LogoLoop from "@/components/LogoLoop";
import HalftoneReveal from "@/components/HalftoneReveal";
import StrengthWeakness from "@/components/StrengthWeakness";
import Reveal from "@/components/Reveal";
import Projects, { type Project } from "@/components/Projects";
import SiteNav from "@/components/SiteNav";

const strengths = [
  "Eager to learn new things",
  "Not stuck in just one field",
  "Brave enough to try",
  "Problem solver",
  "Careful when making decisions",
];

const weaknesses = [
  "Not a fan of formal, professional stuff",
  "Too laid-back",
  "Overthinker",
  "Relies too much on AI",
];

const projects: Project[] = [
  {
    title: "Rata.in",
    description:
      "A web app for citizens to report road damage in Batam. Upload a photo, pin the location, and an AI model detects the damage type and severity. Admins track and update repairs from a dashboard.",
    roles: ["Project Manager", "Back-End Developer"],
    tech: ["Node.js", "SQLite", "YOLO11 ONNX", "JavaScript"],
    href: "https://github.com/NBFiidly/rata-in-web",
  },
  {
    title: "UnivTalk",
    description:
      "A discussion platform where university students can connect, share ideas, and collaborate through categorized forums.",
    roles: ["Front-End Developer", "Bug Hunter"],
    tech: ["TypeScript", "React", "Go", "PostgreSQL"],
    href: "https://github.com/Ariffansyah/UnivTalk",
  },
  {
    title: "Smart School Learning Platform",
    description:
      "A school profile website and teacher workspace for SDN Bangah No. 383, with school news, accounts for admins and teachers, and learning tools in one place.",
    roles: ["Designer", "Front-End Developer"],
    tech: ["Next.js", "React", "PostgreSQL", "Supabase"],
    href: "https://github.com/0xfrq/miniproject",
  },
  {
    title: "Computer Vision & Image Processing",
    description:
      "Face detection and matching built from scratch with classic image processing: a custom Haar cascade engine, geometric facial features, skin segmentation, and edge detection. No deep learning models.",
    roles: [],
    tech: ["Python", "NumPy", "Pillow"],
    href: "https://github.com/aikokaii/DigitalImageProcessing",
  },
];
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiGithub,
  SiHtml5,
  SiCss,
  SiPython,
} from "react-icons/si";
import { FaDatabase } from "react-icons/fa";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const techLogos = [
  { Icon: SiNextdotjs, title: "Next.js", href: "https://nextjs.org" },
  { Icon: SiReact, title: "React", href: "https://react.dev" },
  { Icon: SiTypescript, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { Icon: SiTailwindcss, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { Icon: SiNodedotjs, title: "Node.js", href: "https://nodejs.org" },
  { Icon: SiHtml5, title: "HTML", href: "https://developer.mozilla.org/docs/Web/HTML" },
  { Icon: SiCss, title: "CSS", href: "https://developer.mozilla.org/docs/Web/CSS" },
  { Icon: SiPython, title: "Python", href: "https://www.python.org" },
  { Icon: FaDatabase, title: "Database", href: "https://en.wikipedia.org/wiki/Database" },
  { Icon: SiGithub, title: "GitHub", href: "https://github.com" },
].map(({ Icon, title, href }) => ({
  node: <Icon className="text-neutral-400 transition-colors hover:text-white" />,
  title,
  href,
}));

export default function Home() {
  return (
    <>
    <SiteNav />
    <main id="home" className="relative flex min-h-svh w-full flex-col overflow-hidden bg-black text-white lg:block lg:min-h-screen">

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
      <div className="pointer-events-none relative z-20 w-full px-6 sm:px-10 lg:absolute lg:left-[10%] lg:top-[40%] lg:w-fit lg:-translate-y-1/2 lg:px-0">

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

        {/* Welcome Message */}
        <div className="mt-6 w-full max-w-[480px] lg:mt-8 lg:w-[40vw]">
          <div className="mb-4 h-[2px] w-12 bg-neutral-400" />
          <p className="text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
            Welcome to my portfolio website. Feel free to take a look around. 
            This website is still under development because I, the programmer, only work on it when I'm in the mood.
            I’ve also been enjoying playing video games lately, so I tend to forget about this project.
            Just wait :)
          </p>
        </div>

      </div>

      {/* Name Text */}
      <section className="pointer-events-none relative z-20 mt-6 flex w-full flex-col items-center justify-center px-4 lg:absolute lg:bottom-4 lg:left-0 lg:mt-0">
        <div className="pointer-events-auto flex h-[140px] w-full max-w-3xl items-center lg:h-[200px]">
          <TechText
            text="ALDO"
            fontFamily={orbitron.style.fontFamily}
            fontWeight={700}
            fontSize={120}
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
            bleed={160}
          />
        </div>

        {/* Tech Logo Loop */}
        <div className="pointer-events-auto w-full max-w-3xl">
          <LogoLoop
            logos={techLogos}
            speed={60}
            direction="left"
            logoHeight={28}
            gap={40}
            pauseOnHover
            fadeOut
            fadeOutColor="#000000"
            scaleOnHover
            ariaLabel="Technologies I use"
          />
        </div>
      </section>


{/* Development Status */}
<div className="pointer-events-none fixed bottom-4 right-4 z-50 lg:bottom-5 lg:right-5">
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

      {/* About Me & Halftone Reveal */}
      <section id="about" className="relative w-full scroll-mt-20 bg-black px-6 py-16 text-white sm:px-10 lg:py-24">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 md:flex-row md:justify-between md:gap-16">

        {/* About Me */}
        <div className="w-full max-w-[480px]">

          {/* Decorative Line */}
          <Reveal variant="line" className="mb-4 h-[2px] w-12 bg-neutral-400" />

          {/* About Me Heading */}
          <Reveal
            as="h2"
            variant="left"
            delay={100}
            className={`${orbitron.className} text-lg font-bold tracking-[0.15em] text-white sm:text-xl lg:text-2xl`}
          >
            ABOUT ME
          </Reveal>

          {/* About Me Description */}
          <Reveal
            as="p"
            variant="up"
            delay={250}
            className="mt-3 text-sm font-light leading-relaxed text-neutral-400 sm:text-base lg:mt-4"
          >
            Hi, my name is Pniel Alfrado Salakay, but everyone calls me Aldo or Niel.
            I&apos;m currently studying computer science at state university of Surabaya.
            I like to explore, learn new things, and whatever else comes my way
          </Reveal>

        </div>

        {/* Halftone Image */}
        <Reveal variant="blur" delay={150} className="aspect-square w-full max-w-sm shrink-0">
          <HalftoneReveal
            fit="contain"
            mode="mono"
            shape="dot"
            cellSize={7}
            inkColor="#f5f5f5"
            paperColor="#000000"
            revealRadius={160}
            softness={0.6}
            linger={1.2}
            clickBurst
            intro
          />
        </Reveal>
        </div>
      </section>

      {/* Strengths & Weaknesses */}
      <section id="strengths" className="relative w-full scroll-mt-20 bg-black pb-16 text-white lg:pb-24">
        <StrengthWeakness
          headingClassName={orbitron.className}
          strengths={strengths}
          weaknesses={weaknesses}
        />
      </section>

      {/* Projects */}
      <section id="projects" className="relative w-full scroll-mt-20 bg-black px-6 pb-16 text-white sm:px-10 lg:pb-24">
        <Projects projects={projects} headingClassName={orbitron.className} />
      </section>
    </>
  );
}
