import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aleeza Zubair | UI/UX Designer & Digital Creative",
  description:
    "Portfolio of Aleeza Zubair — UI/UX Designer, HR Professional, and Social Media Strategist passionate about digital creativity and people-centric solutions.",
  keywords: [
    "Aleeza Zubair",
    "UI/UX Designer",
    "Portfolio",
    "Social Media Expert",
    "HR Manager",
    "Digital Creative",
  ],
  authors: [{ name: "Aleeza Zubair" }],
  openGraph: {
    title: "Aleeza Zubair | UI/UX Designer & Digital Creative",
    description:
      "Explore the work of Aleeza Zubair — where design meets strategy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
