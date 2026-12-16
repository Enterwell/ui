import { rehypeComponent } from './lib/rehype-component.js';
import nextra from 'nextra';

// Keep server-side builds independent of Node's localStorage implementation.
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: undefined
});

const withNextra = nextra({
  mdxOptions: {
    rehypePlugins: [
      rehypeComponent
    ]
  },
  defaultShowCopyCode: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: "/ui",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'enterwell.net',
        pathname: '/wp-content/uploads/**'
      }
    ]
  }
}

export default withNextra(nextConfig);
