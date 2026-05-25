import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const lato = localFont({
  src: [
    { path: "../public/fonts/Lato-Light.ttf", weight: "300" },
    { path: "../public/fonts/Lato-Regular.ttf", weight: "400" },
    { path: "../public/fonts/Lato-Bold.ttf", weight: "700" },
  ],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Coffee Masters",
  description: "Discover the best coffee shops near you",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="font-lato antialiased">{children}</body>
    </html>
  );
}
