import type { Metadata, Viewport } from "next";
import { RegistrarSW } from "@/components/registrar-sw";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caderneta da Cláudia",
  description: "Controle financeiro da família da Cláudia",
  // PWA: o manifest fica em public/manifest.json
  manifest: "/manifest.json",
  // iPhone: o Safari não usa os ícones do manifest nem abre sem barra só por ele
  appleWebApp: {
    capable: true,
    title: "Financas",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
};

// No Next 15 a cor do tema fica no viewport, não no metadata
export const viewport: Viewport = {
  themeColor: "#6D4C41",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <RegistrarSW />
      </body>
    </html>
  );
}
