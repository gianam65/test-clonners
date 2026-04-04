import { ScrollReveal } from "./ScrollReveal";

interface CategoryItem {
  number: string;
  title: string;
  description: string;
}

const categories: CategoryItem[] = [
  {
    number: "001",
    title: "Wireless Audio",
    description:
      "Immersive sound with active noise cancellation, spatial audio, and up to 60 hours of battery life — engineered for audiophiles and everyday listeners alike.",
  },
  {
    number: "002",
    title: "Smart Watches",
    description:
      "Health monitoring, fitness tracking, and seamless notifications on your wrist. Titanium build, always-on display, 7-day battery.",
  },
  {
    number: "003",
    title: "Laptops & Tablets",
    description:
      "Ultra-thin, powerhouse machines with stunning Retina-class displays, all-day battery, and performance that keeps up with your ambition.",
  },
  {
    number: "004",
    title: "Gaming Gear",
    description:
      "Pro-grade peripherals with sub-1ms latency, mechanical switches, and RGB ecosystems that put you in control of every frame.",
  },
  {
    number: "005",
    title: "Smart Home",
    description:
      "Connected speakers, intelligent lighting, and home hubs that learn your routines — making everyday living effortless and elegant.",
  },
];

export function ServicesSection() {
  return (
    <section
      className="w-full py-20 px-10 max-md:px-6 max-sm:px-4"
      style={{ backgroundColor: "#1C1C1C" }}
    >
      <div className="mx-auto max-w-7xl">
        {categories.map((category, index) => (
          <ScrollReveal key={category.number} delay={0.05 * index}>
            <div
              className={`flex items-start gap-8 py-8 max-md:flex-col max-md:gap-4 ${
                index > 0
                  ? "border-t border-white/15"
                  : ""
              }`}
            >
              {/* Number */}
              <span className="w-20 shrink-0 text-base font-normal text-white">
                {category.number}
              </span>

              {/* Title */}
              <h3
                className="flex-1 font-medium text-white"
                style={{ fontSize: "clamp(32px, 3.5vw, 48px)" }}
              >
                {category.title}
              </h3>

              {/* Description */}
              <p className="max-w-[400px] text-lg font-normal leading-relaxed text-[#A1A1A8] max-md:max-w-none">
                {category.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
