# Viz Format

A portable, editable `.viz` document is a ZIP of authored source, project data and assets, with a versioned `viz.json` manifest at its root. External libraries are referenced, not bundled. Reading a file neither fetches dependencies nor runs code.

[Format specification and compatibility rules](FORMAT.md) · [Shared manifest types](https://github.com/vizhub-studio/viz-types) · [MIT license](LICENSE)

## Use the package

After its initial npm release, install `@vizhub/viz-format`. The codec is dependency-free ESM for Node 20+ and modern browsers in a secure context. It provides no renderer or CLI.

```js
import { readViz, writeViz } from "@vizhub/viz-format";

const bytes = await writeViz({
  title: "My first viz",
  entry: "index.html",
  runtime: { package: "@vizhub/runtime", version: "5.5.0", mode: "html" },
  dependencies: [],
  limitations: [],
  files: [{
    path: "index.html",
    role: "source",
    bytes: new TextEncoder().encode("<h1>Hello</h1>"),
  }],
});
const { manifest, files } = await readViz(bytes);
console.log(manifest.title, files.get(manifest.entry));
```

## Develop and release

Run `npm test` from this checkout; no dependency installation is needed for the codec or its unit tests. CI also installs the actual packed tarball into a clean consumer, tests its public import, and checks its declarations against `@vizhub/viz-types@1.2.0`.

Package releases use semver independently of the archive schema version. Review `npm pack --dry-run` and CI before a maintainer publishes. CI never publishes. Distributors should not assume that parsing a document authorizes executing its contents.

This implementation originated in [Viz Types #13](https://github.com/vizhub-studio/viz-types/pull/13) and was recovered on main in [#15](https://github.com/vizhub-studio/viz-types/pull/15).
