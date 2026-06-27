import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Karthik Sai | Cybersecurity Developer",
  description:
    "Cybersecurity Developer Portfolio showcasing security tools, modern web applications, and cybersecurity engineering projects.",
  keywords: [
    "Cybersecurity",
    "Developer",
    "Portfolio",
    "Next.js",
    "TypeScript",
    "React",
    "Python",
    "Blue Team",
  ],
  authors: [
    {
      name: "Karthik Sai",
    },
  ],
  creator: "Karthik Sai",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${inter.variable}
          ${jetbrains.variable}
          ${space.variable}
          bg-[#050816]
          text-white
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}
