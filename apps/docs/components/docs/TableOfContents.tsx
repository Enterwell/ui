"use client";

import { useEffect, useState } from "react";

export function TableOfContents() {
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".prose :is(h2,h3)[id]"));
    setHeadings(sections);
    const sidebar = document.querySelector<HTMLElement>(".sidebar");
    const current = sidebar?.querySelector<HTMLElement>("[aria-current]");
    if (sidebar && current && current.offsetTop + current.offsetHeight > sidebar.clientHeight) {
      sidebar.scrollTop = current.offsetTop - sidebar.clientHeight / 2;
    }

    function updateSection() {
      const root = document.documentElement;
      const top = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) + 1;
      const atEnd =
        window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 1;
      const section = atEnd
        ? sections.at(-1)
        : sections.findLast((heading) => heading.getBoundingClientRect().top <= top);
      setActive(section?.id ?? sections[0]?.id ?? "");
    }
    updateSection();
    window.addEventListener("scroll", updateSection);
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  if (headings.length === 0) return null;
  return (
    <nav className="toc" aria-label="On this page">
      <strong>On this page</strong>
      {headings.map(({ id, tagName, textContent }) => (
        <a
          key={id}
          href={`#${id}`}
          className={tagName === "H3" ? "subheading" : undefined}
          aria-current={active === id ? "location" : undefined}
        >
          {textContent}
        </a>
      ))}
    </nav>
  );
}
