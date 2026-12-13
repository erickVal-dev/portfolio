import type { StaticImageData } from "next/image";

/** A statically imported image and its alternative text. */
export type ImageAsset = {
  image: StaticImageData;
  alt: string;
};
