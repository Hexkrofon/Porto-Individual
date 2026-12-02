"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
  type ReactNode,
} from "react";

import "./Reveal.css";

export type RevealVariant =
  | "up"
  | "down"
  | "left"
  | "right"
  | "scale"
  | "pop"
  | "blur"
  | "line";

type RevealProps = {
  children?: ReactNode;
  as?: "div" | "span" | "p" | "h1" | "h2" | "h3" | "li" | "section";
  variant?: RevealVariant;
  /** Jeda sebelum animasi mulai, dalam ms */
  delay?: number;
  /** Jarak geser untuk up/down/left/right, dalam px */
  distance?: number;
  /** true = animasi hanya sekali; false = diulang setiap masuk layar lagi */
  once?: boolean;
  /** Seberapa banyak elemen harus terlihat sebelum animasi jalan (0–1) */
  threshold?: number;
  className?: string;
  style?: CSSProperties;
};

export default function Reveal({
  children,
  as: Tag = "div",
  variant = "up",
  delay = 0,
  distance,
  once = false,
  threshold = 0.2,
  className = "",
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold]);

  const mergedStyle = {
    ...style,
    "--reveal-delay": `${delay}ms`,
    ...(distance !== undefined ? { "--reveal-distance": `${distance}px` } : {}),
  } as CSSProperties;

  // Semua tag yang didukung punya props dasar yang sama; cast ke "div" supaya TypeScript tenang
  const Element = Tag as "div";

  return (
    <Element
      ref={ref as RefObject<HTMLDivElement>}
      style={mergedStyle}
      className={`reveal reveal-${variant}${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
    >
      {children}
    </Element>
  );
}
