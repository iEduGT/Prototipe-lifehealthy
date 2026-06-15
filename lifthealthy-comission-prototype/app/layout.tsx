import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { NavbarCondicional } from "@/components/Navbar-cond";

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  // Opcional: Puedes definir una variable CSS si quieres usar múltiples fuentes, 
  // pero para la fuente principal, aplicarla directamente es mejor.
  display: 'swap',
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LiftHealhty",
  description: "Sistema de Gestión para Polideportivo - Gran Base de Misiones de Paz HCF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
        <body className={`${plusJakarta.className} antialiased text-slate-900 bg-slate-50`}>
          <div className="min-h-screen bg-[#F0F6FA]">
          <NavbarCondicional />

        {/* Contenido dinámico de las páginas */}
          <main className="p-6 md:p-8 max-w-7xl mx-auto">
            {children}
          </main>
        </div>
        </body>
    </html>
  );
}
