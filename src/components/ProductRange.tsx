"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { products } from "@/lib/content";

/** Lifestyle plates lack alpha — cover the bubble so edges never show. */
const COVER_IDS = new Set(["daily-tumies"]);

export function ProductRange() {
  const [activeId, setActiveId] = useState(products[0].id);
  const product = products.find((p) => p.id === activeId) ?? products[0];
  const tablistId = useId();
  const cover = COVER_IDS.has(product.id);

  return (
    <section id="range" className="bg-prussian text-off-white">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-off-white/50">
              Product range
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-off-white md:text-5xl">
              Five needs. Five blends.
            </h2>
          </div>
          <p className="max-w-[36ch] font-sans text-base leading-relaxed text-off-white/65">
            Tap a tab to explore ingredients, flavour, pricing and how to use.
            Every box is a 14-day liquid ritual.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Product categories"
          id={tablistId}
          className="mt-12 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p) => {
            const selected = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                aria-controls={`panel-${p.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(p.id)}
                className={`shrink-0 rounded-full border px-4 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] md:px-5 md:text-[13px] ${
                  selected
                    ? "border-transparent shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)]"
                    : "border-off-white/15 bg-white/5 text-off-white/60 hover:border-off-white/30 hover:text-off-white"
                }`}
                style={
                  selected
                    ? { backgroundColor: p.pastel, color: p.accent }
                    : undefined
                }
              >
                {p.category}
              </button>
            );
          })}
        </div>

        <div
          key={product.id}
          role="tabpanel"
          id={`panel-${product.id}`}
          aria-labelledby={`tab-${product.id}`}
          className="product-panel-enter mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10"
        >
          <div className="relative flex justify-center lg:col-span-5 lg:justify-start">
            <div className="teardrop-float relative">
              <div
                className="teardrop relative aspect-[4/5] w-[min(100%,340px)] overflow-hidden md:w-[380px]"
                style={{ backgroundColor: product.pastel }}
              >
                <Image
                  src={product.image}
                  alt={`${product.name} product`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 380px"
                  className={
                    cover
                      ? "object-cover object-center scale-110"
                      : "object-contain object-center scale-[1.28] p-[2%] md:scale-[1.32] md:p-[3%]"
                  }
                  priority
                />
              </div>
              <span
                className="pointer-events-none absolute -bottom-1 right-[10%] size-14 rounded-full opacity-50 md:size-16"
                style={{ backgroundColor: product.accent }}
                aria-hidden
              />
              <span
                className="pointer-events-none absolute top-[6%] -right-2 size-7 rounded-full opacity-40 md:size-9"
                style={{ backgroundColor: product.accent }}
                aria-hidden
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p
              className="font-sans text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: product.pastel }}
            >
              {product.category}
            </p>
            <h3 className="mt-3 font-serif text-4xl tracking-tight text-off-white md:text-5xl">
              {product.name}
            </h3>
            <p className="mt-2 font-sans text-lg font-medium text-off-white/85">
              {product.tagline}
            </p>
            <p className="mt-5 max-w-[54ch] font-sans text-base leading-relaxed text-off-white/65">
              {product.description}
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-off-white/12 py-6 sm:grid-cols-2">
              <Meta label="Key ingredients" value={product.ingredients} />
              <Meta label="Flavour" value={product.flavour} />
              <Meta label="Format" value={product.format} />
              <Meta label="Diet" value={product.diet} />
            </dl>

            <div className="mt-6 flex flex-wrap items-end gap-4">
              <div>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-off-white/45">
                  RRP
                </p>
                <p
                  className="mt-1 font-serif text-4xl tracking-tight md:text-5xl"
                  style={{ color: product.pastel }}
                >
                  {product.price}
                </p>
              </div>
              <a
                href="#cta"
                className="inline-flex items-center justify-center rounded-full bg-off-white px-7 py-3.5 font-sans text-sm font-semibold text-prussian transition-transform duration-200 hover:bg-xanthous active:scale-[0.98]"
              >
                Shop {product.name}
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-off-white/45">
                  Key benefits
                </h4>
                <ul className="mt-4 space-y-3">
                  {product.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex gap-3 font-sans text-sm leading-relaxed text-off-white/75 md:text-base"
                    >
                      <span
                        className="mt-2 inline-block size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: product.pastel }}
                        aria-hidden
                      />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-off-white/45">
                  How to use
                </h4>
                <p className="mt-4 max-w-[36ch] font-sans text-sm leading-relaxed text-off-white/70 md:text-base">
                  {product.howToUse}
                </p>
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {products.map((p) => {
            const miniCover = COVER_IDS.has(p.id);
            return (
              <li key={`mini-${p.id}`} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  className={`group w-full max-w-[140px] text-center transition-opacity duration-300 ${
                    p.id === activeId
                      ? "opacity-100"
                      : "opacity-45 hover:opacity-85"
                  }`}
                  aria-label={`View ${p.name}`}
                >
                  <span
                    className="teardrop teardrop-float-soft relative mx-auto block aspect-[4/5] w-full overflow-hidden"
                    style={{ backgroundColor: p.pastel }}
                  >
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="140px"
                      className={
                        miniCover
                          ? "object-cover object-center scale-110 transition-transform duration-500 group-hover:scale-[1.15]"
                          : "object-contain object-center scale-[1.35] p-[2%] transition-transform duration-500 group-hover:scale-[1.42]"
                      }
                      aria-hidden
                    />
                  </span>
                  <span className="mt-3 block font-sans text-xs font-semibold tracking-tight text-off-white">
                    {p.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-off-white/40">
        {label}
      </dt>
      <dd className="mt-1.5 font-sans text-sm leading-snug text-off-white/90 md:text-base">
        {value}
      </dd>
    </div>
  );
}
