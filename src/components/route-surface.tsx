"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * The landing pages keep the original paper-and-grid look; every other page
 * uses the modern one. The surface is a data attribute on <html>, so the
 * header and footer (shared across routes) restyle with the page.
 */
export const LANDING_PATHS = ["/", "/review"];

export function surfaceFor(pathname: string) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return LANDING_PATHS.includes(clean) ? "classic" : "modern";
}

/** Inlined in <head> so the right surface is set before first paint. */
export const surfaceInitScript = `
(function () {
  try {
    var p = location.pathname.replace(/\\/+$/, '') || '/';
    var landing = ${JSON.stringify(LANDING_PATHS)};
    document.documentElement.setAttribute('data-surface', landing.indexOf(p) > -1 ? 'classic' : 'modern');
  } catch (e) {}
})();
`;

export function RouteSurface() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.setAttribute("data-surface", surfaceFor(pathname));
  }, [pathname]);
  return null;
}
