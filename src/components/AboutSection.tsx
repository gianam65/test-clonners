import { ScrollReveal } from "./ScrollReveal";

const stats = [
  {
    number: "50",
    suffix: "M+",
    description:
      "Devices shipped worldwide. From earbuds to laptops, NextGen powers everyday life across 120+ countries.",
  },
  {
    number: "4.9",
    suffix: "★",
    description:
      "Average customer rating. We obsess over every detail so you get products that just work — beautifully.",
  },
  {
    number: "200",
    suffix: "+",
    description:
      "Awards for innovation and design. Recognised by CES, iF Design, and Red Dot year after year.",
  },
];

export function AboutSection() {
  return (
    <section className="relative w-full" style={{ minHeight: "220vh" }}>
      {/* Top content block — scrolls normally, sits above sticky panel */}
      <div className="relative z-2 bg-white px-5 py-20 md:px-10">
        {/* About us label */}
        <ScrollReveal>
          <p className="mb-6 text-base font-semibold text-black">About NextGen</p>
        </ScrollReveal>

        {/* Main heading */}
        <ScrollReveal delay={0.1}>
          <h2
            className="mb-15 max-w-[1000px] font-medium leading-[1.1] text-black"
            style={{ fontSize: "clamp(36px, 4.5vw, 64px)" }}
          >
            We believe technology should empower everyone — seamless, intuitive,
            and breathtakingly beautiful.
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
          From concept to palm — we engineer products that blur the line
          between art and technology, where every material is chosen with
          purpose and every feature exists to delight.
        </p>
      </div>
    </section>
  );
}
