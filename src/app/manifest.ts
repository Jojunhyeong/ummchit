import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "음칫",
    short_name: "음칫",
    description: "충동과 식사 사이, 나를 돌보는 90초의 틈",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    lang: "ko-KR",
    categories: ["health", "lifestyle", "food"],
    background_color: "#fffaf4",
    theme_color: "#fffaf4",
    orientation: "portrait",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
