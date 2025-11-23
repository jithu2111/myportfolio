import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import AIChat from "@/components/AIChat";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Prajeeth Channa | Creative Developer",
  description: "Portfolio of Prajeeth Channa - Senior Full Stack Developer specializing in React, TypeScript, and Cloud Architecture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} min-h-screen bg-surface-50 text-dark selection:bg-accent selection:text-white font-sans antialiased`}>
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <AIChat />
      </body>
    </html>
  );
}