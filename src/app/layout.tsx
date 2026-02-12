import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gut Mind Connect | Connecting Gut and Mind for Better Health",
  description:
    "Gut Mind Connect is a platform dedicated to exploring the intricate relationship between gut health and mental well-being. We provide insights, resources, and support to help individuals understand how their gut microbiome can influence their mood, cognition, and overall mental health. Join us on a journey to discover the power of the gut-mind connection and how it can lead to improved health and happiness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
