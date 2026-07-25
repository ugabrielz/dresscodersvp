import type { Metadata } from "next";
import {
  Playfair_Display,
  Poppins,
  Bodoni_Moda,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-title",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-countdown",
});

export const metadata: Metadata = {
  title: "RSVP",
  description: "Site de casamento premium",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
  className={`${playfair.variable} ${poppins.variable} ${bodoni.variable}`}
>
        {children}
      </body>
    </html>
  );
}