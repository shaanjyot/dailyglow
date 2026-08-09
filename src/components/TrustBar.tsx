import { trustBadges } from "@/lib/content";
import { Sparkle } from "@/components/Sparkle";

export function TrustBar() {
  return (
    <section
      aria-label="Trust signals"
      className="border-y border-prussian/10 bg-off-white"
    >
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 md:justify-between md:px-8 md:py-6">
        {trustBadges.map((badge, i) => (
          <div
            key={badge}
            className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-prussian/70 md:text-[11px]"
          >
            {i > 0 ? (
              <Sparkle className="hidden size-2.5 text-carrot md:block" />
            ) : null}
            <span>{badge}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
