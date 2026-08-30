import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/* The display face, self-hosted from app/fonts so every visitor gets the
   same rendering. Only the weights the headings use are shipped. */
const helveticaNow = localFont({
  variable: "--font-helvetica-now",
  src: [
    {
      path: "./fonts/HelveticaNowDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNowDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: `${site.name}: EOB posting for dental practices`,
  description:
    "AI that posts every EOB and ERA into your practice software the day it arrives: line by line, with the right write-off, and a queue for anything it cannot vouch for. A flat monthly price, not a percent of collections. Cancel any month.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${helveticaNow.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
