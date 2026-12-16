import { InitColorSchemeScript, ThemeProvider } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "../components/internal/Header";
import { SlackIcon } from "../components/internal/icons/SlackIcon";
import { theme } from "../components/theme";
import { docs } from "../lib/docs";
import { packages } from "../lib/packages";
import { brandPath, repository } from "../lib/site";
import "./global.css";

export const metadata: Metadata = {
  title: { default: "Enterwell UI", template: "%s · Enterwell UI" },
  description:
    "React components and hooks from Enterwell, with live examples and TypeScript source.",
  icons: {
    icon: [
      { url: `${brandPath}/ew-logomark-color-positive-256.svg`, type: "image/svg+xml" },
      {
        url: `${brandPath}/ew-logomark-color-negative-256.svg`,
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  openGraph: { images: [`https://enterwell.github.io${brandPath}/image-enterwell-logo.png`] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="class" defaultMode="dark" />
        <AppRouterCacheProvider options={{ key: "css", enableCssLayer: true }}>
          <ThemeProvider theme={theme} defaultMode="dark">
            <a className="skip" href="#main">
              Skip to content
            </a>
            <Header docs={docs} packages={packages.map(({ id, name }) => ({ id, name }))} />
            <main id="main">{children}</main>
            <footer className="site-footer wrap">
              <span>
                © {new Date().getFullYear()} <a href="https://enterwell.net">Enterwell d.o.o.</a>
              </span>
              <Link href="/about">About</Link>
              <a href={`${repository}/blob/stage/LICENSE`}>MIT License</a>
              <a href="https://enterwell.slack.com/archives/C03MRCRLFC0">
                <SlackIcon width={16} height={16} /> Slack
              </a>
            </footer>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
