import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NOVA DETAIL",
    short_name: "NOVA DETAIL",
    description: "Studio detailingowe — korekta lakieru i ochrona pojazdu",
    start_url: "/",
    display: "standalone",
    background_color: "#090909",
    theme_color: "#ff3b30",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
