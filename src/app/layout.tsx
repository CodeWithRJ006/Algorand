import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { JuryDebuggerWidget } from "@/components/JuryDebuggerWidget";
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
  title: "Repo2Pitch x402 — Docs to Investor Decks",
  description:
    "Transform technical documentation into investor-ready PowerPoint pitch decks. Unlock full decks via Algorand x402.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#09090b] text-[#c0caf5]">
        {children}
        <JuryDebuggerWidget />
      </body>
    </html>
  );
}
