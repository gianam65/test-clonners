import Image from "next/image";
import Link from "next/link";

const navColumns = [
  {
    title: "Pages",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Works", href: "/works" },
    ],
  },
  {
    title: "Socials",
    links: [
      { label: "Twitter/X", href: "https://twitter.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Behance", href: "https://behance.net" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

export function FooterSection() {
  return (
    <footer className="w-full bg-black text-white" style={{ padding: "80px 40px" }}>
      <div style={{ maxWidth: 1065, margin: "0 auto" }}>
        {/* CTA area */}
        <div className="mb-16">
          <h2
            className="font-medium text-white"
            style={{
              fontSize: "clamp(48px, 6vw, 80px)",
              lineHeight: 1.05,
              marginBottom: 40,
            }}
          >
            Have a project in mind?
            <br />
            Let&apos;s talk.
          </h2>

          <Link
            href="/contact"
            className="inline-block rounded-full bg-white font-semibold text-black transition-colors duration-300 hover:bg-[#E33817] hover:text-white"
            style={{ padding: "12px 32px", fontSize: 16 }}
          >
            Book a call
          </Link>
        </div>

        {/* Team description */}
        <p
          className="mb-16"
          style={{ fontSize: 16, color: "#A1A1A8", maxWidth: 500, lineHeight: 1.6 }}
        >
          We&apos;re a team of passionate designers and developers dedicated to
          crafting exceptional digital experiences that drive results and inspire
          audiences worldwide.
        </p>

        {/* Navigation grid */}
        <div className="mb-16 grid grid-cols-2 gap-10 sm:grid-cols-3 md:grid-cols-4">
          {navColumns.map((column) => (
            <div key={column.title}>
              <p
                className="mb-4 font-semibold text-white"
                style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "0.05em" }}
              >
                {column.title}
              </p>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white transition-opacity duration-200 hover:opacity-70"
                      style={{ fontSize: 16 }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col items-start justify-between gap-4 pt-8 sm:flex-row sm:items-center"
          style={{ borderTop: "1px solid rgba(255, 255, 255, 0.15)" }}
        >
          <Link href="/">
            <Image
              src="/images/nestive-logo.svg"
              alt="Nestive Studio"
              width={120}
              height={32}
              style={{ width: "auto", height: 32 }}
            />
          </Link>
          <p style={{ fontSize: 14, color: "#A1A1A8" }}>
            &copy; 2024 Nestive Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
