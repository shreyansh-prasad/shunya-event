import { Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import HudFrame from "@/components/HudFrame";

const orbitron = Orbitron({
  variable: "--font-sans", // Replacing the main sans font with Orbitron
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata = {
  title: "Shunya — Event Timeline | GDG On Campus",
  description:
    "Explore the Shunya competition showcase — a 2.5D interactive experience featuring 6 flagship events by GDG On Campus.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white relative">
        <HudFrame />
        {children}
      </body>
    </html>
  );
}
