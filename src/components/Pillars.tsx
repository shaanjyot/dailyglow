import Image from "next/image";
import { pillars } from "@/lib/content";

export function Pillars() {
  return (
    <section id="pillars" aria-labelledby="pillars-heading">
      <h2 id="pillars-heading" className="sr-only">
        Brand outlook — Botanical Remedy, Halal-Conscious, Australian Made
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {pillars.map((pillar, index) => (
          <article
            key={pillar.title}
            className={`group relative min-h-[520px] overflow-hidden md:min-h-[78vh] lg:min-h-[90vh] ${
              index > 0 ? "border-t border-off-white md:border-t-0 md:border-l" : ""
            }`}
          >
            <Image
              src={pillar.image}
              alt={pillar.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Soft dark wash — matches Brand Outlook readability without flattening the photo */}
            <div className="absolute inset-0 z-10 bg-prussian/45 transition-colors duration-500 group-hover:bg-prussian/50" />

            <div className="absolute inset-0 z-20 flex items-center px-8 py-16 md:px-10 lg:px-12">
              <div className="w-full max-w-[20rem] text-left">
                <h3 className="font-serif text-[clamp(2.5rem,3.6vw,3.75rem)] leading-[1.02] tracking-tight text-white">
                  {pillar.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
                <p className="mt-6 font-sans text-[15px] font-normal leading-[1.55] text-white md:text-base">
                  {pillar.body}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
