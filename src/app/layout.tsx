import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChefGenie - Your AI Kitchen Companion",
  description:
    "The AI-powered app that helps you cook better, find recipes, and manage ingredients.",
  openGraph: {
    type: "website",
    title: "ChefGenie - Your AI Kitchen Companion",
    description: "The AI-powered app that helps you cook better, find recipes, and manage ingredients.",
    url: "https://chefgenie.app",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "ChefGenie App Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChefGenie - Your AI Kitchen Companion",
    description: "The AI-powered app that helps you cook better, find recipes, and manage ingredients.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
