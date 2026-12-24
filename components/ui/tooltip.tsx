"use client";
// components/ui/tooltip.tsx — LXUI Tooltip (bubble เหนือ/ใต้ anchor ตอน hover/focus)
// interactive = Interactive Tooltip / Hover Card (bubble hoverable, clickable links/buttons) — ใช้ Popover ถ้า content เป็น interactive หลัก
// DESIGN.md §Elevation: "Inverted micro-surfaces are allowed" → foreground-on-background inversion
// (ไม่ฮาร์ดโค้ดสี — ใช้ token เพื่อรองรับ dark mode)

import * as React from "react";
import { cn } from "../../lib/utils";

export interface TooltipProps {
  /** ข้อความ/เนื้อหาใน bubble (sentence case ตาม DESIGN.md) */
  content: React.ReactNode;
  /** ด้านที่ bubble โผล่ (default: top) */
  side?: "top" | "bottom";
  children: React.ReactNode;
  className?: string;
  /** true = hover bubble ได้และคลิก content/link ข้างในได้ (default false) */
  interactive?: boolean;
}

export function Tooltip({ content, side = "top", children, className, interactive = false }: TooltipProps) {
  return (
    <span className="group/tooltip relative inline-flex">
      {children}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-[var(--color-foreground)] px-2.5 py-2 text-[13px] font-medium text-[var(--color-background)] opacity-0 transition-opacity group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100",
          interactive &&
            cn(
              "group-hover/tooltip:pointer-events-auto group-focus-within/tooltip:pointer-events-auto",
              side === "top"
                ? "after:absolute after:inset-x-0 after:top-full after:h-2 after:content-['']"
                : "after:absolute after:inset-x-0 after:bottom-full after:h-2 after:content-['']",
            ),
          side === "top" ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]",
          className,
        )}
      >
        {content}
      </span>
    </span>
  );
}

export { Tooltip as default };
