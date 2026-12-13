import Image from "next/image";

import { joinClassNames } from "@/lib/class-names";

import type { ProjectMedia } from "./types";

type MediaFrameProps = {
  media: ProjectMedia;
  /** Rendered width of a screenshot, for responsive images. */
  sizes: string;
  /** For the image that is the largest element on first load. */
  preload?: boolean;
  /** Spreads phone screens further apart, for media across the whole page. */
  spread?: boolean;
  className?: string;
};

/** Phone screens stay small: at most 15rem wide. */
const phoneSizes = "(min-width: 40rem) 240px, 45vw";

/**
 * A screenshot with rounded corners, or one or two phone screens side by side.
 * Both sit directly on the page, with a soft shadow.
 */
export function MediaFrame({
  media,
  sizes,
  preload = false,
  spread = false,
  className,
}: MediaFrameProps) {
  const loading = {
    preload,
    fetchPriority: preload ? "high" : undefined,
    placeholder: "blur",
  } as const;

  if (media.kind === "screenshot") {
    return (
      <Image
        src={media.screenshot.image}
        alt={media.screenshot.alt}
        sizes={sizes}
        {...loading}
        className={joinClassNames(
          "h-auto w-full rounded-2xl shadow-frame",
          className,
        )}
      />
    );
  }

  return (
    <div
      className={joinClassNames(
        "flex justify-center",
        spread ? "gap-8 sm:gap-16" : "gap-6 sm:gap-10",
        className,
      )}
    >
      {media.screens.map((screen) => (
        <Image
          key={screen.image.src}
          src={screen.image}
          alt={screen.alt}
          sizes={phoneSizes}
          {...loading}
          className="h-auto w-[min(15rem,44%)] rounded-[12%/5.5%] border-4 border-bezel shadow-phone"
        />
      ))}
    </div>
  );
}
