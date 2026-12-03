import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time and nothing revalidates, so the
// read-only static-assets cache is enough (no KV / R2 / queue needed).
// Without an incremental cache OpenNext cannot find the prerendered HTML and
// re-renders each page on every request, which blows the free plan's 10 ms CPU
// limit. Cache interception answers cached pages from the routing layer, before
// the Next server is loaded at all.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
