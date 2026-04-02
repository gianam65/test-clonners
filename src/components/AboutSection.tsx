import { ScrollReveal } from "./ScrollReveal";

const stats = [
  {
    number: "98",
    suffix: "%",
    description:
      "Projects that leave a lasting impression. We don't just design; we create experiences that stick",
  },
  {
    number: "7",
    suffix: "D",
    description:
      "The time it takes to craft a bold, unforgettable brand identity. Fast, but never rushed — intentional, refined, impactful.",
  },
  {
    number: "100",
    suffix: "+",
    description:
      "Brands transformed with stunning visuals and seamless digital experiences. Yours could be next!",
  },
];

export function AboutSection() {
  return (
    <section className="relative w-full" style={{ minHeight: "220vh" }}>
      {/* Top content block — scrolls normally, sits above sticky panel */}
      <div className="relative z-2 bg-white px-5 py-20 md:px-10">
        {/* About us label */}
        <ScrollReveal>
          <p className="mb-6 text-base font-semibold text-black">About us</p>
        </ScrollReveal>

        {/* Main heading */}
        <ScrollReveal delay={0.1}>
          <h2
            className="mb-15 max-w-[1000px] font-medium leading-[1.1] text-black"
            style={{ fontSize: "clamp(36px, 4.5vw, 64px)" }}
          >
            We believe in pushing boundaries, breaking the ordinary, and turning
            ideas into stunning digital masterpieces.
          </h2>
        </ScrollReveal>

        {/* Stats row */}
        <div className="flex flex-col gap-10 md:flex-row">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.suffix} delay={0.1 * (i + 1)} className="flex-1">
              <p
                className="font-semibold text-black"
                style={{ fontSize: "clamp(60px, 8vw, 110px)" }}
              >
                {stat.number}
                <span>{stat.suffix}</span>
              </p>
              <p className="text-base font-normal" style={{ color: "#3A3A40" }}>
                {stat.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Sticky dark reveal panel — sits behind the scrolling content */}
      <div className="sticky top-0 z-1 flex h-screen w-full items-center justify-center bg-[#1C1C1C] p-5 md:p-20">
        <p
          className="max-w-[1100px] font-medium leading-[1.15] text-white"
          style={{ fontSize: "clamp(32px, 4.5vw, 64px)" }}
        >
          We turn ideas into bold digital experiences—where every detail sparks
          emotion, every design tells a story, and every interaction leaves a
          lasting impression. This is creativity without limits.
        </p>
      </div>
    </section>
  );
}
