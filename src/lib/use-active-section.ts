import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** A thin band just below the middle of the viewport: the reader's eye line. */
const READING_LINE = "-45% 0px -54% 0px";

/**
 * Returns the id of the section the reader is looking at: the first one under
 * the reading line, or the last one once the page is scrolled to the end (a
 * short last section may never reach the line). Undefined when neither applies.
 * Pass a stable array (a module constant or a memoised value), since a new
 * array re-subscribes on every render.
 */
export function useActiveSection(
  sectionIds: readonly string[],
): string | undefined {
  const [activeId, setActiveId] = useState<string>();
  // The layout keeps client components mounted across navigations, so look
  // the sections up again on each page.
  const pathname = usePathname();

  useEffect(() => {
    const visibleIds = new Set<string>();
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
          : sectionIds.find((id) => visibleIds.has(id)),
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleIds.add(entry.target.id);
          else visibleIds.delete(entry.target.id);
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
