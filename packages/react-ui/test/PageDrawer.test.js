import assert from "node:assert/strict";
import { test } from "node:test";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PageDrawer } from "../build/test/PageDrawer.js";

const theme = createTheme({ zIndex: { drawer: 1220 } });

function drawerZIndex(sx) {
  const drawer = createElement(PageDrawer, { slots: { root: { sx } } }, "Details");
  const html = renderToStaticMarkup(createElement(ThemeProvider, { theme }, drawer));
  const root = html.match(/\{[^{}]*position:sticky;[^{}]*\}/)?.[0];
  assert.ok(root, "expected a sticky drawer root");
  // MUI can emit several declarations when composing sx arrays. The last one wins.
  return Array.from(root.matchAll(/z-index:(\d+);/g), (match) => Number(match[1])).at(-1);
}

test("PageDrawer uses the theme's drawer layer above positioned page content", () => {
  assert.equal(drawerZIndex(), theme.zIndex.drawer);
});

test("PageDrawer respects root z-index overrides in every sx form", () => {
  const aboveDrawer = (theme) => ({ zIndex: theme.zIndex.drawer + 1 });
  assert.equal(drawerZIndex({ zIndex: 1230 }), 1230);
  assert.equal(drawerZIndex(aboveDrawer), 1221);
  assert.equal(drawerZIndex([{ zIndex: 1230 }, false, aboveDrawer]), 1221);
});
