import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Masterclass Landing Page",
  description: "A beautifully designed landing page with scroll-triggered animations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
