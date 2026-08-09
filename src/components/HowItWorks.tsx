"use client";

import { useEffect, useState } from "react";
import { howItWorks } from "@/lib/content";

export function HowItWorks() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % howItWorks.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="ritual" className="bg-off-white">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-prussian/55">
              How it works
            </p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl tracking-tight text-prussian md:text-5xl">
              One tear. One sip. One glow.
            </h2>
          </div>
          <p className="max-w-[42ch] font-sans text-base leading-relaxed text-prussian/70 lg:col-span-5 lg:col-start-8">
            All products: liquid sachet format · 14 × 20mL per box · sugar free ·
            vegetarian · Product of Australia.
          </p>
        </div>

        {/* Desktop: horizontal animated flow */}
        <div className="relative mt-16 hidden lg:block">
          <div
            className="ritual-track absolute top-[2.15rem] left-[8%] right-[8%] h-px bg-prussian/12"
            aria-hidden
          />
          <div
            className="ritual-progress absolute top-[2.15rem] left-[8%] h-px bg-carrot transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              width: `${(active / (howItWorks.length - 1)) * 84}%`,
            }}
            aria-hidden
          />

          <ol className="grid grid-cols-3 gap-8">
            {howItWorks.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.step}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="group w-full text-left"
                    aria-current={on ? "step" : undefined}
                  >
                    <span
                      className={`relative z-10 mx-auto flex size-[4.3rem] items-center justify-center rounded-full border-2 font-serif text-2xl tracking-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        on
                          ? "scale-105 border-carrot bg-carrot text-prussian shadow-[0_12px_28px_-12px_rgba(246,147,44,0.55)]"
                          : "border-prussian/15 bg-off-white text-prussian/45 group-hover:border-prussian/35"
                      }`}
                    >
                      {item.step}
                    </span>
                    <div
                      className={`mt-8 transition-opacity duration-500 ${
                        on ? "opacity-100" : "opacity-55"
                      }`}
                    >
                      <h3 className="font-sans text-xl font-semibold tracking-tight text-prussian">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-[36ch] font-sans text-base leading-relaxed text-prussian/70">
                        {item.body}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile: vertical flow */}
        <ol className="relative mt-14 space-y-0 lg:hidden">
          <div
            className="absolute top-4 bottom-4 left-[1.35rem] w-px bg-prussian/12"
            aria-hidden
          />
          <div
            className="absolute top-4 left-[1.35rem] w-px bg-carrot transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              height: `calc(${(active / (howItWorks.length - 1)) * 100}% - 1rem)`,
            }}
            aria-hidden
          />
          {howItWorks.map((item, i) => {
            const on = i === active;
            return (
              <li key={item.step} className="relative pl-14 py-5">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="w-full text-left"
                  aria-current={on ? "step" : undefined}
                >
                  <span
                    className={`absolute left-0 top-6 flex size-[2.7rem] items-center justify-center rounded-full border-2 font-serif text-sm transition-all duration-500 ${
                      on
                        ? "border-carrot bg-carrot text-prussian"
                        : "border-prussian/15 bg-off-white text-prussian/45"
                    }`}
                  >
                    {item.step}
                  </span>
                  <h3 className="font-sans text-lg font-semibold tracking-tight text-prussian">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 font-sans text-base leading-relaxed text-prussian/70 transition-opacity duration-500 ${
                      on ? "opacity-100" : "opacity-60"
                    }`}
                  >
                    {item.body}
                  </p>
                </button>
              </li>
            );
          })}
        </ol>

        <p className="mt-14 max-w-2xl font-sans text-sm leading-relaxed text-prussian/55">
          Tear · Drink · Glow — the whole ritual takes under a minute. Pick your
          blend below and make it yours.
        </p>
      </div>
    </section>
  );
}
