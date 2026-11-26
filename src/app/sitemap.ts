import type { MetadataRoute } from "next";
import { projectPhotos, aboutPhotos, grantPhoto } from "@/content/media";
import { pages } from "@/content/pages";
import { products } from "@/content/products";
import { absoluteUrl } from "@/lib/seo";

/** Content images worth indexing, by page. Navigation/logo images are left out on purpose. */
const pageImages: Readonly<Record<string, readonly string[]>> = {
  [pages.home.path]: projectPhotos.map((photo) => photo.src),
  [pages.about.path]: aboutPhotos.map((photo) => photo.src),
  [pages.products.path]: products.map((product) => product.image),
  [pages.grants.path]: [grantPhoto.src],
};

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.updatedAt,
    images: (pageImages[page.path] ?? []).map((src) => absoluteUrl(src)),
  }));
}
