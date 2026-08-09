import Image from "next/image";
import { illustrations } from "@/lib/assets";
import { GlowFrame } from "@/components/GlowFrame";
import { Sparkle } from "@/components/Sparkle";

export function FinalCta() {
  return (
    <section id="cta" className="relative overflow-hidden bg-cornsilk">
      <div className="pointer-events-none absolute -right-16 top-0 size-72 rounded-full bg-xanthous/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 size-56 rounded-full bg-carrot/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-24">
        <div className="md:col-span-7">
          <div className="mb-5 flex items-center gap-2 text-carrot">
            <Sparkle className="size-5" />
            <Sparkle className="size-3 opacity-70" />
          </div>
          <h2 className="max-w-3xl font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] tracking-tight text-prussian">
            Tear. Drink. Glow.
          </h2>
          <p className="mt-5 max-w-[42ch] font-sans text-base leading-relaxed text-prussian/75 md:text-lg">
            Start a 14-day botanical ritual that fits a real morning — no
            capsules, no mixing, no fuss.
          </p>
          <a
            href="#range"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-prussian px-7 py-4 font-sans text-sm font-semibold text-off-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-prussian/90 active:scale-[0.98]"
          >
            Shop the range
          </a>
        </div>

        <div className="mx-auto w-full max-w-md md:col-span-5">
          <GlowFrame
            tone="xanthous"
            className="aspect-[4/5] rounded-[1.5rem] p-2.5 md:p-3"
            sparkleClassName="size-5 text-carrot"
          >
            <div className="cta-lady relative h-full w-full overflow-hidden bg-antique">
              <Image
                src={illustrations.careHands}
                alt="Woman enjoying her Daily Glow Co ritual"
                fill
                sizes="(max-width: 768px) 90vw, 400px"
                className="cta-lady-img object-cover object-[50%_20%]"
              />
            </div>
          </GlowFrame>
        </div>
      </div>
    </section>
  );
}
