import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Resolves a public asset path against the app's base URL.
 *
 * Vite does NOT rewrite absolute string paths (e.g. "/optimized-images/x.webp")
 * used at runtime, so when the site is deployed under a sub-path such as
 * GitHub Pages ("/Repo1/"), those paths would otherwise resolve to the domain
 * root and break. This prepends import.meta.env.BASE_URL for correctness while
 * leaving external (http/https/data) URLs untouched.
 */
export function withBase(assetPath: string): string {
  if (/^(https?:)?\/\//.test(assetPath) || assetPath.startsWith("data:")) {
    return assetPath;
  }
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  const path = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${base}${path}`;
}
