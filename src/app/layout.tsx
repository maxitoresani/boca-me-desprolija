import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ManifestoModal } from "@/components/ManifestoModal";
import { NavModals } from "@/components/NavModals";
import { FloatingAIAssistant } from "@/components/FloatingAIAssistant";
import { FloatingMusicPlayer } from "@/components/FloatingMusicPlayer";
import { StadiumEffectsCanvas } from "@/components/StadiumEffectsCanvas";
import { SponsorsSideRails } from "@/components/SponsorsSideRails";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#041024",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bocamedesprolija.com.ar"),
  title: "Boca me desprolija — Pasión, Información y Mística Azul y Oro",
  description:
    "Proyecto independiente creado por Maxi desde Posadas, Misiones. Noticias de Boca sin humo, citas reales de periodistas, estadísticas, historia, ídolos, audios para WhatsApp y música de cancha.",
  keywords: [
    "Boca Juniors",
    "Boca me desprolija",
    "noticias de Boca sin humo",
    "La Bombonera",
    "audios de Maradona Boca WhatsApp",
    "estadísticas Boca Juniors",
    "efemérides Boca Juniors",
    "ídolos de Boca",
  ],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
  appleWebApp: {
    capable: true,
    title: "Boca me desprolija",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "Boca me desprolija — El único grande, en un solo lugar",
    description:
      "Un proyecto independiente hecho por un hincha fanático de Boca. Información precisa, mística azul y oro, historia, estadísticas y comunidad.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <ThemeProvider>
          <StadiumEffectsCanvas />
          <SponsorsSideRails />
          {children}
          <ManifestoModal />
          <NavModals />
          <FloatingMusicPlayer />
          <FloatingAIAssistant />
        </ThemeProvider>
      </body>
    </html>
  );
}
