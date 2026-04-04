import Image from "next/image";
import Link from "next/link";

const navColumns = [
  {
    title: "Shop",
    links: [
      { label: "Audio", href: "/audio" },
      { label: "Watches", href: "/watches" },
      { label: "Laptops", href: "/laptops" },
      { label: "Gaming", href: "/gaming" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Warranty", href: "/warranty" },
      { label: "Returns", href: "/returns" },
    ],
  },
  {
    title: "Socials",
    links: [
      { label: "Twitter/X", href: "https://twitter.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "YouTube", href: "https://youtube.com" },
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
            Ready to upgrade?
            <br />
            Let&apos;s go.
          </h2>

          <Link
            href="/shop"
            className="inline-block rounded-full bg-white font-semibold text-black transition-colors duration-300 hover:bg-[#00BFFF] hover:text-white"
            style={{ padding: "12px 32px", fontSize: 16 }}
          >
            Shop Now
          </Link>
        </div>

        {/* Brand description */}
        <p
          className="mb-16"
          style={{ fontSize: 16, color: "#A1A1A8", maxWidth: 500, lineHeight: 1.6 }}
        >
          NextGen designs and engineers premium consumer electronics — from
          wireless audio to smart devices — for people who refuse to
          compromise on quality or style.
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
              alt="NextGen"
              width={120}
              height={32}
              style={{ width: "auto", height: 32 }}
            />
          </Link>
          <p style={{ fontSize: 14, color: "#A1A1A8" }}>
            &copy; 2026 NextGen. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
