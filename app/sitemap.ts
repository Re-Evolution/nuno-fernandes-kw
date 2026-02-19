import { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";

const BASE_URL = "https://nunofernandes.kw.pt";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/privacy", "/terms"];

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${BASE_URL}/${locale}${route === "/" ? "" : route}`,
      lastModified: new Date(),
      changeFrequency: route === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "/" ? 1.0 : 0.5,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [
            l,
            `${BASE_URL}/${l}${route === "/" ? "" : route}`,
          ])
        ),
      },
    }))
  );
}
