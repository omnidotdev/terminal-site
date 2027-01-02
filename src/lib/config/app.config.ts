/**
 * Application configuration.
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`).
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "omni-terminal",
  name: "Omni Terminal",
  // Catalog symbol, mirrors the omni-api catalog SSOT (`products.ts` `icon`)
  icon: "⎉",
  tagline: "Your Aperture to the Universe",
  description:
    "A free, open source terminal for macOS, Linux, Windows, Android and the browser. Built in Rust and drawn by your graphics card.",
  keywords: [
    "terminal",
    "terminal emulator",
    "GPU",
    "rust",
    "developer tools",
    "devtools",
    "open source",
  ],
  organization: {
    name: "Omni",
    website: "https://omni.dev",
    url: "https://omni.dev",
  },
  links: {
    docs: "https://docs.omni.dev/products/omni-terminal",
    github: "https://github.com/omnidotdev/terminal",
    discord: "https://discord.gg/omnidotdev",
    threads: "https://www.threads.com/@omnidotdev",
    releases: "https://github.com/omnidotdev/terminal/releases/latest",
    android: "https://docs.omni.dev/products/omni-terminal/android",
    feedback: "https://backfeed.omni.dev/workspaces/omni/projects/terminal",
  },
  // Legal links mirror the omni-api catalog SSOT
  legal: {
    privacy: "https://omni.dev/legal/privacy",
    terms: "https://omni.dev/legal/terms",
    cookies: "https://omni.dev/legal/cookies",
  },
};

export default app;
