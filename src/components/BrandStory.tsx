import Image from "next/image";
import { brandStory, visionPanels } from "@/lib/content";
import { GlowFrame } from "@/components/GlowFrame";
import { Logo } from "@/components/Logo";
import { Sparkle } from "@/components/Sparkle";

const [girlboss, ritual, featuredGirl, ...rowTwoTiles] = visionPanels;

type CampaignCardProps = {
  title: string;
  support: string;
  image: string;
  imageAlt: string;
  frame: "coral" | "carrot";
  className?: string;
};

function CampaignCard({
  title,
  support,
  image,
  imageAlt,
  frame,
  className = "",
}: CampaignCardProps) {
  const frameClass = frame === "coral" ? "bg-coral-pink" : "bg-carrot";

  return (
    <article
      className={`relative overflow-hidden rounded-[2rem] p-3 md:p-4 ${frameClass} ${className}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] md:aspect-[5/4]">
        <div
          className={`absolute left-1/2 top-0 z-10 h-8 w-16 -translate-x-1/2 rounded-b-full md:h-10 md:w-20 ${frameClass}`}
        />
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
        />
        <div className="absolute bottom-4 left-4 z-10 max-w-[16rem] rounded-[1.25rem] bg-antique p-5 shadow-[0_16px_40px_-20px_rgba(0,31,51,0.35)] md:bottom-6 md:left-6 md:max-w-[18rem] md:p-6">
          <h3 className="font-serif text-2xl leading-tight tracking-tight text-prussian md:text-[1.75rem]">
            {title}
          </h3>
          <p className="mt-2 font-sans text-sm text-prussian/70">{support}</p>
        </div>
        <Sparkle className="absolute bottom-28 right-[42%] z-20 size-5 text-antique md:bottom-32 md:right-[38%] md:size-6" />
      </div>
    </article>
  );
}

/** Brand Vision arch — sits above ProductRange */
export function BrandStory() {
  return (
    <section id={brandStory.id} className="overflow-hidden bg-off-white">
      <div className="relative min-h-[72dvh] overflow-hidden bg-off-white md:min-h-[80dvh]">
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[48%] bg-nyanza brand-vision-arch lg:block" />
        <div className="absolute inset-y-0 left-0 w-full bg-nyanza lg:hidden" />

        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-32">
          <div className="relative lg:col-span-5">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-prussian/50">
              Brand vision
            </p>
            <h2 className="mt-6 max-w-[12ch] font-serif text-[clamp(2.5rem,4.2vw,3.85rem)] leading-[1.08] tracking-tight text-prussian">
              {brandStory.standFor}
            </h2>
          </div>

          <div className="relative rounded-[2rem] bg-off-white px-1 py-2 lg:col-span-6 lg:col-start-7 lg:rounded-none lg:bg-transparent lg:px-0 lg:py-0">
            <h3 className="max-w-[18ch] font-sans text-2xl font-bold tracking-tight text-prussian md:text-3xl">
              {brandStory.vision}
            </h3>
            <div className="mt-6 space-y-4">
              {brandStory.visionBody.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="max-w-[48ch] font-sans text-base leading-relaxed text-prussian/75 md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 flex items-end justify-between gap-6">
              <div className="flex items-center gap-2">
                <Sparkle className="size-5 text-forest/70" />
                <Sparkle className="size-3 text-forest/50" />
              </div>
              <Logo variant="dark" className="h-10 w-auto md:h-12" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Our Vision campaign grid — lives with ProductRange in the page flow */
export function OurVision() {
  return (
    <section id="vision" className="bg-xanthous">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <div className="mb-12 max-w-2xl md:mb-16">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-prussian/55">
            Our vision
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.05] tracking-tight text-prussian">
            Stories of everyday glow
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <CampaignCard
            title={girlboss.title}
            support={girlboss.support}
            image={girlboss.image}
            imageAlt={girlboss.imageAlt}
            frame="coral"
            className="lg:col-span-7"
          />

          <article className="group lg:col-span-5">
            <GlowFrame
              tone="nyanza"
              className="h-full min-h-[360px] rounded-[1.5rem] p-2.5 md:min-h-[420px]"
              sparkleClassName="size-4 text-forest"
            >
              <div className="relative h-full w-full min-h-[340px] md:min-h-[400px]">
                <Image
                  src={featuredGirl.image}
                  alt={featuredGirl.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute bottom-4 left-4 z-10 max-w-[15rem] rounded-[1.25rem] bg-antique/95 p-5 md:bottom-6 md:left-6">
                  <h3 className="font-serif text-xl leading-tight tracking-tight text-prussian md:text-2xl">
                    {featuredGirl.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm text-prussian/70">
                    {featuredGirl.support}
                  </p>
                </div>
              </div>
            </GlowFrame>
          </article>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <CampaignCard
            title={ritual.title}
            support={ritual.support}
            image={ritual.image}
            imageAlt={ritual.imageAlt}
            frame="carrot"
            className="lg:col-span-7"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
            {rowTwoTiles.map((panel, index) => (
              <article key={panel.title} className="group">
                <GlowFrame
                  tone={index === 0 ? "off-white" : "coral"}
                  className="aspect-[4/3] rounded-[1.5rem] p-2.5 lg:aspect-[16/11]"
                  sparkleClassName="size-4 text-carrot"
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={panel.image}
                      alt={panel.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute bottom-3 left-3 z-10 max-w-[14rem] rounded-2xl bg-antique/95 p-4">
                      <h3 className="font-serif text-lg leading-tight tracking-tight text-prussian md:text-xl">
                        {panel.title}
                      </h3>
                      <p className="mt-1.5 font-sans text-xs leading-relaxed text-prussian/70 md:text-sm">
                        {panel.support}
                      </p>
                    </div>
                  </div>
                </GlowFrame>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
