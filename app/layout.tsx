import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Header from "./components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SAMPLE WORK | CRETOXY",
  description:
    "We turn stream moments into short clips for TikTok, Reels and Shorts, posted on your own pages.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-full flex-col antialiased"
        style={{
          fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
          backgroundColor: "#0b1116",
          color: "#f5fbff",
        }}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
