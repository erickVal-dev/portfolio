import type { Metadata } from "next";

import { profile } from "@content/profile";

/**
 * Open Graph fields every page shares. A page that sets openGraph replaces the
 * layout's whole object, so it spreads these in.
 */
export const baseOpenGraph = {
  type: "website",
  siteName: profile.name,
  locale: "en_US",
} satisfies Metadata["openGraph"];
