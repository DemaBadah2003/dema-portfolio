import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Cairo } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--f-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });
const cairo = Cairo({ subsets: ["arabic"], variable: "--f-ar" });

export const metadata: Metadata = {
  title: "Dema Badah – Computer Engineer & Frontend Developer",
  description:
    "Portfolio of Dema Wael Nassar Badah: Computer Engineer and Frontend Developer building with Next.js and React.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable} ${cairo.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
