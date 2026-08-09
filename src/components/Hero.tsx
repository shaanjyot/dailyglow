import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] overflow-hidden bg-off-white"
    >
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[68%_center] sm:object-[72%_center] md:object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src="/brand/intro.mp4" type="video/mp4" />
      </video>

      {/* Readability wash: solid on copy side, clear on the video */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,250,236,0.88)_0%,rgba(255,250,236,0.72)_42%,rgba(255,250,236,0.55)_100%)] md:bg-[linear-gradient(90deg,#FFFAEC_0%,rgba(255,250,236,0.94)_34%,rgba(255,250,236,0.55)_52%,transparent_72%)]" />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[1400px] items-end px-5 pb-14 pt-28 md:items-center md:px-8 md:pb-12 md:pt-24">
        <div className="max-w-xl md:max-w-2xl lg:max-w-[36rem]">
          <p className="animate-rise font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-prussian/70 md:text-xs">
            {hero.eyebrow}
          </p>
          <h1 className="animate-rise reveal-delay-1 mt-4 max-w-5xl font-serif text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[0.98] tracking-tight text-prussian">
            {hero.headline}
          </h1>
          <p className="animate-rise reveal-delay-2 mt-5 max-w-[40ch] font-sans text-base leading-relaxed text-prussian/85 md:text-lg">
            {hero.subheadline}
          </p>
          <div className="animate-rise reveal-delay-3 mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-prussian px-6 py-3.5 font-sans text-sm font-semibold text-off-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-prussian/90 active:scale-[0.98]"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-prussian/30 bg-off-white/85 px-6 py-3.5 font-sans text-sm font-semibold text-prussian backdrop-blur-sm transition-colors duration-300 hover:border-prussian/50 hover:bg-off-white active:scale-[0.98]"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
