import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";

const logos = [
  { src: "/images/logos/logo-01.svg", alt: "Partner logo 1", width: 60, height: 32 },
  { src: "/images/logos/logo-02.svg", alt: "Partner logo 2", width: 60, height: 32 },
  { src: "/images/logos/logo-03.svg", alt: "Partner logo 3", width: 60, height: 32 },
  { src: "/images/logos/logo-04.svg", alt: "Partner logo 4", width: 60, height: 32 },
  { src: "/images/logos/logo-05.svg", alt: "Partner logo 5", width: 60, height: 32 },
  { src: "/images/logos/logo-06.svg", alt: "Partner logo 6", width: 60, height: 32 },
  { src: "/images/logos/logo-07.svg", alt: "Partner logo 7", width: 60, height: 32 },
  { src: "/images/logos/logo-08.svg", alt: "Partner logo 8", width: 60, height: 32 },
  { src: "/images/logos/logo-09.svg", alt: "Partner logo 9", width: 60, height: 32 },
  { src: "/images/logos/logo-10.svg", alt: "Partner logo 10", width: 60, height: 32 },
  { src: "/images/logos/logo-11.svg", alt: "Partner logo 11", width: 60, height: 32 },
  { src: "/images/logos/logo-12.png", alt: "Partner logo 12", width: 60, height: 32 },
];

export function StatsLogosSection() {
  return (
    <section
      className="w-full"
      style={{ maxWidth: 1065, margin: "0 auto", padding: "80px 40px" }}
    >
      {/* Heading */}
      <ScrollReveal>
        <h2
          className="font-medium text-black"
          style={{ fontSize: "clamp(36px, 4.5vw, 64px)", lineHeight: 1.1 }}
        >
          Trusted by 50M+ users and leading brands worldwide
        </h2>
      </ScrollReveal>

      {/* Large decorative number */}
      <ScrollReveal delay={0.15}>
        <div className="flex justify-center">
          <span
            className="block text-center font-extrabold select-none"
            style={{
              fontSize: "clamp(140px, 20vw, 280px)",
              color: "#D2D2D4",
              lineHeight: 1,
            }}
          >
            50M
          </span>
        </div>
      </ScrollReveal>

      {/* Description */}
      <ScrollReveal delay={0.2}>
        <p
          className="text-black"
          style={{ fontSize: 16, maxWidth: 500, lineHeight: 1.6 }}
        >
          From solo creators to Fortune 500 teams, NextGen devices power the
          workflows, workouts, and downtime of millions. Join the movement.
        </p>
      </ScrollReveal>

      {/* Logo grid */}
      <div
        className="mt-12 flex flex-wrap items-center justify-center"
        style={{ gap: 24 }}
      >
        {logos.map((logo) => (
          <Image
            key={logo.src}
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="opacity-60 grayscale"
            style={{ width: "auto", height: "auto", maxWidth: 68, maxHeight: 48 }}
          />
        ))}
      </div>
    </section>
  );
}
