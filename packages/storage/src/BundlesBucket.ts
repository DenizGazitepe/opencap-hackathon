import * as Cloudflare from "@alchemy.run/cloudflare";

/**
 * Private R2 bucket holding the raw OKF Markdown files of every registered
 * knowledge bundle at `<group>/<name>/<path>`.
 */
export const BundlesBucket = Cloudflare.R2.Bucket("BundlesBucket", {});
