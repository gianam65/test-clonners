import Image from "next/image";

const TICKER_ITEMS = [
  "Helping with",
  "Website Design",
  "Framer Development",
  "Product Design",
  "Branding and Strategy",
  "Motion and Graphics",
];

export function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center">
      {/* Background image */}
      <Image
        src="/images/hero-portrait.jpeg"
        alt=""
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col justify-between w-full h-full px-6 py-8 md:px-10 md:py-10">
        {/* Large heading text — top area */}
        <div className="flex flex-col gap-0 pt-16 md:pt-24">
          <h1
            className="font-semibold uppercase leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: "clamp(80px, 12vw, 175px)", color: "#E33817" }}
          >
            NESTIVE
          </h1>
          <h1
            className="font-semibold uppercase leading-[0.9] tracking-[-0.03em] ml-[5vw] md:ml-[10vw]"
            style={{ fontSize: "clamp(80px, 12vw, 175px)", color: "#E33817" }}
          >
            STUDIO.@20
          </h1>
        </div>

        {/* Bottom area */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between mb-16">
          {/* Bottom-left: show reel + handle */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="text-white text-base">&#9654;</span>
              <span className="text-white text-base font-medium">
                Show reel
              </span>
            </div>
            <span className="text-white text-base font-semibold">
              @nestive.studio
            </span>
          </div>

          {/* Bottom-right: description */}
          <p
            className="text-white font-medium leading-[1.2] max-w-[500px] md:text-right"
            style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}
          >
            At Nestive, we craft bold visuals and unforgettable experiences.
            Design that stands out, creativity that flows&mdash; let&apos;s
            bring your brand to life!
          </p>
        </div>
      </div>

      {/* Bottom ticker/marquee */}
      <div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden py-3">
        <div className="flex w-max animate-[ticker_20s_linear_infinite]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
            <span
              key={index}
              className="shrink-0 mx-1.5 inline-block rounded-full bg-white/15 px-4 py-2 text-base font-semibold text-white whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
