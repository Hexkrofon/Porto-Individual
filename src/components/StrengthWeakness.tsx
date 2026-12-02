"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import Reveal from "./Reveal";

type Props = {
  strengths: string[];
  weaknesses: string[];
  headingClassName?: string;
  imageSrc?: string;
};

// Posisi "acak" tapi tetap (x dari sisi teks, y dari atas, dalam %; rot dalam derajat).
// Tetap/deterministik supaya server & client render sama (tidak hydration error).
const SLOTS = [
  { x: 6, y: 28, rot: -3 },
  { x: 32, y: 20, rot: 2 },
  { x: 18, y: 46, rot: 1.5 },
  { x: 38, y: 38, rot: -2 },
  { x: 8, y: 66, rot: 2 },
  { x: 32, y: 60, rot: -1.5 },
  { x: 40, y: 80, rot: 1 },
  { x: 20, y: 82, rot: -2 },
];

type Side = "left" | "right";

function ScatteredItems({
  items,
  side,
  marker,
  markerClass,
}: {
  items: string[];
  side: Side;
  marker: string;
  markerClass: string;
}) {
  const posClass =
    side === "left"
      ? "sm:left-[var(--x)] sm:top-[var(--y)]"
      : "sm:right-[var(--x)] sm:top-[var(--y)]";

  return (
    <ul className="relative z-10 flex flex-wrap gap-3 px-6 pt-24 sm:static sm:p-0">
      {items.map((item, i) => {
        const slot = SLOTS[i % SLOTS.length];
        const style = {
          "--x": `${slot.x}%`,
          "--y": `${slot.y}%`,
          transform: `rotate(${slot.rot}deg)`,
        } as CSSProperties;
        return (
          <li key={item} style={style} className={`max-w-[340px] sm:absolute ${posClass}`}>
            <Reveal
              variant="pop"
              delay={200 + i * 120}
              className="flex gap-3 rounded-xl border border-white/10 bg-neutral-900/70 px-5 py-3 text-base font-normal leading-snug text-neutral-200 backdrop-blur-sm transition-[scale] duration-300 hover:scale-105 sm:text-xl lg:text-2xl"
            >
              <span className={markerClass}>{marker}</span>
              {item}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

export default function StrengthWeakness({
  strengths,
  weaknesses,
  headingClassName = "",
  imageSrc = "/SaW-v2.png",
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      setActive(Math.round(track.scrollLeft / track.clientWidth));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  };

  const slideClass = "relative h-full w-full shrink-0 snap-start overflow-hidden";
  // Gambar: setengah wajah, menempel ke tepi layar, di tengah vertikal
  const imageClass =
    "absolute bottom-0 aspect-[1299/2422] h-[50%] sm:top-0 sm:h-full";
  const headingClass = `${headingClassName} absolute top-8 z-10 text-2xl font-bold tracking-[0.15em] text-white sm:top-10 sm:text-4xl`;
  const navClass =
    "absolute bottom-6 z-10 font-mono text-xs tracking-wide text-neutral-500 transition-colors hover:text-white sm:bottom-10";

  return (
    <div className="relative w-full">
      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="flex h-svh min-h-[560px] w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* Strength slide: judul pojok kiri, setengah wajah terang di tepi kanan */}
        <div className={slideClass}>
          <Reveal as="h2" variant="left" className={`${headingClass} left-6 sm:left-10`}>
            STRENGTHS
          </Reveal>

          <ScatteredItems
            items={strengths}
            side="left"
            marker="+"
            markerClass="text-yellow-400"
          />

          <Reveal variant="right" distance={120} threshold={0.1} className={`${imageClass} right-0`}>
            <Image
              src={imageSrc}
              alt="The cheerful side of me"
              fill
              sizes="(min-width: 640px) 55vh, 30vh"
              className="object-cover object-left"
            />
          </Reveal>

          <button
            type="button"
            onClick={() => goTo(1)}
            className={`${navClass} left-6 sm:left-10`}
          >
            My Weaknesses →
          </button>
        </div>

        {/* Weakness slide: setengah wajah gelap di tepi kiri, judul pojok kanan */}
        <div className={slideClass}>
          <Reveal as="h2" variant="right" className={`${headingClass} right-6 text-right sm:right-10`}>
            WEAKNESSES
          </Reveal>

          <ScatteredItems
            items={weaknesses}
            side="right"
            marker="−"
            markerClass="text-red-500"
          />

          <Reveal variant="left" distance={120} threshold={0.1} className={`${imageClass} left-0`}>
            <Image
              src={imageSrc}
              alt="The cruel side of me"
              fill
              sizes="(min-width: 640px) 55vh, 30vh"
              className="object-cover object-right"
            />
          </Reveal>

          <button
            type="button"
            onClick={() => goTo(0)}
            className={`${navClass} right-6 sm:right-10`}
          >
            ← My Strengths
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className="mt-6 flex justify-center gap-2">
        {[0, 1].map((i) => (
          <button
            key={i}
            type="button"
            aria-label={i === 0 ? "Show strengths" : "Show weaknesses"}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all ${
              active === i ? "w-6 bg-white" : "w-2 bg-neutral-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
