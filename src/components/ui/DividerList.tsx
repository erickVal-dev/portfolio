import { joinClassNames } from "@/lib/class-names";

type DividerListProps = {
  items: readonly string[];
  /**
   * "start": left-aligned. A divider never starts a line, even when the list wraps.
   * "center": centred. Too narrow for one line, the items stack without dividers.
   */
  align?: "start" | "center";
  /** Typography and colour. Dividers take the text colour. */
  className?: string;
};

/*
 * Every item draws a divider on its left. For "start", the list is shifted
 * left by one gap plus the divider and clipped there, which hides the divider
 * at the start of each line while keeping the ones between items.
 */
const alignClassNames = {
  start: {
    list: "-ml-[calc(2*var(--gap)+var(--rule))] [clip-path:inset(0_0_0_calc(2*var(--gap)+var(--rule)))]",
    item: "ml-(--gap) pl-[calc(var(--gap)+var(--rule))]",
  },
  center: {
    list: "justify-center text-center @max-xs:flex-col @max-xs:[&>li]:before:hidden",
    item: "not-first:ml-(--gap) not-first:pl-[calc(var(--gap)+var(--rule))] first:before:hidden @max-xs:m-0! @max-xs:p-0!",
  },
} as const;

/** Short items separated by thin vertical lines, like a contact line on a CV. */
export function DividerList({
  items,
  align = "start",
  className,
}: DividerListProps) {
  const { list, item } = alignClassNames[align];
  const listElement = (
    <ul
      className={joinClassNames(
        "flex flex-wrap gap-y-1.5 [--gap:0.75rem] [--rule:1.5px]",
        list,
        className,
      )}
    >
      {items.map((text) => (
        <li
          key={text}
          className={joinClassNames(
            "relative before:absolute before:top-1/2 before:left-0 before:h-[1em] before:w-(--rule) before:-translate-y-1/2 before:bg-current before:opacity-45",
            item,
          )}
        >
          {text}
        </li>
      ))}
    </ul>
  );

  // Container queries measure an ancestor, so the centred list gets a wrapper.
  return align === "center" ? (
    <div className="@container">{listElement}</div>
  ) : (
    listElement
  );
}
