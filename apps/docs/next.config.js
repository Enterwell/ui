import createMDX from "@next/mdx";
import { fileURLToPath } from "node:url";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkFrontmatter from "remark-frontmatter";
import { basePath } from "./lib/site.js";
import { rehypeComponent } from "./lib/rehype-component.js";

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkFrontmatter],
    rehypePlugins: [
      rehypeSlug,
      rehypeComponent,
      [
        rehypePrettyCode,
        {
          theme: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
          keepBackground: false,
          bypassInlineCode: true,
          filterMetaString: (meta) => meta.replace("filename=", "title="),
        },
      ],
    ],
  },
});

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  basePath,
  trailingSlash: true,
  devIndicators: false,
  webpack(config) {
    config.module.rules.push({
      test: /\.mdx$/,
      enforce: "post",
      loader: fileURLToPath(new URL("./lib/track-sources.cjs", import.meta.url)),
    });
    return config;
  },
};

export default withMDX(config);
