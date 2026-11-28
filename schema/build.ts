// npm run schema                      writes schema/out/, the copies beside the skills and the limits blocks
// npm run schema -- --studio <dir>    also copies the files into a CardPress checkout
// npm run schema -- --check           writes nothing; fails if a file is stale

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { outputs, placed, stale, writingFiles } from "./generate.ts";

const write = (path: string, text: string) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
};

if (process.argv.includes("--check")) {
  const old = stale();
  if (old.length) {
    console.error(`Stale, run npm run schema: ${old.join(", ")}`);
    process.exit(1);
  }
} else {
  const top = fileURLToPath(new URL("../", import.meta.url));
  const changed = stale();
  for (const [path, text] of Object.entries(placed())) write(join(top, path), text);
  console.log(changed.length ? `Wrote ${changed.join(", ")}` : "Everything was current.");

  const at = process.argv.indexOf("--studio");
  if (at >= 0) {
    const studio = process.argv[at + 1];
    if (!studio || !existsSync(join(studio, "internal", "content"))) throw new Error("--studio needs the path of a CardPress checkout");
    // the server embeds the schemas; the web app imports the models
    const files = outputs();
    for (const name of ["content.schema.json", "tools.schema.json"]) write(join(studio, "internal", "content", name), files[name]);
    for (const name of ["content.ts", "content.schema.json"]) write(join(studio, "web", "src", "lib", "content", name), files[name]);
    // the writing contracts: the server's save tools and requests are held to them
    for (const name of Object.keys(writingFiles())) write(join(studio, "internal", "content", "writing", name), files[name]);
    console.log(`Copied into ${studio}`);
  }
}
