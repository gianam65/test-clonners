import { ScrollReveal } from "./ScrollReveal";

interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

const services: ServiceItem[] = [
  {
    number: "001",
    title: "Website Design",
    description:
      "We craft visually stunning, user-friendly websites that captivate and engage, ensuring every click feels seamless and intuitive.",
  },
  {
    number: "002",
    title: "Framer Development",
    description:
      "Bringing designs to life with smooth animations, high-performance interactions, and a pixel-perfect experience",
  },
  {
    number: "003",
    title: "Digital Product Design",
    description:
      "From apps to dashboards, we design digital experiences that are not just beautiful but also functional, intuitive, and user-focused.",
  },
  {
    number: "004",
    title: "Branding & Strategy",
    description:
      "We build brands that resonate—crafting identities, strategies, and visual languages that make your business unforgettable.",
  },
  {
    number: "005",
    title: "Motion & Graphics",
    description:
      "Dynamic animations and stunning visuals that bring your brand to life, creating experiences that move, engage, and inspire.",
  },
];

export function ServicesSection() {
  return (
    <section
      className="w-full py-20 px-10 max-md:px-6 max-sm:px-4"
      style={{ backgroundColor: "#1C1C1C" }}
    >
      <div className="mx-auto max-w-7xl">
        {services.map((service, index) => (
          <ScrollReveal key={service.number} delay={0.05 * index}>
            <div
              className={`flex items-start gap-8 py-8 max-md:flex-col max-md:gap-4 ${
                index > 0
                  ? "border-t border-white/15"
                  : ""
              }`}
            >
              {/* Number */}
              <span className="w-20 shrink-0 text-base font-normal text-white">
                {service.number}
              </span>

              {/* Title */}
              <h3
                className="flex-1 font-medium text-white"
                style={{ fontSize: "clamp(32px, 3.5vw, 48px)" }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p className="max-w-[400px] text-lg font-normal leading-relaxed text-[#A1A1A8] max-md:max-w-none">
                {service.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
