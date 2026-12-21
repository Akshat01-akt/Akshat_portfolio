// Windows Smart App Control can block Next's native compiler (an unsigned .node file).
// Next then falls back to its WebAssembly compiler, which it expects in next/wasm.
// This copies the npm-installed WASM package there. It does nothing where the native one loads.
import { cpSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
if (process.platform === "win32") {
  try {
    require(`@next/swc-win32-${process.arch}-msvc`);
  } catch {
    const from = dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
    const to = join(dirname(require.resolve("next/package.json")), "wasm", "@next", "swc-wasm-nodejs");
    if (!existsSync(join(to, "wasm.js"))) cpSync(from, to, { recursive: true });
    console.log("Native Next.js compiler is unavailable here. Using the WebAssembly compiler.");
  }
}
