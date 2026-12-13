import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** A thin band just below the middle of the viewport: the reader's eye line. */
const READING_LINE = "-45% 0px -54% 0px";

type Position = "below" | "reading" | "above";

/**
 * Returns the id of the section the reader is in: the last one whose top has
 * reached the reading line, so the space between sections keeps the previous
 * one active. Once the page is scrolled to the end, the last section counts
 * if it is on screen (a short last section may never reach the line).
 * Undefined before the first section. Pass a stable array (a module constant
 * or a memoised value), since a new array re-subscribes on every render.
 */
export function useActiveSection(
  sectionIds: readonly string[],
): string | undefined {
  const [activeId, setActiveId] = useState<string>();
  // The layout keeps client components mounted across navigations, so look
  // the sections up again on each page.
  const pathname = usePathname();

  useEffect(() => {
    const positions = new Map<string, Position>();
    const lastId = sectionIds.at(-1);
    const lastSection = lastId ? document.getElementById(lastId) : null;

    const isLastSectionOnScreen = () => {
      if (!lastSection) return false;
      const { top, bottom } = lastSection.getBoundingClientRect();
      return top < window.innerHeight && bottom > 0;
    };
    const update = () => {
      const { scrollHeight } = document.documentElement;
      const isAtEnd = window.innerHeight + window.scrollY >= scrollHeight - 2;
      setActiveId(
        isAtEnd && isLastSectionOnScreen()
          ? lastId
          : sectionIds.findLast((id) => {
              const position = positions.get(id);
              return position === "reading" || position === "above";
            }),
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          positions.set(entry.target.id, getPosition(entry));
        }
        update();
      },
      { rootMargin: READING_LINE },
    );
    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      setActiveId(undefined);
    };
  }, [sectionIds, pathname]);

  return activeId;
}

/** Where a section is relative to the reading line. */
function getPosition(entry: IntersectionObserverEntry): Position {
  const { height, bottom } = entry.boundingClientRect;
  // A zero-height section belongs to a page Next.js keeps hidden.
  if (height === 0) return "below";
  if (entry.isIntersecting) return "reading";
  const lineTop = entry.rootBounds?.top ?? window.innerHeight * 0.45;
  return bottom <= lineTop ? "above" : "below";
}
