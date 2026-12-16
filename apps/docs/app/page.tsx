import GitHub from "@mui/icons-material/GitHub";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PackagesList } from "../components/internal/PackagesList";
import { StackIllustration } from "../components/internal/StackIllustration";
import { repository } from "../lib/site";
import "./home.css";

export default function Home() {
  return (
    <div className="wrap home" data-pagefind-body>
      <section className="hero">
        <div className="hero-copy">
          <h1>
            Enterwell <span>UI</span>
          </h1>
          <p>React components and hooks for building consistent interfaces with Material UI.</p>
          <div className="hero-actions">
            <Link className="action primary" href="/react-ui/getting-started">
              Get started <ArrowRight size={18} />
            </Link>
            <a className="action" href={repository}>
              <GitHub fontSize="small" /> View on GitHub
            </a>
          </div>
        </div>
        <StackIllustration />
      </section>
      <section aria-labelledby="packages">
        <h2 id="packages">Packages</h2>
        <PackagesList />
      </section>
    </div>
  );
}
