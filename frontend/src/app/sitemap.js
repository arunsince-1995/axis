import { origin, pages } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap() {
  return Object.keys(pages).map(path => ({ url: origin + path }));
}
