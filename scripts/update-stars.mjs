// Rewrites the `stars:` field of every project in src/content/work that has a `repo:`.
// Run daily by .github/workflows/update-stars.yml; GITHUB_TOKEN avoids the anonymous rate limit.
import { readdir, readFile, writeFile } from "node:fs/promises";

const directory = new URL("../src/content/work/", import.meta.url);
const headers = { Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

for (const file of (await readdir(directory)).filter((name) => name.endsWith(".md"))) {
  const url = new URL(file, directory);
  const source = await readFile(url, "utf8");
  const repo = source.match(/^repo:[ \t]*"([^"]+)"/m)?.[1];
  if (!repo) continue;

  const response = await fetch(`https://api.github.com/repos/${repo}`, { headers });
  if (!response.ok) throw new Error(`${repo}: GitHub returned ${response.status}`);
  const { stargazers_count: stars } = await response.json();
  if (!Number.isInteger(stars)) throw new Error(`${repo}: no star count in the response`);

  const updated = source.replace(/^stars:[ \t]*\d+/m, `stars: ${stars}`);
  if (updated !== source) {
    await writeFile(url, updated);
    console.log(`${repo}: ${stars} stars`);
  }
}
