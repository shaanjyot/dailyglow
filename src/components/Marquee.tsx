import { marqueeItems } from "@/lib/content";

export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-label="Brand phrases"
      className="overflow-hidden border-b border-prussian/10 bg-xanthous/35 py-4"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-6 font-sans text-sm font-semibold tracking-[0.14em] text-prussian uppercase md:mx-10 md:text-base"
          >
            {item}
            <span className="mx-6 text-prussian/30 md:mx-10" aria-hidden>
              /
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
