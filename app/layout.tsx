import type { Metadata } from "next";
import { Inter, Space_Grotesk, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500"], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: '--font-space-grotesk' });
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: '--font-bebas-neue' });

export const metadata: Metadata = {
  title: "Obsidian Edge | Statements in Style",
  description: "Architectural precision hair, skin & nail services for those who don't settle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${bebasNeue.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-white text-obsidian overflow-x-hidden w-full">
        <Navbar />
        <PageTransition>
          <main className="flex-1 w-full">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
