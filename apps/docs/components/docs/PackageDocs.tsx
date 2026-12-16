import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { references } from "../../lib/docs";
import { packages } from "../../lib/packages";
import { NpmIcon } from "../internal/icons/NpmIcon";

type PackageProps = { metadata: (typeof packages)[number]["metadata"] };

function NpmLink({ name, version }: { name: string; version: string }) {
  return (
    <a className="npm-link" href={`https://www.npmjs.com/package/${name}`}>
      <NpmIcon width={30} height={30} /> {name}
      <code>{version}</code>
      <ArrowUpRight size={16} />
    </a>
  );
}

export function PackageDescription({ metadata }: PackageProps) {
  const pkg = packages.find((pkg) => pkg.metadata.name === metadata.name);
  if (!pkg) return null;
  return (
    <>
      <p>{pkg.description}</p>
      <NpmLink name={metadata.name} version={`v${metadata.version}`} />
      <h2 id="start">Get started</h2>
      <div className="reference-list">
        <Link href={`/${pkg.id}/getting-started`}>
          Quick start <ArrowRight size={16} />
        </Link>
        <Link href={`/${pkg.id}/getting-started/installation`}>
          Installation <ArrowRight size={16} />
        </Link>
      </div>
      <h2 id="reference">{pkg.section}</h2>
      <ReferenceList id={pkg.id} />
    </>
  );
}

export function PackagePeerDependencies({ metadata }: PackageProps) {
  return Object.entries(metadata.peerDependencies).map(([name, version]) => (
    <NpmLink key={name} name={name} version={version} />
  ));
}

export function ReferenceList({ id }: { id: string }) {
  return (
    <div className="reference-list">
      {references(id).map(({ href, title }) => (
        <Link key={href} href={href}>
          {title}
          <ArrowRight size={16} />
        </Link>
      ))}
    </div>
  );
}
