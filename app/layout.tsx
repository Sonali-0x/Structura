import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// 1. Import your newly created security and navigation components
import Navbar from "./components/Navbar";
import SessionProvider from "./components/SessionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 2. Updated the title to your actual app name!
export const metadata: Metadata = {
  title: "Structura",
  description: "A secure, local-first workspace",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* 3. Wrap the app with SessionProvider so NextAuth works everywhere */}
        <SessionProvider>
          {/* 4. Add the Navbar right above the main page content */}
          <Navbar />
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}