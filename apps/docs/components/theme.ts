"use client";

import { createTheme } from "@mui/material";
import { docsFontFamily } from "../src/fonts";

const primary = { main: "#D9452D", dark: "#792213", contrastText: "#F3F3F3" };

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: { palette: { primary, background: { default: "#F3F3F3" } } },
    dark: { palette: { primary, background: { default: "#09090B" } } },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: ({ color, variant, disabled }) =>
                !disabled && color === "primary" && variant !== "contained",
              style: { color: "var(--active)" },
            },
            {
              props: ({ color, variant, disabled }) =>
                !disabled && variant === "contained" && (color === "primary" || color === "error"),
              style: {
                backgroundColor: "var(--ew-red-gradient)",
                color: "var(--ew-white)",
                "&:hover": { backgroundColor: "var(--ew-red-dark)" },
              },
            },
          ],
        },
      },
    },
  },
  typography: { fontFamily: docsFontFamily },
});
