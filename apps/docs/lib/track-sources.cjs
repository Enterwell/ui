const { resolve } = require("node:path");

// rehypeComponent embeds source text read from disk. Webpack otherwise only
// tracks the MDX imports and can reuse stale snippets when just the TSX changes.
module.exports = function trackSources(source, map) {
  for (const [, file] of source.matchAll(/\b__src__["']?\s*:\s*["']([^"']+)["']/g)) {
    const relative = file.startsWith("/packages/") ? `../..${file}` : file;
    this.addDependency(resolve(this.rootContext, relative));
  }
  this.callback(null, source, map);
};
