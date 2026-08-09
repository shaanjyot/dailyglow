"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";

const links = [
  { href: "#story", label: "Story" },
  { href: "#ritual", label: "Ritual" },
  { href: "#range", label: "Shop" },
  { href: "#pillars", label: "Values" },
] as const;

export function Header() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        stuck
          ? "bg-off-white/90 shadow-[0_1px_0_rgba(0,31,51,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-8 md:py-5">
        <a href="#top" className="transition-opacity hover:opacity-80">
          <Logo variant="dark" priority className="h-12 w-auto md:h-14" />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm font-bold tracking-wide text-prussian transition-colors hover:text-prussian/70"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#range"
          className="inline-flex items-center justify-center rounded-full bg-prussian px-4 py-2.5 font-sans text-xs font-bold tracking-wide text-off-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-prussian/90 active:scale-[0.98] md:px-5 md:text-sm"
        >
          Shop the range
        </a>
      </div>
    </header>
  );
}
