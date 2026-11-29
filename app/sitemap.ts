import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { getManagedContent } from "@/lib/content-store";
import { publishedAnnouncements } from "@/lib/managed-content";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getManagedContent();
  const now = new Date();
  const routes = [
    "",
    "/fonduri-europene",
    "/consultanta-fonduri-europene",
    "/fonduri-europene-pentru-firme",
    "/fonduri-europene-pentru-ong",
    "/fonduri-europene-pentru-startup",
    "/servicii-administrative",
    "/servicii-administrative/secretariat",
    "/servicii-administrative/administrare-documente",
    "/servicii-administrative/infiintare-firma",
    "/servicii-administrative/infiintare-pfa",
    "/servicii-administrative/infiintare-srl",
    "/anunturi",
    "/contact",
    "/despre",
    "/intrebari"
  ];
  const staticRoutes = routes.map((path) => ({ url: `${siteConfig.url}${path}` }));
  const announcements = publishedAnnouncements(content, now).map((announcement) => {
    const publishedAt = new Date(announcement.publishedAt);
    const updatedAt = new Date(announcement.updatedAt);
    const lastModified = updatedAt >= publishedAt && updatedAt <= now ? updatedAt : publishedAt;
    return {
      url: `${siteConfig.url}/anunturi/${announcement.slug}`,
      lastModified
    };
  });

  return [...staticRoutes, ...announcements];
}
