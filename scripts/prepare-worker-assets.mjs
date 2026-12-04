// Publish build-time pages alongside the other immutable build outputs. This also
// makes direct Wrangler dry runs and local runtime tests use the full asset set.
import { cp } from "node:fs/promises";
import { CACHE_DIR } from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

await cp(".open-next/cache", ".open-next/assets/" + CACHE_DIR, { recursive: true });
