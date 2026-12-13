"use client";

import { useEffect } from "react";

const UNREVEALED = ".reveal:not([data-revealed])";

/** Fade an element in once it is this far above the bottom of the viewport. */
const ENTRY_MARGIN = "0px 0px -10% 0px";

/**
 * Drives the `reveal` utility (globals.css). Elements on screen at load are
 * shown as they are; the rest, and the content of pages opened later, fade in
 * the first time they scroll into view. Renders nothing.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const intersection = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          intersection.unobserve(entry.target);
        }
      },
      { rootMargin: ENTRY_MARGIN },
    );

    for (const element of document.querySelectorAll(UNREVEALED)) {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.setAttribute("data-revealed", "");
      } else {
        intersection.observe(element);
      }
    }
    // Only now may unrevealed elements be hidden: everything on screen is marked.
    document.documentElement.setAttribute("data-reveal", "");

    // Client navigations render pages after this effect: watch for them.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          for (const element of findUnrevealed(node)) {
            intersection.observe(element);
          }
        }
        for (const node of record.removedNodes) {
          for (const element of findUnrevealed(node)) {
            intersection.unobserve(element);
          }
        }
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      intersection.disconnect();
    };
  }, []);

  return null;
}

/** The node itself and its descendants that still have to fade in. */
function findUnrevealed(node: Node): Element[] {
  if (!(node instanceof Element)) return [];
  const descendants = [...node.querySelectorAll(UNREVEALED)];
  return node.matches(UNREVEALED) ? [node, ...descendants] : descendants;
}
