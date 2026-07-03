import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/fraunces/900.css";
import "@fontsource/fraunces/900-italic.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/fraunces/400.css";
import "@fontsource/dm-sans/300.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/700.css";

export const metadata: Metadata = {
  title: "Creative Portfolio | Frontend Developer",
  description: "A sophisticated, minimalist portfolio showcasing high-tension digital experiences.",
};

import SmoothScroll from "@/components/SmoothScroll";
import FloatingNav from "@/components/FloatingNav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <SmoothScroll>
          <FloatingNav />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
