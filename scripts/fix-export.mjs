// Next 16 static export writes segment prefetch files as `__next.<seg>/__PAGE__.txt`
// but the client requests `__next.<seg>.__PAGE__.txt`. Copy each one to the
// flat name so client-side navigation finds it on a plain static host.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = new URL("../out", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(full, dir);
    else walk(full);
  }
}

function flatten(segDir, parent) {
  const stack = [segDir];
  while (stack.length) {
    const dir = stack.pop();
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) stack.push(full);
      else {
        const flat = relative(parent, full).split(sep).join(".");
        copyFileSync(full, join(parent, flat));
      }
    }
  }
}

walk(OUT);
console.log("export: segment prefetch files flattened");
