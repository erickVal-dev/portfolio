import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** A thin band just below the middle of the viewport: the reader's eye line. */
const READING_LINE = "-45% 0px -54% 0px";

/**
 * Returns the id of the section the reader is looking at, or undefined when
 * none of the given sections is under the reading line. Pass a stable array
 * (a module constant), since a new array re-subscribes on every render.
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
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleIds.add(entry.target.id);
          else visibleIds.delete(entry.target.id);
        }
        setActiveId(sectionIds.find((id) => visibleIds.has(id)));
      },
      { rootMargin: READING_LINE },
    );

    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => {
      observer.disconnect();
      setActiveId(undefined);
    };
  }, [sectionIds, pathname]);

  return activeId;
}
