import { readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
import { packages } from "./packages";

export type Doc = {
  href: string;
  title: string;
  group: string;
};

const root = join(process.cwd(), "content");

// New MDX pages, including those created by the workspace generators, are
// automatically included in the static export, sidebar, and command menu.
export const docs = readdirSync(root, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".mdx"))
  .sort()
  .map((file): Doc => {
    const href = `/${file.slice(0, -4).split(sep).join("/")}`;
    const source = readFileSync(join(root, file), "utf8");
    const title = source.match(/^# (.+)$/m)?.[1];
    if (!title) throw new Error(`Missing page heading in ${file}`);
    const pkg = packages.find(({ id }) => href.startsWith(`/${id}/`));
    return { href, title, group: pkg?.name ?? "Enterwell UI" };
  });

export function references(id: string) {
  return docs.filter(
    ({ href }) => href.startsWith(`/${id}/components/`) || href.startsWith(`/${id}/hooks/`),
  );
}
