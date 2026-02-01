import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Lovable - Build Apps & Websites with AI, Fast | No Code App Builder",
  description: "Build apps, websites, and digital products faster using Lovable's no-code and AI-powered platform, no deep coding skills required.",
  icons: {
    icon: "https://ext.same-assets.com/143046761/697597564.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
