import type { ProjectTheme } from "./types";

export const projectThemeBackgrounds = {
  butter: "bg-band-butter",
  sage: "bg-band-sage",
  sky: "bg-band-sky",
} as const satisfies Record<ProjectTheme, string>;
