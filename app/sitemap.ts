import type { MetadataRoute } from "next";
import { GUIDES, GUIDES_PATH, guideHref } from "@/lib/guides";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { de: `${SITE.url}/de`, en: `${SITE.url}/en` };
  return [
    { url: `${SITE.url}/de`, alternates: { languages } },
    { url: `${SITE.url}/en`, alternates: { languages } },
    ...[GUIDES_PATH, ...GUIDES.map((g) => guideHref(g.slug)), "/de/impressum", "/de/datenschutz", "/de/agb", "/de/avv"].map((p) => ({ url: `${SITE.url}${p}` })),
  ];
}
