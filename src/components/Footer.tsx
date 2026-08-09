import { Logo } from "@/components/Logo";
import { site } from "@/lib/content";

const links = [
  { href: "#story", label: "Story" },
  { href: "#ritual", label: "Ritual" },
  { href: "#range", label: "Shop" },
  { href: "#pillars", label: "Values" },
] as const;

export function Footer() {
  return (
    <footer className="shrink-0 border-t border-prussian/10 bg-off-white">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8 md:py-9">
        <a href="#top" className="shrink-0 transition-opacity hover:opacity-80">
          <Logo variant="dark" className="h-11 w-auto md:h-12" />
        </a>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-center"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm font-bold tracking-wide text-prussian transition-colors hover:text-prussian/70"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#range"
          className="inline-flex w-fit items-center justify-center rounded-full bg-prussian px-5 py-2.5 font-sans text-sm font-bold tracking-wide text-off-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-prussian/90 active:scale-[0.98]"
        >
          Shop the range
        </a>
      </div>

      <div className="border-t border-prussian/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="font-sans text-xs text-prussian/55">
            © {site.year} Daily Glow Co. Product of Australia.
          </p>
          <p className="max-w-[60ch] font-sans text-[11px] leading-relaxed text-prussian/45">
            {site.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
