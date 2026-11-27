"use client";

import React, { useRef, useState, useCallback } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { NavMegaItem } from "@/src/types";
import { cn } from "@/src/lib/utils";

interface MegaMenuProps {
  items: NavMegaItem[];
  activePathname: string;
}

export default function MegaMenu({ items, activePathname }: MegaMenuProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const open = useCallback(
    (label: string) => {
      cancelClose();
      setOpenItem(label);
    },
    [cancelClose]
  );

  const close = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenItem(null), 120);
  }, [cancelClose]);

  const handleContainerBlur = useCallback(
    (e: React.FocusEvent<HTMLLIElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        close();
      }
    },
    [close]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, label: string) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpenItem((prev) => (prev === label ? null : label));
      } else if (e.key === "Escape") {
        setOpenItem(null);
        triggerRefs.current[label]?.focus();
      }
    },
    []
  );

  return (
    <nav aria-label="Main">
      <ul className="flex items-center gap-1" role="menubar">
        {items.map((item) => {
          const isOpen = openItem === item.label;
          const baseHref = item.href.split("?")[0];
          const isActive =
            baseHref !== "/" && activePathname.startsWith(baseHref);

          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => open(item.label)}
              onMouseLeave={close}
              onBlur={handleContainerBlur}
              onKeyDown={(e) => {
                if (e.key === "Escape" && isOpen) {
                  e.stopPropagation();
                  setOpenItem(null);
                  triggerRefs.current[item.label]?.focus();
                }
              }}
              role="none"
            >
              <button
                ref={(el) => {
                  triggerRefs.current[item.label] = el;
                }}
                type="button"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenItem((prev) =>
                    prev === item.label ? null : item.label
                  )
                }
                onFocus={() => open(item.label)}
                onKeyDown={(e) => handleKeyDown(e, item.label)}
                className={cn(
                  "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500",
                  isActive || isOpen
                    ? "text-accent-500 bg-surface-alt"
                    : "text-brand-900 hover:text-accent-500 hover:bg-surface-alt"
                )}
              >
                {item.label}
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              {/* Dropdown panel */}
              {isOpen && (
                <div
                  role="menu"
                  aria-label={`${item.label} submenu`}
                  onMouseEnter={cancelClose}
                  onMouseLeave={close}
                  className="absolute left-0 top-full z-50 mt-1.5 w-[min(680px,calc(100vw-2rem))] rounded-2xl border border-border bg-white p-6 shadow-xl"
                >
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {item.columns.map((col) => (
                      <div key={col.country}>
                        <Link
                          href={col.href}
                          role="menuitem"
                          className="block mb-2 text-xs font-bold uppercase tracking-wider text-brand-900 hover:text-accent-500 transition-colors"
                          onClick={() => setOpenItem(null)}
                        >
                          {col.country}
                        </Link>
                        <ul className="space-y-1.5">
                          {col.links.map((link) => (
                            <li key={link.href} role="none">
                              <Link
                                href={link.href}
                                role="menuitem"
                                className="block py-0.5 text-sm text-muted hover:text-accent-500 transition-colors"
                                onClick={() => setOpenItem(null)}
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-border pt-4 flex items-center justify-between">
                    <Link
                      href={item.href}
                      role="menuitem"
                      className="text-sm font-semibold text-brand-600 hover:text-accent-500 transition-colors"
                      onClick={() => setOpenItem(null)}
                    >
                      View all {item.label} options &rarr;
                    </Link>
                    <Link
                      href="/eligibility/"
                      role="menuitem"
                      className="text-xs font-semibold text-accent-500 hover:text-accent-600 transition-colors"
                      onClick={() => setOpenItem(null)}
                    >
                      Free Eligibility Check
                    </Link>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
