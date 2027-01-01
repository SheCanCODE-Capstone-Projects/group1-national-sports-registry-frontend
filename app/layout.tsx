
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import MinistryLayout from "@/components/layout/MinistryLayout";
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
  title: {
    default: "Rwanda National Sports Registry",
    template: "%s | Rwanda National Sports Registry",
  },
  description:
    "National platform for managing sports federations, athlete registration, player identification, and sports licences in Rwanda.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MinistryLayout>{children}</MinistryLayout>
      </body>
    </html>
  );
}
