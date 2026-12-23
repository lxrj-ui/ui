"use client";
// components/ui/table-head-info.tsx — tooltip คำอธิบายหัวตาราง (pattern openrouter.ai/models)
// หัวคอลัมน์มีเส้นประ + hover/focus แล้วขึ้น bubble "ด้านบน" (portal + fixed → ไม่โดน overflow-auto ของกรอบตารางตัด)
import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

export interface TableHeadInfoProps {
  /** ข้อความหัวคอลัมน์ (แสดงพร้อมเส้นประ) */
  label: React.ReactNode;
  /** ข้อความอธิบายใน bubble */
  content: React.ReactNode;
  /** ความกว้าง bubble (px) — default 320 */
  width?: number;
  className?: string;
}

export function TableHeadInfo({ label, content, width = 320, className }: TableHeadInfoProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const [pos, setPos] = React.useState<{ left: number; bottom: number } | null>(null);

  const show = () => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const left = Math.max(8, Math.min(window.innerWidth - width - 8, r.left + r.width / 2 - width / 2));
    setPos({ left, bottom: window.innerHeight - r.top + 8 });
  };
  const hide = () => setPos(null);

  return (
    <span
      ref={ref}
      tabIndex={0}
      className={cn(
        "cursor-help underline decoration-dotted underline-offset-2 focus-visible:outline-none",
        className,
      )}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {label}
      {pos && typeof document !== "undefined" && createPortal(
        <span
          role="tooltip"
          style={{ left: pos.left, bottom: pos.bottom, width }}
          className="pointer-events-none fixed z-50 rounded-md bg-[var(--color-foreground)] px-2.5 py-2 text-left text-[13px] font-medium text-[var(--color-background)] shadow-lg"
        >
          {content}
        </span>,
        document.body,
      )}
    </span>
  );
}
