import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Bussolo & Cruzetta",
  description:
    "Organize seu patrimônio em vida. Atuação técnica em Família, Societário e Reflexos Tributários.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} min-h-screen antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
