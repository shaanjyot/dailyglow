import { brandMedia } from "@/lib/assets";
import { whyPoints } from "@/lib/content";
import { Sparkle } from "@/components/Sparkle";

export function WhyDailyGlow() {
  return (
    <section
      id="why"
      className="relative min-h-[90dvh] overflow-hidden bg-prussian"
    >
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src={brandMedia.storyVideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,31,51,0.55)_0%,rgba(0,31,51,0.35)_40%,rgba(0,31,51,0.72)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,rgba(0,31,51,0.45)_75%)]" />

      <div className="relative z-10 mx-auto flex min-h-[90dvh] w-full max-w-[1400px] flex-col justify-end px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-3xl">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-xanthous">
            Why Daily Glow Co
          </p>
          <h2 className="mt-4 max-w-5xl font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-tight text-off-white">
            Clean ritual. Real botanicals.
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {whyPoints.map((point) => (
            <li
              key={point.title}
              className="rounded-2xl border border-off-white/20 bg-prussian/45 p-5 backdrop-blur-md md:p-6"
            >
              <Sparkle className="size-4 text-xanthous" />
              <h3 className="mt-4 font-sans text-base font-bold tracking-tight text-off-white">
                {point.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-off-white/85">
                {point.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
