const baseUrl = "https://www.amastenumah.com";

export default function sitemap() {
  const routes = ["", "/work", "/hold", "/talk"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
