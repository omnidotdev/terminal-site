import { describe, expect, test } from "bun:test";

import PLATFORMS from "@/lib/config/platforms.config";
import { detectPlatform } from "./usePlatform";

describe("departures board", () => {
  test("every row fits its flaps", () => {
    for (const { name, channel } of PLATFORMS) {
      expect(name.length).toBeLessThanOrEqual(8);
      expect(channel.length).toBeLessThanOrEqual(15);
    }
  });

  test("every row leads somewhere", () => {
    for (const { command, link } of PLATFORMS)
      expect(Boolean(command) || Boolean(link)).toBe(true);
  });

  test("starts on the visitor's own platform", () => {
    const agents = {
      macos: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      linux: "Mozilla/5.0 (X11; Linux x86_64)",
      windows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      android: "Mozilla/5.0 (Linux; Android 16; Pixel 8)",
      web: "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)",
    };

    for (const [id, agent] of Object.entries(agents)) {
      expect(detectPlatform(agent)).toBe(id);
      expect(PLATFORMS.some((platform) => platform.id === id)).toBe(true);
    }
  });
});
