// app/sitemap.js

export default async function sitemap() {
  const baseUrl = "https://harjinder.online";

  // Only include real page URLs — not section IDs
  const staticRoutes = [
    "", // homepage that contains all sections (about, services, etc.)
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
  }));

  return staticRoutes;
}
