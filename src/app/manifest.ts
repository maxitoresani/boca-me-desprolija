import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Boca me desprolija",
    short_name: "BMD",
    description:
      "Información precisa, mística bostera y cero humo. Noticias, citas reales, estadísticas, historia, ídolos y música de cancha.",
    start_url: "/",
    display: "standalone",
    background_color: "#041024",
    theme_color: "#041024",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
