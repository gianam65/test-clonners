"use client";

import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
}

const projects: Project[] = [
  {
    title: "Zyver",
    category: "Motion and Graphics",
    description:
      "A vibrant motion and graphics project for a next-gen audio brand, turning sound into visual storytelling.",
    image: "/images/project-zyver.png",
  },
  {
    title: "Lysten",
    category: "Motion and Graphics / Branding and Strategy",
    description: "",
    image: "/images/project-lysten.png",
  },
  {
    title: "Nexura",
    category: "Website Design / Branding and Strategy",
    description: "",
    image: "/images/project-nexura.png",
  },
  {
    title: "VividFrame",
    category: "Branding and Strategy / Website Design",
    description: "",
    image: "/images/project-vividframe.png",
  },
  {
    title: "Entuitive",
    category: "Framer Development / Motion and Graphics",
    description: "",
    image: "/images/project-entuitive.png",
  },
];

// Animation start values (off-screen bottom-right, small, rotated)
const START_X = 755;
const START_Y = 960;
const START_SCALE = 0.6;
const START_ROTATE = -20;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // Progress per image (index 1-4 only, index 0 is always fully visible)
  const [progresses, setProgresses] = useState<number[]>(() =>
    projects.map(() => 0)
  );

  const handleScroll = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const scrolled = -rect.top;
    const totalScroll = section.offsetHeight - vh;
    // First project is always visible — only 4 transitions for projects 1-4
    // Give more scroll distance per transition for slower animation
    const transitionCount = projects.length - 1;
    const sliceSize = totalScroll / transitionCount;

    const newProgresses = projects.map((_, i) => {
      if (i === 0) return 1; // First image always fully visible
      // Project i starts animating after (i-1) slices
      const sliceStart = (i - 1) * sliceSize;
      const sliceEnd = i * sliceSize;
      const raw = (scrolled - sliceStart) / (sliceEnd - sliceStart);
      return clamp(raw, 0, 1);
    });

    setProgresses(newProgresses);

    // Active = last project with progress >= 0.5
    let newActive = 0;
    for (let i = projects.length - 1; i >= 1; i--) {
      if (newProgresses[i] >= 0.5) {
        newActive = i;
        break;
      }
    }
    setActiveIndex(newActive);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const active = projects[activeIndex];

  return (
    <section ref={sectionRef} className="relative w-full bg-[#1C1C1C]">
      {/* Sticky showcase */}
      <div className="sticky top-0 z-10 h-screen w-full overflow-hidden">
        {/* Slides — each contains image + text, moving together */}
        {projects.map((project, i) => {
          const p = progresses[i];
          const isFirst = i === 0;

          // First slide: always in place. Others: scroll-driven diagonal slide.
          const x = isFirst ? 0 : lerp(START_X, 0, p);
          const y = isFirst ? 0 : lerp(START_Y, 0, p);
          const s = isFirst ? 1 : lerp(START_SCALE, 1, p);
          const r = isFirst ? 0 : lerp(START_ROTATE, 0, p);

          return (
            <div
              key={project.title}
              className="absolute inset-0 will-change-transform"
              style={{
                transform: isFirst
                  ? "none"
                  : `translate(${x}px, ${y}px) scale(${s}) rotate(${r}deg)`,
                zIndex: i + 1,
              }}
            >
              {/* Background image */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="100vw"
                priority={isFirst}
              />

              {/* Dark overlay per slide */}
              <div className="absolute inset-0 bg-black/25" />

              {/* Text content inside slide — moves with image */}
              <div
                className="relative flex h-full flex-col"
                style={{
                  padding: "80px 32px 40px",
                  // Counter-rotate text so it stays readable during slide animation
                  transform: isFirst ? "none" : `rotate(${-r}deg)`,
                  transformOrigin: "center center",
                }}
              >
                <div className="flex-1" />

                {/* Bottom: title + info */}
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  <h1
                    className="font-medium leading-[1] text-white"
                    style={{ fontSize: "clamp(60px, 10vw, 150px)" }}
                  >
                    {project.title}
                  </h1>

                  <div className="flex max-w-[430px] flex-col gap-2">
                    {project.description && (
                      <p className="text-[16px] font-normal leading-relaxed text-white">
                        {project.description}
                      </p>
                    )}

                    <p className="text-[16px] font-normal text-white">
                      {project.category}
                    </p>

                    <a
                      href="#"
                      className="mt-2 inline-flex w-fit items-center gap-2 text-[16px] font-semibold text-white transition-colors duration-300 hover:bg-white/10"
                      style={{ padding: "8px 24px", borderRadius: 64 }}
                    >
                      View Project
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Label + dots overlay — stays fixed, above all slides */}
        <div
          className="absolute left-0 top-0 flex flex-col justify-center"
          style={{ zIndex: projects.length + 2, padding: "80px 32px", height: "100%" }}
        >
          <p className="mb-4 text-[16px] font-semibold text-white">
            Selected work
          </p>
          <div className="flex flex-row gap-2.5">
            {projects.map((_, i) => {
              const isActive = i === activeIndex;
              return (
                <div
                  key={i}
                  className="flex items-center justify-center rounded-full text-[14px] font-semibold"
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor: "rgba(0, 0, 0, 0.25)",
                    backdropFilter: "blur(15px)",
                    WebkitBackdropFilter: "blur(15px)",
                    border: isActive ? "1.5px solid rgba(255,255,255,0.9)" : "1.5px solid transparent",
                    color: isActive ? "#fff" : "rgba(255,255,255,0.4)",
                    transition: "border 0.3s ease, color 0.3s ease",
                  }}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll spacers — 150vh each for slower animation */}
      {projects.map((project) => (
        <div
          key={project.title}
          style={{ height: "150vh" }}
          aria-hidden="true"
        />
      ))}
    </section>
  );
}
