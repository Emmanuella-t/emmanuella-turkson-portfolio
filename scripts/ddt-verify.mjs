/**
 * Confirms the manifest matches the files on GitHub at the pinned commit.
 *   npm run ddt:verify
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const root = path.resolve(import.meta.dirname, "..", "src", "vendor", "decision-debt-tracker");
const { repo, commit, files } = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
let failed = 0;
for (const [file, hash] of Object.entries(files)) {
  const res = await fetch(`https://raw.githubusercontent.com/${repo}/${commit}/${file}`);
  const got = res.ok ? createHash("sha256").update(Buffer.from(await res.arrayBuffer())).digest("hex") : `HTTP ${res.status}`;
  const ok = got === hash;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${file}${ok ? "" : ` (${got})`}`);
}
if (failed) process.exit(1);
console.log(`All ${Object.keys(files).length} files match GitHub at ${commit.slice(0, 7)}.`);
