import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Netlab: Final Project Target",
  description: "Vulnerable Target for Network Security Final Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-netlab-dark text-slate-200 min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
        <footer className="border-t border-gray-800 py-4 bg-netlab-dark text-center text-xs text-gray-600">
          <p>FTUI Network Security Lab • Final Project 2025 • Target System v1.0</p>
        </footer>
      </body>
    </html>
  );
}
