import app from "./app.config";

interface Platform {
  id: string;
  /** Up to 8 characters fit on the board. */
  name: string;
  /** How to get it, up to 15 characters. */
  channel: string;
  command?: string;
  link?: { label: string; href: string };
  note: string;
  /** Where the note points, when it mentions somewhere to go. */
  noteLink?: { label: string; href: string };
}

const releases = { label: "GitHub Releases", href: app.links.releases };

/**
 * Every platform on the departures board. `bun install:check` confirms each
 * package and download still exists, so a broken route can't stay unnoticed.
 */
const PLATFORMS: Platform[] = [
  {
    id: "macos",
    name: "macOS",
    channel: "Homebrew or dmg",
    command: "brew install --cask omnidotdev/tap/omni-terminal",
    note: "Or download the .dmg from",
    noteLink: releases,
  },
  {
    id: "linux",
    name: "Linux",
    channel: "AUR or tarball",
    command: "paru -S omnidotdev-terminal-bin",
    note: "This is for Arch Linux. On any other distribution, use the tarball from",
    noteLink: releases,
  },
  {
    id: "windows",
    name: "Windows",
    channel: "msi installer",
    link: { label: "Download the .msi", href: app.links.releases },
    note: "Opens GitHub Releases. Pick the file that ends in .msi.",
  },
  {
    id: "web",
    name: "Web",
    channel: "Built in",
    command: "omni-terminal serve --no-tls",
    note: "Comes with the macOS and Linux app. Run it, then open localhost:3000 in your browser.",
  },
  {
    id: "android",
    name: "Android",
    channel: "Build it",
    link: { label: "Read the Android guide", href: app.links.android },
    note: "There's no download yet. The guide shows how to build the app and put it on your phone.",
  },
];

/** For anyone with Rust installed, on any desktop. */
export const CARGO_COMMAND =
  "cargo install --git https://github.com/omnidotdev/terminal -p omni-terminal";

export default PLATFORMS;
