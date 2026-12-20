#!/usr/bin/env node
/**
 * Build the TBF Quartz sites into one GitHub Pages artifact.
 *
 * Each language lives in its own Quartz vault so search, graph and page slugs
 * remain local to that site. The final public directory is assembled from:
 *   /          content/TBF-BS/ZH
 *   /en/       content/TBF-BS/EN
 *   /bci/      content/TBF-BCI/ZH   (only after its root Index.md is published)
 *   /bci/en/   content/TBF-BCI/EN   (only after its root Index.md is published)
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

// ---------------------------------------------------------------------------
// Adjustable settings
// ---------------------------------------------------------------------------
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(process.env.TBF_REPO_ROOT ?? path.join(SCRIPT_DIR, ".."));
const PUBLIC_DIR = path.resolve(REPO_ROOT, process.env.TBF_PUBLIC_DIR ?? "public");
// Keep staging outside the repository: Quartz's globber honours .gitignore, and
// an ignored staging directory would appear to contain no input files.
const BUILD_ROOT = process.env.TBF_BUILD_DIR
  ? path.resolve(REPO_ROOT, process.env.TBF_BUILD_DIR)
  : path.resolve(REPO_ROOT, "..", ".tbf-build");
const CONFIG_FILE = path.join(REPO_ROOT, "quartz.config.yaml");
const QUARTZ_CLI = path.join(REPO_ROOT, "quartz", "bootstrap-cli.mjs");
const BUILD_MARKER = " · The Brain Forest";

const SITE_DEFINITIONS = [
  {
    id: "main-zh",
    site: "main",
    lang: "zh",
    required: true,
    source: "content/TBF-BS/ZH",
    prefix: "TBF-BS/ZH",
    route: "/",
    output: "",
    pageTitle: "脑科学森林",
    pageTitleSuffix: BUILD_MARKER,
    locale: "zh-CN",
    baseUrl: "0-adab.github.io",
  },
  {
    id: "main-en",
    site: "main",
    lang: "en",
    required: true,
    source: "content/TBF-BS/EN",
    prefix: "TBF-BS/EN",
    route: "/en/",
    output: "en",
    pageTitle: "The Brain Forest",
    pageTitleSuffix: BUILD_MARKER,
    locale: "en-US",
    baseUrl: "0-adab.github.io/en",
  },
  {
    id: "bci-zh",
    site: "bci",
    lang: "zh",
    required: false,
    source: "content/TBF-BCI/ZH",
    prefix: "TBF-BCI/ZH",
    route: "/bci/",
    output: "bci",
    pageTitle: "BCI 子站",
    pageTitleSuffix: BUILD_MARKER,
    locale: "zh-CN",
    baseUrl: "0-adab.github.io/bci",
  },
  {
    id: "bci-en",
    site: "bci",
    lang: "en",
    required: false,
    source: "content/TBF-BCI/EN",
    prefix: "TBF-BCI/EN",
    route: "/bci/en/",
    output: "bci/en",
    pageTitle: "BCI subsite",
    pageTitleSuffix: BUILD_MARKER,
    locale: "en-US",
    baseUrl: "0-adab.github.io/bci/en",
  },
];

// ---------------------------------------------------------------------------
// Filesystem helpers
// ---------------------------------------------------------------------------
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function* walkFiles(root) {
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const fullPath = path.join(root, entry.name);
    if (entry.isDirectory()) {
      yield* walkFiles(fullPath);
    } else if (entry.isFile()) {
      yield fullPath;
    }
  }
}

function copyDirectoryContents(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryContents(sourcePath, destinationPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, destinationPath);
    } else {
      throw new Error(`Unsupported filesystem entry in content: ${sourcePath}`);
    }
  }
}

function findRootIndex(sourceDir) {
  if (!fs.existsSync(sourceDir) || !fs.statSync(sourceDir).isDirectory()) {
    return null;
  }
  const entry = fs
    .readdirSync(sourceDir, { withFileTypes: true })
    .find((candidate) => candidate.isFile() && candidate.name.toLowerCase() === "index.md");
  return entry ? path.join(sourceDir, entry.name) : null;
}

// ---------------------------------------------------------------------------
// Stage one site
// ---------------------------------------------------------------------------
function stripOwnPackagePrefix(contentDir, prefix) {
  const slashPattern = new RegExp(`\\[\\[(?:\\.\\/)?${escapeRegExp(prefix)}\\/`, "g");
  const rootPattern = new RegExp(
    `\\[\\[(?:\\.\\/)?${escapeRegExp(prefix)}(?=#|\\||\\]\\])`,
    "g",
  );
  let count = 0;

  for (const file of walkFiles(contentDir)) {
    if (!file.toLowerCase().endsWith(".md")) continue;
    const before = fs.readFileSync(file, "utf8");
    const after = before
      .replace(slashPattern, () => {
        count += 1;
        return "[[";
      })
      .replace(rootPattern, () => {
        count += 1;
        return "[[";
      });
    if (after !== before) {
      fs.writeFileSync(file, after, "utf8");
    }
  }
  return count;
}

function validateBuildOutput(site, outputDir) {
  const indexFile = path.join(outputDir, "index.html");
  const contentIndexFile = path.join(outputDir, "static", "contentIndex.json");
  if (!fs.existsSync(indexFile) || fs.statSync(indexFile).size === 0) {
    throw new Error(`${site.id}: missing built index.html`);
  }
  if (!fs.existsSync(contentIndexFile)) {
    throw new Error(`${site.id}: missing static/contentIndex.json`);
  }
  const contentIndex = JSON.parse(fs.readFileSync(contentIndexFile, "utf8"));
  const keys = Object.keys(contentIndex);
  if (keys.length === 0) {
    throw new Error(`${site.id}: search index is empty`);
  }
  return keys.length;
}

function buildSite(site, baseConfig) {
  const stageDir = path.join(BUILD_ROOT, site.id);
  const contentDir = path.join(stageDir, "content");
  const outputDir = path.join(stageDir, "output");
  fs.rmSync(stageDir, { recursive: true, force: true });
  fs.mkdirSync(stageDir, { recursive: true });
  copyDirectoryContents(path.join(REPO_ROOT, site.source), contentDir);

  const strippedLinks = stripOwnPackagePrefix(contentDir, site.prefix);
  fs.mkdirSync(outputDir, { recursive: true });

  const config = structuredClone(baseConfig);
  if (!config.configuration) {
    throw new Error("quartz.config.yaml is missing the top-level configuration object");
  }
  config.configuration.pageTitle = site.pageTitle;
  config.configuration.pageTitleSuffix = site.pageTitleSuffix;
  config.configuration.locale = site.locale;
  config.configuration.baseUrl = site.baseUrl;
  fs.writeFileSync(CONFIG_FILE, YAML.stringify(config), "utf8");

  console.log(`\n[tbf] Building ${site.id}: ${site.source} -> ${site.route}`);
  const result = spawnSync(
    process.execPath,
    [QUARTZ_CLI, "build", "--directory", contentDir, "--output", outputDir],
    {
      cwd: REPO_ROOT,
      stdio: "inherit",
      env: { ...process.env, NODE_ENV: process.env.NODE_ENV ?? "production" },
    },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${site.id}: Quartz exited with code ${result.status}`);
  }

  const pageCount = validateBuildOutput(site, outputDir);
  console.log(
    `[tbf] Built ${site.id}: ${pageCount} indexed pages, ${strippedLinks} own-package links normalized`,
  );
  return { ...site, outputDir, pageCount, strippedLinks };
}

// ---------------------------------------------------------------------------
// Cross-site links
// ---------------------------------------------------------------------------
const LINK_PREFIXES = SITE_DEFINITIONS.map((site) => ({
  prefix: site.prefix,
  route: site.route,
}));

function decodeHtmlEntities(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    const lower = entity.toLowerCase();
    if (lower === "amp") return "&";
    if (lower === "quot") return '"';
    if (lower === "apos") return "'";
    if (lower === "lt") return "<";
    if (lower === "gt") return ">";
    if (lower.startsWith("#x")) return String.fromCodePoint(parseInt(lower.slice(2), 16));
    if (lower.startsWith("#")) return String.fromCodePoint(parseInt(lower.slice(1), 10));
    return match;
  });
}

function escapeHtmlAttribute(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function findTagEnd(html, start) {
  let quote = null;
  for (let i = start + 2; i < html.length; i += 1) {
    const char = html[i];
    if (quote) {
      if (char === quote) quote = null;
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === ">") {
      return i;
    }
  }
  return -1;
}

function targetForSlug(slug) {
  const lowerSlug = slug.toLowerCase();
  for (const target of LINK_PREFIXES) {
    const lowerPrefix = target.prefix.toLowerCase();
    if (lowerSlug !== lowerPrefix && !lowerSlug.startsWith(`${lowerPrefix}/`)) continue;
    const relative = slug.slice(target.prefix.length).replace(/^\/+/, "");
    if (!relative || relative.toLowerCase() === "index") {
      return target.route;
    }
    if (relative.toLowerCase().endsWith("/index")) {
      return `${target.route}${relative.slice(0, -"/index".length)}/`;
    }
    return `${target.route}${relative}`;
  }
  return null;
}

function rewriteCrossSiteLinks(root) {
  let changedLinks = 0;
  let changedPages = 0;

  for (const file of walkFiles(root)) {
    if (!file.toLowerCase().endsWith(".html")) continue;
    const html = fs.readFileSync(file, "utf8");
    let cursor = 0;
    let changedPage = false;
    const pieces = [];

    while (cursor < html.length) {
      const start = html.indexOf("<a", cursor);
      if (start === -1) break;
      const afterName = html[start + 2];
      if (!afterName || !/[\s>]/.test(afterName)) {
        pieces.push(html.slice(cursor, start + 2));
        cursor = start + 2;
        continue;
      }
      const end = findTagEnd(html, start);
      if (end === -1) break;
      const tag = html.slice(start, end + 1);
      const slugMatch = tag.match(/\sdata-slug="([^"]*)"/);
      const hrefMatch = tag.match(/\shref="([^"]*)"/);
      if (!slugMatch || !hrefMatch) {
        pieces.push(html.slice(cursor, end + 1));
        cursor = end + 1;
        continue;
      }

      const slug = decodeHtmlEntities(slugMatch[1]);
      const targetRoute = targetForSlug(slug);
      if (!targetRoute) {
        pieces.push(html.slice(cursor, end + 1));
        cursor = end + 1;
        continue;
      }

      const oldHref = decodeHtmlEntities(hrefMatch[1]);
      const suffixIndex = oldHref.search(/[?#]/);
      const suffix = suffixIndex === -1 ? "" : oldHref.slice(suffixIndex);
      const newHref = `${targetRoute}${suffix}`;
      if (newHref === oldHref && /\sdata-router-ignore(?:\s|=|>)/.test(tag)) {
        pieces.push(html.slice(cursor, end + 1));
        cursor = end + 1;
        continue;
      }

      let newTag = tag.replace(/\shref="[^"]*"/, ` href="${escapeHtmlAttribute(newHref)}"`);
      if (!/\sdata-router-ignore(?:\s|=|>)/.test(newTag)) {
        newTag = `${newTag.slice(0, -1)} data-router-ignore="">`;
      }
      pieces.push(html.slice(cursor, start), newTag);
      cursor = end + 1;
      changedLinks += 1;
      changedPage = true;
    }

    if (cursor < html.length) pieces.push(html.slice(cursor));
    if (changedPage) {
      fs.writeFileSync(file, pieces.join(""), "utf8");
      changedPages += 1;
    }
  }
  return { changedLinks, changedPages };
}

// ---------------------------------------------------------------------------
// Publish
// ---------------------------------------------------------------------------
function publishBuilds(builds) {
  const mergedDir = path.join(BUILD_ROOT, "publish");
  fs.rmSync(mergedDir, { recursive: true, force: true });
  fs.mkdirSync(mergedDir, { recursive: true });

  for (const build of builds) {
    const destination = path.join(mergedDir, build.output);
    copyDirectoryContents(build.outputDir, destination);
  }

  const linkStats = rewriteCrossSiteLinks(mergedDir);
  console.log(
    `[tbf] Cross-site links rewritten: ${linkStats.changedLinks} links in ${linkStats.changedPages} pages`,
  );

  const backupDir = path.join(BUILD_ROOT, "public-before");
  fs.rmSync(backupDir, { recursive: true, force: true });
  const hadPublic = fs.existsSync(PUBLIC_DIR);
  if (hadPublic) fs.renameSync(PUBLIC_DIR, backupDir);
  try {
    fs.renameSync(mergedDir, PUBLIC_DIR);
  } catch (error) {
    if (hadPublic && fs.existsSync(backupDir) && !fs.existsSync(PUBLIC_DIR)) {
      fs.renameSync(backupDir, PUBLIC_DIR);
    }
    throw error;
  }
  fs.rmSync(backupDir, { recursive: true, force: true });
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------
function main() {
  if (!fs.existsSync(CONFIG_FILE)) throw new Error(`Missing ${CONFIG_FILE}`);
  if (!fs.existsSync(QUARTZ_CLI)) throw new Error(`Missing ${QUARTZ_CLI}`);

  const originalConfig = fs.readFileSync(CONFIG_FILE, "utf8");
  let baseConfig;
  try {
    baseConfig = YAML.parse(originalConfig);
  } catch (error) {
    throw new Error(`Cannot parse quartz.config.yaml: ${error.message}`);
  }

  const selected = SITE_DEFINITIONS.map((site) => ({
    ...site,
    available: Boolean(findRootIndex(path.join(REPO_ROOT, site.source))),
  }));

  const missingRequired = selected.filter((site) => site.required && !site.available);
  if (missingRequired.length > 0) {
    throw new Error(
      `Required site content has no root Index.md: ${missingRequired
        .map((site) => site.source)
        .join(", ")}`,
    );
  }
  for (const site of selected.filter((candidate) => !candidate.available)) {
    console.log(`[tbf] Not building ${site.id}: no root Index.md under ${site.source}`);
  }

  const builds = [];
  try {
    for (const site of selected.filter((candidate) => candidate.available)) {
      builds.push(buildSite(site, baseConfig));
    }
    if (builds.length === 0) throw new Error("No sites were selected for building");
    publishBuilds(builds);
  } finally {
    fs.writeFileSync(CONFIG_FILE, originalConfig, "utf8");
  }

  console.log(
    `[tbf] Published: ${builds
      .map((build) => `${build.route} (${build.pageCount} pages)`)
      .join(", ")} -> ${path.relative(REPO_ROOT, PUBLIC_DIR) || "."}`,
  );
}

try {
  main();
} catch (error) {
  console.error(`[tbf] Build failed: ${error.stack ?? error.message}`);
  process.exitCode = 1;
}
