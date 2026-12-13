"use client";

import { useEffect, useId, useRef, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { siteNavigation } from "@/lib/navigation";
import { newTabLinkAttributes } from "@/lib/new-tab-link";

import type { ContactLink } from "./contact-links";
import { SectionLink } from "./SectionLink";

type MobileMenuProps = {
  resume: ContactLink;
};

/**
 * Menu button and panel for narrow screens. Closes on a link, on Escape (focus
 * returns to the button), and when a tap or keyboard focus lands outside it.
 */
export function MobileMenu({ resume }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    const closeOnOutside = (event: Event) => {
      const isInside =
        event.target instanceof Node &&
        containerRef.current?.contains(event.target);
      if (!isInside) setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("focusin", closeOnOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("focusin", closeOnOutside);
    };
  }, [isOpen]);

  const linkClassName = "border-b border-accent py-3.5 text-lg last:border-b-0";

  return (
    <div ref={containerRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="grid size-10 place-items-center rounded-full hover:bg-foreground/8"
      >
        <Icon name={isOpen ? "close" : "menu"} />
      </button>
      {/* Positioned against the header pill; scrolls when the screen is short. */}
      <nav
        id={panelId}
        aria-label="Main"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full mt-2 grid max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-foreground/7 bg-surface/95 px-5 pt-2 pb-3 shadow-float backdrop-blur-md"
      >
        {siteNavigation.map((section) => (
          <SectionLink
            key={section.id}
            section={section}
            onClick={close}
            className={linkClassName}
          >
            {section.label}
          </SectionLink>
        ))}
        <a
          href={resume.href}
          onClick={close}
          className={linkClassName}
          {...newTabLinkAttributes}
        >
          {resume.label}
        </a>
      </nav>
    </div>
  );
}
