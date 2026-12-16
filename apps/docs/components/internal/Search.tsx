"use client";

import { ArrowUpRight, FileText, Search as SearchIcon, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Doc } from "../../lib/docs";
import { basePath } from "../../lib/site";

type Match = { data(): Promise<{ meta: { path: string } }> };

async function searchContent(query: string) {
  // Pagefind is generated after static export and served alongside the site.
  const bundle = `${basePath}/pagefind/pagefind.js`;
  const pagefind = await import(/* webpackIgnore: true */ bundle);
  const { results }: { results: Match[] } = await pagefind.search(query);
  return Promise.all(results.slice(0, 15).map(async (result) => (await result.data()).meta.path));
}

export function Search({ docs, onOpen }: { docs: Doc[]; onOpen: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl K");
  const [value, setValue] = useState("");
  const [matches, setMatches] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const query = value.trim().toLowerCase();
  const show = useCallback(() => {
    onOpen();
    dialog.current?.showModal();
    input.current?.focus();
  }, [onOpen]);

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcutLabel("⌘ K");
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        show();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [show]);

  useEffect(() => {
    if (!query || process.env.NODE_ENV !== "production") return;
    let cancelled = false;
    setPending(true);
    const timer = setTimeout(async () => {
      try {
        const paths = await searchContent(query);
        if (!cancelled) setMatches(paths);
      } catch {
        // Title search also works offline or before the index is deployed.
      } finally {
        if (!cancelled) setPending(false);
      }
    }, 120);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const pages = docs.filter((doc) =>
    query
      ? `${doc.group} ${doc.title}`.toLowerCase().includes(query)
      : doc.title === "Installation",
  );
  for (const path of matches) {
    const doc = docs.find((doc) => doc.href === path);
    if (doc && !pages.includes(doc)) pages.push(doc);
  }

  return (
    <>
      <button type="button" className="search-trigger" onClick={show} aria-haspopup="dialog">
        <SearchIcon size={17} />
        <span>Search docs</span>
        <kbd>{shortcutLabel}</kbd>
      </button>
      <dialog
        className="search-dialog"
        aria-label="Search documentation"
        ref={dialog}
        onClose={() => {
          setValue("");
          setMatches([]);
        }}
        onPointerDown={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(event) => {
          const links = Array.from(event.currentTarget.querySelectorAll("a"));
          const current =
            event.target instanceof HTMLAnchorElement ? links.indexOf(event.target) : -1;
          if (event.key === "Enter" && event.target === input.current) {
            links[0]?.click();
          } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const next =
              current === -1 && event.key === "ArrowUp"
                ? links.length - 1
                : current + (event.key === "ArrowDown" ? 1 : -1);
            (links[next] ?? input.current)?.focus();
          }
        }}
      >
        <div className="search-field">
          <SearchIcon size={20} />
          <input
            ref={input}
            placeholder="Search documentation..."
            value={value}
            aria-label="Search documentation"
            onChange={(event) => {
              setValue(event.target.value);
              setMatches([]);
            }}
          />
          <button
            className="icon-btn"
            type="button"
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        <div className="results">
          <p role="status">
            {!query
              ? "Quick links"
              : pages.length
                ? "Results"
                : pending
                  ? "Searching…"
                  : "No results found"}
          </p>
          {pages.map((doc) => (
            <Link key={doc.href} href={doc.href} onClick={() => dialog.current?.close()}>
              <FileText size={17} />
              <span>
                {doc.title} <small>{doc.group}</small>
              </span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </dialog>
    </>
  );
}
