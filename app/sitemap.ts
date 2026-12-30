import { read } from "./db";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  return [
    "",
    "/research",
    "/resume",
    ...(await read()).projects.map((p) => "/projects/" + p.slug),
  ].map((path) => ({
    url: (process.env.SITE_URL || "http://localhost:3100") + path,
  }));
}
