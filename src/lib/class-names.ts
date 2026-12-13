/** Joins class names, skipping empty and false values. */
export function joinClassNames(
  ...classNames: ReadonlyArray<string | false | null | undefined>
): string {
  return classNames.filter(Boolean).join(" ");
}
