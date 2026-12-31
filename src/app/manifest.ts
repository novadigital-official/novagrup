import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NOVA Global — Antalya İzin, Öğrenci Vizesi ve Saha Operasyonları",
    short_name: "NOVA Global",
    description:
      "Antalya ikamet izni (e-İkamet), 6735 çalışma izni, Türkiye özel üniversite öğrenci vizesi danışmanlığı ve sözleşmeli saha operasyonları.",
    start_url: "/",
    display: "standalone",
    background_color: "#2B0409",
    theme_color: "#3B060D",
    lang: "tr",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
