import { evaluateSync } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";

// Render Markdown from the libraries' API comments at build time.
export function Mdx({ children }: { children?: string }) {
  if (!children) return null;
  const { default: Content } = evaluateSync(children, { ...runtime, development: false });
  return <Content />;
}
