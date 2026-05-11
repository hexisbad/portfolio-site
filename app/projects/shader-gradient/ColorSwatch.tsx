"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HexColorPicker } from "react-colorful";
import { useDismissable } from "@/app/lib/useDismissable";
import "./colorPicker.css";

interface ColorSwatchProps {
  value: string;
  onChange: (hex: string) => void;
  onRemove?: () => void;
  index: number;
}

const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;
const POPOVER_WIDTH = 232;
const GAP = 8;
const VIEWPORT_MARGIN = 12;

export default function ColorSwatch({
  value,
  onChange,
  onRemove,
  index,
}: ColorSwatchProps) {
  const [open, setOpen] = useState(false);
  const [hexInput, setHexInput] = useState(value.toUpperCase());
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

  const handleHexChange = (next: string) => {
    setHexInput(next);
    if (HEX_PATTERN.test(next)) onChange(next.toLowerCase());
  };

  const handlePickerChange = (next: string) => {
    setHexInput(next.toUpperCase());
    onChange(next);
  };

  return (
    <div className="flex items-center gap-2 rounded-lg border border-border/50 pl-2 pr-1 py-1">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Edit color ${index + 1}`}
        className="h-8 w-8 rounded border border-white/10 shadow-inner shadow-black/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/60"
        style={{ background: value }}
      />
      <span className="font-mono text-xs text-foreground/60">
        {value.toUpperCase()}
      </span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-1 h-6 w-6 grid place-items-center rounded text-foreground/40 hover:text-rose hover:bg-rose/10 transition-colors"
          aria-label={`Remove color ${index + 1}`}
        >
          ×
        </button>
      )}

      {open &&
        pos &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={`Color picker ${index + 1}`}
            style={{
              position: "fixed",
              top: pos.top,
              left: pos.left,
              width: POPOVER_WIDTH,
            }}
            className="rounded-xl border border-border/60 bg-surface p-3 shadow-xl shadow-black/50 z-[100]"
          >
            <HexColorPicker
              className="tagged-color-picker"
              color={value}
              onChange={handlePickerChange}
            />
            <div className="mt-3 flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-foreground/40">
                Hex
              </span>
              <input
                type="text"
                value={hexInput}
                onChange={(e) => handleHexChange(e.target.value)}
                spellCheck={false}
                maxLength={7}
                className="font-mono text-xs uppercase tracking-wider bg-white/[0.04] border border-border/50 rounded px-2 py-1 w-24 text-foreground/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-violet/60"
              />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
