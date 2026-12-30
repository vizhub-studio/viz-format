import assert from "node:assert/strict";
import { readViz, writeViz, inspectCapabilities } from "@vizhub/viz-format";

const input = {
  title: "Packed consumer",
  entry: "index.html",
  runtime: { package: "@vizhub/runtime", version: "5.5.0", mode: "html" },
  dependencies: [],
  limitations: [],
  files: [
    { path: "index.html", role: "source", bytes: new TextEncoder().encode("<main>Hello</main>") },
    { path: "data/demo.bin", role: "data", bytes: Uint8Array.of(0, 255, 128) },
  ],
};
const result = await readViz(await writeViz(input));
assert.equal(result.manifest.title, input.title);
assert.deepEqual(result.files.get("data/demo.bin"), input.files[1].bytes);
assert.equal(inspectCapabilities(result.manifest, { roles: ["source", "data"] }).supported, true);
