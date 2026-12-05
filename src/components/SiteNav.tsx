'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Fredoka } from 'next/font/google';
import GooeyNav, { type GooeyNavItem } from './GooeyNav';

const navFont = Fredoka({ subsets: ['latin'], weight: ['500', '600'] });

const items: GooeyNavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Strengths', href: '#strengths' },
  { label: 'Projects', href: '#projects' }
];

const ids = items.map((item) => item.href!.slice(1));

export default function SiteNav() {
  const [active, setActive] = useState(0);
  // Saat scroll akibat klik nav, scroll-spy dikunci supaya pill tidak melompat-lompat
  const lockRef = useRef(false);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (lockRef.current) return;
      const line = window.innerHeight * 0.4;
      let index = 0;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) index = i;
      });
      // Di dasar halaman, aktifkan bagian terakhir
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        index = ids.length - 1;
      }
      setActive(index);
    };

    const onScroll = () => {
      if (lockRef.current) {
        // Perpanjang kunci selama scroll masih berjalan
        if (unlockTimer.current) clearTimeout(unlockTimer.current);
        unlockTimer.current = setTimeout(() => {
          lockRef.current = false;
          update();
        }, 150);
        return;
      }
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      if (unlockTimer.current) clearTimeout(unlockTimer.current);
    };
  }, []);

  const scrollTo = (index: number) => {
    const el = document.getElementById(ids[index]);
    if (!el) return;
    lockRef.current = true;
    if (unlockTimer.current) clearTimeout(unlockTimer.current);
    // Fallback bila tidak ada scroll sama sekali (sudah di posisi)
    unlockTimer.current = setTimeout(() => {
      lockRef.current = false;
    }, 1000);
    setActive(index);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#${ids[index]}`);
  };

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:justify-start sm:px-6 lg:top-6 lg:px-8"
      onClickCapture={(event) => {
        // Ambil alih klik link agar scroll halus & tetap jalan saat item aktif diklik ulang
        const link = (event.target as HTMLElement).closest('a[href^="#"]');
        if (!link) return;
        event.preventDefault();
        const index = ids.indexOf(link.getAttribute('href')!.slice(1));
        if (index !== -1) scrollTo(index);
      }}
    >
      <GooeyNav items={items} activeIndex={active} theme="dark"
        size="lg"
        className={`pointer-events-auto ${navFont.className}`}
        style={
          {
            '--gn-font': 'clamp(15px, 1.5vw, 20px)',
            '--gn-x': 'clamp(12px, 1.6vw, 24px)',
            '--gn-y': 'clamp(8px, 0.9vw, 12px)',
            letterSpacing: '0.01em'
          } as CSSProperties
        }
      />
    </div>
  );
}
