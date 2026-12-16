"use client";

import GitHub from "@mui/icons-material/GitHub";
import { useColorScheme } from "@mui/material/styles";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Doc } from "../../lib/docs";
import { repository } from "../../lib/site";
import { BrandLogo } from "./BrandLogo";
import { Search } from "./Search";

type HeaderProps = {
  docs: Doc[];
  packages: { id: string; name: string }[];
};

export function Header({ docs, packages }: HeaderProps) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { mode, systemMode, setMode } = useColorScheme();
  const dark = (mode === "system" ? systemMode : mode) === "dark";
  const closeMenu = useCallback(() => setOpen(false), []);
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus();
    function handleClick(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenu();
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
        menuToggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, closeMenu]);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <Link href="/" className="brand" onClick={closeMenu}>
          <BrandLogo />
          <span className="brand-product">UI</span>
        </Link>
        <nav id="primary-nav" aria-label="Main" data-open={open}>
          <Link href="/" aria-current={path === "/" ? "page" : undefined} onClick={closeMenu}>
            Overview
          </Link>
          {packages.map(({ id, name }) => (
            <Link
              key={id}
              href={`/${id}/about`}
              aria-current={path.startsWith(`/${id}/`) ? "location" : undefined}
              onClick={closeMenu}
            >
              {name}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          <Search docs={docs} onOpen={closeMenu} />
          <a href={repository} className="icon-btn github" aria-label="GitHub">
            <GitHub style={{ fontSize: 21 }} />
          </a>
          <button
            type="button"
            className="icon-btn"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setMode(dark ? "light" : "dark")}
          >
            <Sun size={20} className="sun" />
            <Moon size={20} className="moon" />
          </button>
          <button
            ref={menuToggle}
            type="button"
            className="icon-btn menu-toggle"
            aria-label="Toggle navigation"
            aria-controls="primary-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
