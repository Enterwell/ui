import Link from "next/link";
import type { ComponentProps } from "react";
import { CodeBlock } from "./components/docs/CodeBlock";

function MarkdownLink({ href, children, ...props }: ComponentProps<"a">) {
  return href?.startsWith("/") ? (
    <Link href={href} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

export function useMDXComponents() {
  return { pre: CodeBlock, a: MarkdownLink };
}
