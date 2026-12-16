"use client";

import { Check, Copy, X } from "lucide-react";
import { type ComponentProps, useEffect, useRef, useState } from "react";

export function CopyButton({ text, label }: { text: string | (() => string); label: string }) {
  const [status, setStatus] = useState<"copied" | "failed">();
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(undefined), 1800);
    return () => clearTimeout(timer);
  }, [status]);

  const message = status ? (status === "copied" ? "Copied" : "Copy failed") : label;
  return (
    <button
      type="button"
      className="icon-btn copy-btn"
      aria-label={message}
      title={message}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(typeof text === "string" ? text : text());
          setStatus("copied");
        } catch {
          setStatus("failed");
        }
      }}
    >
      {status === "copied" ? (
        <Check size={16} />
      ) : status === "failed" ? (
        <X size={16} />
      ) : (
        <Copy size={16} />
      )}
      <span className="sr-only" role="status">
        {status && message}
      </span>
    </button>
  );
}

export function CodeBlock(props: ComponentProps<"pre">) {
  const pre = useRef<HTMLPreElement>(null);
  return (
    <div className="code-block">
      <pre {...props} ref={pre} />
      <CopyButton text={() => pre.current?.textContent.trimEnd() ?? ""} label="Copy code" />
    </div>
  );
}
