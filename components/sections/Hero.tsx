import ProgrammeChooser from "@/components/sections/ProgrammeChooser";
import HeroVideo from "@/components/sections/HeroVideo";

const HERO_VIDEO = "/videos/hero-ic-committee.mp4";
const HERO_POSTER = "/videos/hero-ic-committee.jpg";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative border-b border-gray-200 overflow-hidden scroll-mt-24 bg-white text-black"
    >
      <link rel="preload" as="image" href={HERO_POSTER} fetchPriority="high" />
      <link rel="preload" as="video" href={HERO_VIDEO} type="video/mp4" fetchPriority="high" />

      <div className="grid lg:grid-cols-2">
        <div className="relative flex items-center pt-28 pb-16 lg:pb-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div aria-hidden className="pointer-events-none absolute left-0 top-28 bottom-16 lg:bottom-20 w-1 bg-black" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 max-w-2xl relative">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500 mb-4">Three programmes</p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-4 text-balance">
              Six, twelve, or forty-eight weeks.
            </h1>
            <p className="text-base sm:text-lg text-gray-800 leading-relaxed mb-8 max-w-xl">
              Select one. A student or someone early in their career starts at six weeks. The other two are the longer
              desks.
            </p>
            <ProgrammeChooser />
          </div>
        </div>

        <div className="relative min-h-[42vh] lg:min-h-full border-t lg:border-t-0 lg:border-l border-gray-200">
          <HeroVideo
            src={HERO_VIDEO}
            poster={HERO_POSTER}
            label="Investment committee reviewing charts and papers around a boardroom table"
          />
        </div>
      </div>
    </section>
  );
}

