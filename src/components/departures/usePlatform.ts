import { useEffect, useState } from "react";

/** The platform a browser says it runs on, as a `PLATFORMS` id. */
export const detectPlatform = (userAgent: string) => {
  if (/android/i.test(userAgent)) return "android";
  // No iPhone or iPad version, but the one in the browser is for everyone
  if (/iphone|ipad/i.test(userAgent)) return "web";
  if (/windows/i.test(userAgent)) return "windows";
  if (/linux|x11/i.test(userAgent)) return "linux";

  return "macos";
};

/** The picked platform, which starts as the one the visitor is on. */
const usePlatform = () => {
  const [platform, setPlatform] = useState("macos");

  useEffect(() => setPlatform(detectPlatform(navigator.userAgent)), []);

  return [platform, setPlatform] as const;
};

export default usePlatform;
