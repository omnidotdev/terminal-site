/**
 * Checks that every way to get Omni Terminal on the site still works: the
 * package is published, and the files it downloads exist. Run with
 * `bun install:check`.
 */

import PLATFORMS, { CARGO_COMMAND } from "@/lib/config/platforms.config";

const REPO = "omnidotdev/terminal";

const get = async (url: string) => {
  const response = await fetch(url, {
    headers: { "User-Agent": "install-check" },
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);

  return response;
};

/** A package recipe, and every release file it downloads. */
const checkRecipe = async (url: string, pattern: RegExp) => {
  const recipe = await (await get(url)).text();
  const version = recipe.match(pattern)?.[1];
  if (!version) throw new Error("No version in the package");

  const urls = [...recipe.matchAll(/https:[^"'\s]+\/releases\/[^"'\s]+/g)].map(
    ([url]) => url.replace(/#\{version\}|\$\{?pkgver\}?/g, version),
  );
  if (!urls.length) throw new Error("No downloads in the package");
  await Promise.all(urls.map(get));
};

/** The latest release has a file with this ending. */
const checkRelease = async (...endings: string[]) => {
  const page = await get(`https://github.com/${REPO}/releases/latest`);
  const tag = page.url.split("/").at(-1);
  const assets = await (
    await get(`https://github.com/${REPO}/releases/expanded_assets/${tag}`)
  ).text();

  for (const ending of endings)
    if (!assets.includes(`${ending}"`))
      throw new Error(`No ${ending} in release ${tag}`);
};

const command = (id: string) =>
  PLATFORMS.find((platform) => platform.id === id)?.command ?? "";

const lastWord = (text: string) => text.split(/[\s/]/).at(-1);

const CHECKS: Record<string, () => Promise<unknown>> = {
  [command("macos")]: () =>
    checkRecipe(
      `https://raw.githubusercontent.com/omnidotdev/homebrew-tap/master/Casks/${lastWord(command("macos"))}.rb`,
      /version "([^"]+)"/,
    ),
  [command("linux")]: () =>
    checkRecipe(
      `https://aur.archlinux.org/cgit/aur.git/plain/PKGBUILD?h=${lastWord(command("linux"))}`,
      /^pkgver=(.+)$/m,
    ),
  "the .dmg, .msi and tarballs": () =>
    checkRelease(
      ".dmg",
      ".msi",
      "x86_64-unknown-linux-gnu.tar.gz",
      "aarch64-unknown-linux-gnu.tar.gz",
    ),
  [CARGO_COMMAND]: () =>
    get(
      `https://raw.githubusercontent.com/${REPO}/master/frontends/omni-terminal/Cargo.toml`,
    ),
};

await Promise.all(
  Object.entries(CHECKS).map(async ([name, check]) => {
    try {
      await check();
      console.warn(`ok   ${name}`);
    } catch (error) {
      process.exitCode = 1;
      console.error(`FAIL ${name}: ${(error as Error).message}`);
    }
  }),
);
