import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// 👇 PASO A: Aquí importamos tu nuevo componente
import Navbar from "./components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Smart Props - Tienda Tecnológica",
  description: "Accesorios y servicio técnico profesional",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {/* 👇 PASO B: Lo colocas justo aquí, antes del children */}
        <Navbar /> 
        
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
