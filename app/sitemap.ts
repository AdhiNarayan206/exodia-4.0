import type { MetadataRoute } from "next";
import { isAmbassadorOnly } from "@/app/lib/launch-mode";
import { siteConfig } from "@/app/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = (await isAmbassadorOnly())
    ? ["/campus-ambassadors"]
    : ["/", "/brochure", "/campus-ambassadors"];
  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).href,
  }));
}
