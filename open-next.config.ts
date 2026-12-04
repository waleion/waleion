import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Public content is regenerated with each release. Forms always run on the Worker.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
