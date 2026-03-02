import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mazal | Ativação de Marca & Experiências",
  description:
    "Transformamos marcas em experiências inesquecíveis. Especialistas em ativação de marca, eventos, trade marketing e soluções digitais.",
  keywords: [
    "ativação de marca",
    "eventos corporativos",
    "trade marketing",
    "marketing digital",
    "brindes personalizados",
  ],
  icons: {
    icon: "/logo-mazal.png",
    shortcut: "/logo-mazal.png",
    apple: "/logo-mazal.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
