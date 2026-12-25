"use client";

import * as React from "react";

import { Loader2 } from "lucide-react";

import { cn } from "../../lib/utils";

/**
 * Switch — DESIGN.md §Controls
 * - Unchecked: foreground/30 track, hover foreground/40
 * - Checked: brand primary track
 * - Thumb: background color (white on light, ink on dark), slides on toggle
 * - Focus: subtle border + glow (OpenRouter style)
 */
interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "checked"> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /**
   * สถานะ "รอ" (เช่น กำลังส่งคำสั่งให้อุปกรณ์) — thumb อยู่ตรงกลาง, track เทา,
   * คลิก/คีย์ไม่เปลี่ยนค่า ใช้แทน disabled เมื่ออยากให้เห็นว่ากำลังดำเนินการ
   */
  pending?: boolean;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, checked, onCheckedChange, pending, ...props }, ref) => {
    const toggle = () => {
      if (!pending) onCheckedChange?.(!checked);
    };
    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-busy={pending || undefined}
        data-state={pending ? "pending" : checked ? "checked" : "unchecked"}
        className={cn(
          "peer inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:border-[var(--focus-border)] focus-visible:shadow-[var(--focus-shadow)] disabled:cursor-not-allowed disabled:opacity-50",
          pending
            ? "cursor-wait bg-foreground/30"
            : cn(
                "cursor-pointer",
                checked
                  ? "bg-[var(--color-primary)]"
                  : "bg-foreground/30 hover:bg-foreground/40",
              ),
          className
        )}
        ref={ref}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            toggle();
          }
          (props as React.KeyboardEventHandler<HTMLButtonElement>)?.onKeyDown?.(e as React.KeyboardEvent<HTMLButtonElement>);
        }}
        {...props}
      >
        <span
          className={cn(
            "pointer-events-none flex h-5 w-5 items-center justify-center rounded-full bg-background shadow-lg ring-0 transition-[translate,width] duration-200 ease-in-out",
            pending ? "translate-x-2.5" : checked ? "translate-x-5" : "translate-x-0"
          )}
        >
            {pending && <Loader2 size={12} strokeWidth={2.5} aria-hidden className="animate-spin text-muted-foreground" />}
          </span>
      </button>
    );
  }
);
Switch.displayName = "Switch";

export { Switch };
