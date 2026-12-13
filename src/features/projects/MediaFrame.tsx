import Image from "next/image";

import { joinClassNames } from "@/lib/class-names";

import { projectThemeBackgrounds } from "./project-theme";
import type { ProjectMedia, ProjectTheme } from "./types";

type MediaFrameProps = {
  media: ProjectMedia;
  /** Colours the stage behind phone screens. */
  theme: ProjectTheme;
  /** Rendered width of a screenshot, for responsive images. */
  sizes: string;
  /** For the image that is the largest element on first load. */
  preload?: boolean;
  className?: string;
};

/** Phone screens stay small: the stage is capped at 34rem tall. */
const phoneSizes = "(min-width: 64rem) 240px, 30vw";

/** A white frame around a screenshot, or around phone screens on a coloured stage. */
export function MediaFrame({
  media,
  theme,
  sizes,
  preload = false,
  className,
}: MediaFrameProps) {
  return (
    <div
      className={joinClassNames(
        "rounded-3xl bg-surface p-2.5 shadow-frame",
        className,
      )}
    >
      {media.kind === "screenshot" ? (
        <Image
          src={media.screenshot.image}
          alt={media.screenshot.alt}
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          placeholder="blur"
          className="h-auto w-full rounded-2xl"
        />
      ) : (
        <div
          className={joinClassNames(
            // Square on phones, so two screens stay readable side by side.
            "flex aspect-square max-h-136 w-full items-center justify-center gap-[7%] overflow-hidden rounded-2xl sm:aspect-5/4",
            projectThemeBackgrounds[theme],
          )}
        >
          {media.screens.map((screen) => (
            <Image
              key={screen.image.src}
              src={screen.image}
              alt={screen.alt}
              sizes={phoneSizes}
              preload={preload}
              fetchPriority={preload ? "high" : undefined}
              placeholder="blur"
              className="h-[91%] w-auto rounded-[12%/5.5%] border-4 border-bezel shadow-phone"
            />
          ))}
        </div>
      )}
    </div>
  );
}
