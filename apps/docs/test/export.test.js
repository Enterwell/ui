import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

test("GitHub Pages serves both Enterwell logos on every exported route", () => {
  const logos = ["positive", "negative"].map((variant) => {
    const file = `ew-logo-horizontal-color-${variant}-256.svg`;
    assert.match(readFileSync(join("out", "brand", file), "utf8"), /<svg\b/);
    return `/ui/brand/${file}`;
  });

  const routes = globSync("**/*.mdx", { cwd: "content" }).map((file) => file.slice(0, -4));
  for (const route of ["", ...routes]) {
    const file = join("out", route, "index.html");
    const html = readFileSync(file, "utf8");
    const header = html.match(/<header\b.*?<\/header>/s)?.[0];
    for (const logo of logos) {
      assert.ok(header?.includes(`src="${logo}"`), `${file} is missing the logo at ${logo}`);
    }
  }
});
