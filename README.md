<h1 align="center">
  <a style="display: inline-block;" href="https://enterwell.net" target="_blank">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://enterwell.net/wp-content/uploads/2023/05/ew-logomark-monochrome-negative-256.x71089.svg">
      <img width="128" height="128" alt="logo" src="https://enterwell.net/wp-content/uploads/2023/05/ew-logomark-monochrome-positive-256.x71089.svg">
    </picture>
  </a>
  <p>Enterwell UI</p>
</h1>

<p align="center">
    Collection of UI packages used for Enterwell projects.
</p>

## What's inside?

This repository includes the following:

### Packages

- `@enterwell/react-ui` [![npm version](https://badge.fury.io/js/@enterwell%2Freact-ui.svg)](https://badge.fury.io/js/@enterwell%2Freact-ui) - React component library
- `@enterwell/react-hooks` [![npm version](https://badge.fury.io/js/@enterwell%2Freact-hooks.svg)](https://badge.fury.io/js/@enterwell%2Freact-hooks) - React hooks library
- `@enterwell/react-mui-hooks` [![npm version](https://badge.fury.io/js/@enterwell%2Freact-mui-hooks.svg)](https://badge.fury.io/js/@enterwell%2Freact-mui-hooks) - React MUI hooks library

#### Other (not published)

- `docs` - Documentation app (built with [nextra](https://nextra.site/)) available at [enterwell.github.io/ui](https://enterwell.github.io/ui/)
- `tsconfig` - `tsconfig.json`s used throughout the monorepo

## Development

### Requirements

- [Node.js 26](https://nodejs.org/en/download)
- [pnpm 12](https://pnpm.io/installation) using the version pinned in `package.json`
- [Visual Studio Code](https://code.visualstudio.com/) (optional)

Open workspace file `ui.code-workspace` with VS Code or your favorite editor.

### Build

To build all apps and packages, run the following command:

```bash
pnpm install --frozen-lockfile
pnpm build
```

The libraries use tsdown to produce ESM and TypeScript declarations. The docs use
Next.js with Webpack for Nextra's custom MDX plugins. The static export and
Pagefind index are in `apps/docs/out`.

### Checks

Run these commands from the workspace root after building the libraries.

```bash
pnpm lint
pnpm typecheck
pnpm test
```

Biome uses the root `biome.json` for the docs, libraries, tests, and generators.
Use `pnpm exec biome lint --write .` to apply safe fixes.

### Develop

**Note:** Run `pnpm build` before `pnpm dev` to ensure that all packages have required files built and ready.

To develop all apps and packages, run the following command:

```bash
pnpm i
pnpm dev
```

#### Code generator

Run following command (from root) and select appropriate generator and modify generated files.

```bash
pnpm turbo gen
```

Available generators:

| Generator | Description | Command |
|-----------|-------------|---------|
| component | Creates react component in `react-ui` package along with basic documentation. | `pnpm turbo gen component` |
| react-hook | Creates react hook in `react-hooks` package along with basic documentation. | `pnpm turbo gen react-hook` |
| react-mui-hook | Creates react hook in `react-mui-hooks` package along with basic documentation. | `pnpm turbo gen react-mui-hook` |
