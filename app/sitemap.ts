import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { landingPages } from "@/lib/landing-pages";
import { publishedArticles } from "@/lib/articles";
import { site } from "@/lib/content";

/**
 * The sitemap is built from the files on disk, so a new page in `app/`
 * appears in it after the next build, and a deleted page disappears.
 * Only real pages are listed. No "#" anchors, no API routes, no 404 page.
 */

const APP_DIR = path.join(process.cwd(), "app");

type Found = { route: string; files: string[] };

function walk(dir: string, segments: string[], out: Found[]) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  if (entries.some((e) => e.isFile() && /^page\.(tsx|ts|jsx|js|mdx)$/.test(e.name))) {
    const pageFile =
      entries.find((e) => e.isFile() && /^page\.(tsx|ts|jsx|js|mdx)$/.test(e.name))?.name ?? "";
    out.push({
      route: segments.length ? `/${segments.join("/")}` : "/",
      files: [path.join(dir, pageFile)],
    });
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    // Skip private folders (_components), parallel routes (@modal) and dynamic
    // routes ([slug]), which are listed by their real paths further down.
    if (entry.name.startsWith("_") || entry.name.startsWith("@") || entry.name.startsWith("[")) {
      continue;
    }
    // Route groups in brackets such as (marketing) do not add a path segment.
    const next = entry.name.startsWith("(")
      ? segments
      : [...segments, entry.name];
    walk(path.join(dir, entry.name), next, out);
  }
}

/** The last git commit date of a file. Returns undefined when it is not known. */
function gitDate(absPath: string): string | undefined {
  try {
    const rel = path.relative(process.cwd(), absPath);
    const out = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", rel],
      { cwd: process.cwd(), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    if (!out) return undefined;
    const date = new Date(out);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
  } catch {
    return undefined;
  }
}

function newestDate(files: string[]): string | undefined {
  const dates = files.map(gitDate).filter((d): d is string => Boolean(d));
  if (dates.length === 0) return undefined;
  return dates.sort().at(-1);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const found: Found[] = [];
  walk(APP_DIR, [], found);

  const entries: MetadataRoute.Sitemap = [];

  for (const page of found) {
    const lastModified = newestDate(page.files);
    entries.push({
      url: page.route === "/" ? site.url : `${site.url}${page.route}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: page.route === "/" ? "weekly" : "monthly",
      priority:
        page.route === "/"
          ? 1
          : page.route === "/services" || page.route === "/pricing"
            ? 0.9
            : page.route === "/contact"
              ? 0.8
              : page.route.startsWith("/privacy") || page.route.startsWith("/terms")
                ? 0.2
                : 0.7,
    });
  }

  // Landing pages live in one data file and are served by the [slug] route.
  // They are listed here, which keeps their own route out of the sitemap.
  const slugFiles = [
    path.join(APP_DIR, "[slug]", "page.tsx"),
    path.join(process.cwd(), "lib", "landing-pages.ts"),
  ];
  const landingLastModified = newestDate(slugFiles);

  for (const page of landingPages) {
    entries.push({
      url: `${site.url}/${page.slug}`,
      ...(landingLastModified ? { lastModified: landingLastModified } : {}),
      changeFrequency: "monthly",
      priority: page.kind === "service" ? 0.8 : 0.7,
    });
  }

  // Articles are served by app/blog/[slug]. Only published articles are listed,
  // so a draft exists nowhere until it is marked published.
  for (const article of publishedArticles) {
    entries.push({
      url: `${site.url}/blog/${article.slug}`,
      lastModified: new Date(`${article.dateModified}T12:00:00Z`).toISOString(),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
