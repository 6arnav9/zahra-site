import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const APP_DIR = path.resolve("app");
const REDIRECT_SOURCES = new Set(["/contact/hire", "/contact/partner"]);

function walkFiles(dir: string, exts: string[]): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, exts));
    else if (exts.some((ext) => entry.name.endsWith(ext))) out.push(full);
  }
  return out.sort();
}

function getPageRoutes(): { route: string; file: string }[] {
  return walkFiles(APP_DIR, ["page.tsx"]).map((file) => {
    const rel = path.relative(APP_DIR, path.dirname(file));
    const route = rel === "" ? "/" : `/${rel.replaceAll(path.sep, "/")}`;
    return { route, file };
  });
}

test("every page has a unique title (<=60 chars), unique meta description (<=155 chars), and canonical path", () => {
  const pages = getPageRoutes();
  const seenTitles = new Map<string, string>();
  const seenDescriptions = new Map<string, string>();

  for (const { route, file } of pages) {
    const src = fs.readFileSync(file, "utf8");
    const match = src.match(
      /buildPageMetadata\(\s*\{[\s\S]*?title:\s*"([^"]+)"[\s\S]*?description:\s*(?:\n\s*)?"([^"]+)"[\s\S]*?path:\s*"([^"]+)"/
    );
    assert.ok(match, `Missing buildPageMetadata in ${file}`);
    const [, title, description, canonicalPath] = match;

    assert.ok(
      title.length <= 60,
      `${route} title exceeds 60 chars (${title.length}): ${title}`
    );
    assert.ok(
      description.length <= 155,
      `${route} description exceeds 155 chars (${description.length}): ${description}`
    );
    assert.equal(canonicalPath, route, `${route} canonical path mismatch`);

    assert.ok(
      !seenTitles.has(title),
      `Duplicate title "${title}" on ${route} and ${seenTitles.get(title)}`
    );
    seenTitles.set(title, route);

    assert.ok(
      !seenDescriptions.has(description),
      `Duplicate description on ${route} and ${seenDescriptions.get(description)}`
    );
    seenDescriptions.set(description, route);
  }
});

test("no broken internal links and no orphan pages across app/", () => {
  const pages = getPageRoutes();
  const validRoutes = new Set(pages.map((p) => p.route));
  const referencedTargets = new Set<string>(["/"]);

  const codeFiles = walkFiles(APP_DIR, [".ts", ".tsx"]);
  const linkRegex = /(?:href\s*=\s*["'](\/[^"'#?]*)["']|href:\s*["'](\/[^"'#?]*)["'])/g;

  for (const file of codeFiles) {
    const src = fs.readFileSync(file, "utf8");
    for (const m of src.matchAll(linkRegex)) {
      const target = m[1] || m[2];
      if (!target || target.startsWith("/logos/") || target.startsWith("/images/") || target === "/og-image.png") continue;
      if (target.startsWith("/api")) continue;
      assert.ok(
        validRoutes.has(target) || REDIRECT_SOURCES.has(target),
        `Broken internal link "${target}" found in ${path.relative(process.cwd(), file)}`
      );
      referencedTargets.add(target);
    }
  }

  for (const { route } of pages) {
    assert.ok(
      referencedTargets.has(route),
      `Orphan page detected (not linked anywhere in app/): ${route}`
    );
  }
});

test("robots.ts declares all AI crawlers and blocks /api; sitemap.ts covers every page route", () => {
  const robotsSrc = fs.readFileSync(path.join(APP_DIR, "robots.ts"), "utf8");
  for (const bot of [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
  ]) {
    assert.ok(robotsSrc.includes(`"${bot}"`), `robots.ts missing ${bot}`);
  }
  assert.ok(robotsSrc.includes('"/api"'), "robots.ts must disallow /api");

  const sitemapSrc = fs.readFileSync(path.join(APP_DIR, "sitemap.ts"), "utf8");
  for (const { route } of getPageRoutes()) {
    assert.ok(
      sitemapSrc.includes(`"${route}"`),
      `sitemap.ts missing route ${route}`
    );
  }
});
