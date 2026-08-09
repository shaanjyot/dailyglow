import type { ReactNode } from "react";
import { Sparkle } from "@/components/Sparkle";

type GlowFrameProps = {
  children: ReactNode;
  className?: string;
  /** Background color that shows through the notches / sparkles */
  tone?: "xanthous" | "carrot" | "celtic" | "coral" | "nyanza" | "prussian" | "off-white";
  sparkleClassName?: string;
};

const toneClass: Record<NonNullable<GlowFrameProps["tone"]>, string> = {
  xanthous: "bg-xanthous text-carrot",
  carrot: "bg-carrot text-off-white",
  celtic: "bg-celtic text-off-white",
  coral: "bg-coral-pink text-prussian",
  nyanza: "bg-nyanza text-forest",
  prussian: "bg-prussian text-xanthous",
  "off-white": "bg-off-white text-carrot",
};

/**
 * Brand guidebook image container: concave top/bottom notches + sparkle accents.
 * Uses an SVG mask so photos stay object-cover inside the shaped frame.
 */
export function GlowFrame({
  children,
  className = "",
  tone = "xanthous",
  sparkleClassName = "size-5 md:size-6",
}: GlowFrameProps) {
  return (
    <div className={`relative ${toneClass[tone]} ${className}`}>
      <div className="glow-frame relative h-full w-full overflow-hidden">
        {children}
      </div>
      <Sparkle
        className={`pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 ${sparkleClassName}`}
      />
      <Sparkle
        className={`pointer-events-none absolute bottom-0 left-1/2 z-10 -translate-x-1/2 translate-y-1/2 ${sparkleClassName}`}
      />
    </div>
  );
}
