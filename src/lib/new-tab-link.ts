/**
 * Attributes for a link that opens in a new tab. `noreferrer` also keeps the
 * new page from reaching back into this one through `window.opener`.
 */
export const newTabLinkAttributes = {
  target: "_blank",
  rel: "noreferrer",
} as const;
