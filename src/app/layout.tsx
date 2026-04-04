import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-host-grotesk",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "NextGen — Premium Tech for the Future",
  description:
    "Discover cutting-edge gadgets, premium audio, and smart devices engineered for the next generation. NextGen — where innovation meets design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${hostGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-host-grotesk)]">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
