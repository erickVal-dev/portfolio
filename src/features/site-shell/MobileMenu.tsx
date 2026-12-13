"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { getSectionHref, siteNavigation } from "@/lib/navigation";

type MobileMenuProps = {
  resumeHref: string;
};

/** Menu button and panel for narrow screens. Closes on a link or Escape. */
export function MobileMenu({ resumeHref }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const linkClassName =
    "border-b border-muted/20 py-3.5 text-lg last:border-b-0";

  return (
    <>
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="grid size-10 place-items-center rounded-full hover:bg-foreground/8 lg:hidden"
      >
        <Icon name={isOpen ? "close" : "menu"} />
      </button>
      <nav
        id={panelId}
        aria-label="Main"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full mt-2 grid rounded-3xl border border-foreground/7 bg-surface/95 px-5 pt-2 pb-3 shadow-float backdrop-blur-md lg:hidden"
      >
        {siteNavigation.map((section) => (
          <Link
            key={section.id}
            href={getSectionHref(section)}
            onClick={close}
            className={linkClassName}
          >
            {section.label}
          </Link>
        ))}
        <a href={resumeHref} onClick={close} className={linkClassName}>
          Résumé (PDF)
        </a>
      </nav>
    </>
  );
}
