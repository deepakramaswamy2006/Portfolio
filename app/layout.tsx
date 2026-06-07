import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Deepak R | AI & ML Engineer · Full Stack Developer",
  description:
    "Portfolio of Deepak R — an aspiring AI & Machine Learning Engineer and Full-Stack Developer specializing in intelligent applications and modern web experiences.",
  keywords: [
    "Deepak R",
    "AI Engineer",
    "Machine Learning",
    "Full Stack Developer",
    "Portfolio",
    "React",
    "Next.js",
    "Python",
  ],
  authors: [{ name: "Deepak R" }],
  openGraph: {
    title: "Deepak R | AI & ML Engineer",
    description:
      "Building intelligent applications and modern web experiences.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepak R | AI & ML Engineer",
    description:
      "Building intelligent applications and modern web experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="antialiased bg-[#0F172A] text-[#F8FAFC]">
        {children}
      </body>
    </html>
  );
}
