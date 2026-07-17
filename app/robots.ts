import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
   rules: {
  userAgent: "*",   // sab bots ke liye
  allow: "/",       // sab kuch crawl karne do
},
sitemap: "https://shield-drive-insurance-task.vercel.app/sitemap.xml",
  };
}
