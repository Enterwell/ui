# Enterwell UI documentation

The [documentation site](https://enterwell.github.io/ui/) uses the Next.js App Router and MDX. GitHub Pages serves the static export at `/ui/`.

## Local development

Run these commands from the workspace root with the pinned Node.js and pnpm versions.

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm --filter docs dev
```

Open [localhost:3000/ui/](http://localhost:3000/ui/). The initial build creates the library bundles, API comments, and package metadata used by the docs. Rebuild a library when its API or package metadata changes.

## Authoring

- Add a page under `content/` with a single Markdown `#` heading. The file path determines its URL. The heading supplies the page title and search label.
- Run the workspace generators to add a component or hook with an MDX reference page and a client example. The sidebar lists the files in each package's `components/` or `hooks/` directory.
- Use `ComponentWithSource` to show an interactive example and its TypeScript source. Wrap lines with `// @highlight-start` and `// @highlight-end` to emphasize them.
- Use root-relative links such as `/react-ui/about` in Markdown. Next.js adds the deployment prefix.

## Production build

Run `pnpm build` from the workspace root. The docs build writes directory indexes to `apps/docs/out/`, generates the Pagefind index, and checks that every page references both local header logos under `/ui/brand/`. Search by page title works in development. Full-text search uses the production index at `/ui/pagefind/`.

## Brand assets

The header and SideNav example use Enterwell’s [horizontal logos](https://enterwell.net/branding/logo-horizontal/). The illustration and favicons use the [logomarks](https://enterwell.net/branding/logomark/). The positive and negative SVGs include an accessible title and live in `public/brand/` so production does not depend on external image hosting.

The UI uses [Enterwell’s palette and typography](https://enterwell.net/branding/) with locally bundled League Spartan. The red in the official SVGs differs slightly from the UI swatch. Keep the artwork unchanged.
