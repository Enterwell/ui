import { ArrowUpRight, Box, Braces, Layers } from "lucide-react";
import Link from "next/link";
import { packages } from "../../lib/packages";
import { CopyButton } from "../docs/CodeBlock";

const icons = { "react-ui": Box, "react-hooks": Braces, "react-mui-hooks": Layers };

export function PackagesList() {
  return (
    <div className="package-grid">
      {packages.map(({ id, name, description, metadata }) => {
        const Icon = icons[id];
        return (
          <article className={`package-card ${id}`} key={id}>
            <div className="package-top">
              <span className="package-icon">
                <Icon size={25} strokeWidth={1.85} />
              </span>
              <ArrowUpRight size={20} />
            </div>
            <h3>
              <Link href={`/${id}/about`}>{name}</Link>
              <span className="version">v{metadata.version}</span>
            </h3>
            <p>{description}</p>
            <div className="package-command">
              <code>
                <span>$</span> pnpm add {metadata.name}
              </code>
              <CopyButton
                label={`Copy ${name} install command`}
                text={`pnpm add ${metadata.name}`}
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}
