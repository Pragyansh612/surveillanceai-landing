import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SurveillanceAI — On-premise video intelligence",
  description:
    "SurveillanceAI turns the cameras you already have into an active monitoring system — detection, behaviour, zones and rules running on your own infrastructure.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrainsMono.variable}`}>
      <body>
        <div style={{ width: "100%", overflowX: "clip", background: "var(--bg)" }}>
          <Nav />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
