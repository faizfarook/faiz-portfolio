import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faiz Farook — Embedded & Edge-AI",
  description: "Embedded systems, robotics, and on-device ML projects by Faiz Farook.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
