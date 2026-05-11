"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { tagInfo } from "@/app/lib/constants";
import { useDismissable } from "@/app/lib/useDismissable";

interface TagBadgeProps {
  tag: string;
  className?: string;
}

const POPOVER_WIDTH = 256;
const GAP = 8;
const VIEWPORT_MARGIN = 12;

export default function TagBadge({ tag, className = "" }: TagBadgeProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useDismissable(open, () => setOpen(false), [triggerRef, popoverRef]);

  useEffect(() => {
    if (!open) return;
    const update = () => {
      const el = triggerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const overflowsRight =
        rect.left + POPOVER_WIDTH + VIEWPORT_MARGIN > window.innerWidth;
      const left = overflowsRight ? rect.right - POPOVER_WIDTH : rect.left;
      setPos({ top: rect.bottom + GAP, left });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open]);

  const info = tagInfo[tag];
  const description = info?.description;
  const docsUrl = info?.docsUrl;

  return (
    <span className={`inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setOpen((o) => !o);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-block rounded-full bg-white/[0.06] border border-white/[0.12] text-violet-300 px-3 py-1 text-xs font-medium shadow-sm shadow-violet/5 hover:bg-white/[0.1] hover:border-white/20 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/60"
      >
        {tag}
      </button>

      {open &&
        pos &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={`${tag} details`}
            style={{
              position: "fixed",
              top: pos.top,
              left: pos.left,
              width: POPOVER_WIDTH,
            }}
            className="rounded-xl border border-border/60 bg-surface p-3 shadow-xl shadow-black/50 z-[100] text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-sm font-semibold text-violet-300 mb-1">{tag}</h4>
            <p className="text-xs text-foreground/70 leading-relaxed">
              {description ?? "No description available yet."}
            </p>
            {docsUrl && (
              <a
                href={docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs text-violet hover:underline"
              >
                Read more &rarr;
              </a>
            )}
          </div>,
          document.body,
        )}
    </span>
  );
}
