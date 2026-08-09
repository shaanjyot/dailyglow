import Image from "next/image";
import { logos } from "@/lib/assets";

type LogoProps = {
  variant?: "dark" | "light" | "horizontal";
  className?: string;
  priority?: boolean;
};

const sources = {
  dark: { src: logos.main, width: 140, height: 96 },
  light: { src: logos.light, width: 140, height: 100 },
  horizontal: { src: logos.horizontal, width: 180, height: 57 },
} as const;

export function Logo({
  variant = "dark",
  className = "",
  priority = false,
}: LogoProps) {
  const { src, width, height } = sources[variant];

  return (
    <Image
      src={src}
      alt="Daily Glow Co"
      width={width}
      height={height}
      priority={priority}
      className={`h-auto w-auto ${className}`}
    />
  );
}
