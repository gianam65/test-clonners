import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image?: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Browse & Discover",
    description:
      "Explore our curated collections, compare specs side-by-side, and find the perfect device for your lifestyle.",
    image: "/images/process-01.png",
  },
  {
    number: "02",
    title: "Customize & Order",
    description:
      "Choose your color, storage, and accessories. Checkout is fast, secure, and supports all major payment methods.",
    image: "/images/process-02.png",
  },
  {
    number: "03",
    title: "Unbox & Enjoy",
    description:
      "Free express shipping, premium unboxing experience, and a 2-year warranty on every product — because you deserve peace of mind.",
  },
];

export function ProcessSection() {
  return (
    <section className="w-full bg-white" style={{ padding: "80px 40px" }}>
      <div style={{ maxWidth: 1065, margin: "0 auto" }}>
        {/* Label */}
        <ScrollReveal>
          <p
            className="font-semibold text-black"
            style={{ fontSize: 16, marginBottom: 24 }}
          >
            How it works
          </p>
        </ScrollReveal>

        {/* Heading */}
        <ScrollReveal delay={0.1}>
          <h2
            className="font-medium text-black"
            style={{
              fontSize: "clamp(36px, 4.5vw, 64px)",
              lineHeight: 1.1,
              maxWidth: 900,
              marginBottom: 64,
            }}
          >
            Getting your hands on next-gen tech is easier than you think.
            Three steps to your new favorite device
          </h2>
        </ScrollReveal>

        {/* Steps grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={0.1 * (i + 1)} className="flex flex-col">
              {/* Decorative image or number indicator */}
              {step.image ? (
                <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-100">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              ) : (
                <div className="mb-6 flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-neutral-100">
                  <span
                    className="font-extrabold text-neutral-300"
                    style={{ fontSize: 80 }}
                  >
                    {step.number}
                  </span>
                </div>
              )}

              {/* Step number badge */}
              <span
                className="mb-3 inline-block font-medium text-neutral-400"
                style={{ fontSize: 14 }}
              >
                Step {step.number}
              </span>

              {/* Title */}
              <h3
                className="font-medium text-black"
                style={{ fontSize: 32, lineHeight: 1.2, marginBottom: 12 }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                className="font-normal text-black"
                style={{ fontSize: 16, lineHeight: 1.6 }}
              >
                {step.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
