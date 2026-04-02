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
    title: "Meet us online",
    description:
      "Let\u2019s connect! Share your vision, ideas, and goals with us, and we\u2019ll explore how we can bring them to life.",
    image: "/images/process-01.png",
  },
  {
    number: "02",
    title: "Free estimation",
    description:
      "We\u2019ll outline the scope, timeline, and investment needed to turn your ideas into stunning digital experiences",
    image: "/images/process-02.png",
  },
  {
    number: "03",
    title: "Work together",
    description:
      "Once we\u2019re aligned, we dive in\u2014crafting, refining, and building something extraordinary, together",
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
            Our process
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
            Great design isn&apos;t just made&mdash; it&apos;s built step by step.
            Your journey to digital success starts here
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
