import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, Pencil } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TableOfContents } from "../../components/docs/TableOfContents";
import { docs, references } from "../../lib/docs";
import { packages } from "../../lib/packages";
import { repository } from "../../lib/site";
import "./docs.css";

type PageProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return docs.map(({ href }) => ({ slug: href.slice(1).split("/") }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs.find(({ href }) => href === `/${slug.join("/")}`);
  if (!doc) notFound();
  return {
    title:
      doc.group === "Enterwell UI" || doc.title === doc.group
        ? doc.title
        : `${doc.title} · ${doc.group}`,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const path = slug.join("/");
  const href = `/${path}`;
  if (!docs.some((doc) => doc.href === href)) notFound();
  const { default: Content } = await import(`../../content/${path}.mdx`);
  const pkg = packages.find(({ id }) => id === slug[0]);
  const guides = [
    { href: `/${slug[0]}/about`, title: "Overview" },
    { href: `/${slug[0]}/getting-started`, title: "Getting started" },
    { href: `/${slug[0]}/getting-started/installation`, title: "Installation" },
  ];
  const entries = references(slug[0]);
  const pages = [...guides, ...entries];
  const index = pages.findIndex((doc) => doc.href === href);
  const previous = pages[index - 1];
  const next = index >= 0 ? pages[index + 1] : undefined;

  const links = pkg && (
    <>
      <strong>{pkg.name}</strong>
      {guides.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={link.href === href ? "page" : undefined}
        >
          {link.title}
        </Link>
      ))}
      <strong>
        <Link href={`/${pkg.id}/${pkg.section.toLowerCase()}`}>{pkg.section}</Link>
      </strong>
      {entries.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={link.href === href ? "page" : undefined}
        >
          {link.title}
        </Link>
      ))}
    </>
  );

  return (
    <div className={`wrap docs-layout${pkg ? "" : " about-page"}`}>
      {pkg && (
        <>
          <nav className="sidebar" aria-label="Documentation">
            {links}
          </nav>
          <details className="mobile-sidebar">
            <summary>
              <BookOpen size={16} /> {pkg.name} documentation <ChevronDown size={16} />
            </summary>
            <nav aria-label="Documentation">{links}</nav>
          </details>
        </>
      )}
      <div className="article-column">
        <article className="prose" data-pagefind-body data-pagefind-meta={`path:${href}`}>
          <Content />
        </article>
        <a className="edit-link" href={`${repository}/edit/stage/apps/docs/content/${path}.mdx`}>
          <Pencil size={14} /> Edit this page on GitHub
        </a>
        {pkg && (
          <nav className="pager" aria-label="Previous and next pages">
            {previous && (
              <Link href={previous.href}>
                <ArrowLeft size={16} /> {previous.title}
              </Link>
            )}
            {next && (
              <Link href={next.href}>
                {next.title} <ArrowRight size={16} />
              </Link>
            )}
          </nav>
        )}
      </div>
      <TableOfContents key={path} />
    </div>
  );
}
