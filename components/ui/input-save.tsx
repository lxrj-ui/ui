"use client";

import * as React from "react";
import { Check, Loader2, X } from "lucide-react";
import { Input } from "./input";
import { cn } from "../../lib/utils";

export interface InputSaveProps
  extends Omit<React.ComponentProps<typeof Input>, "value" | "onChange"> {
  /** ค่าปัจจุบันของช่อง */
  value: string;
  /** เรียกเมื่อค่าถูกแก้ */
  onChange: (value: string) => void;
  /** กดปุ่มบันทึก (✓) — ควรเป็น async แล้ว set saving ระหว่างรอ */
  onSave: () => void;
  /** กดปุ่มคืนค่า (X) */
  onClear: () => void;
  /** ค่าเปลี่ยนจากค่าที่บันทึกไว้ → แสดงปุ่ม X + ✓ */
  dirty?: boolean;
  /** กำลังบันทึก → ปุ่ม ✓ เป็น spinner + disabled */
  saving?: boolean;
  /** เพิ่งบันทึกสำเร็จ → ปุ่ม ✓ เป็นสี positive ชั่วครู่ */
  saved?: boolean;
  /** false = ปิดปุ่ม ✓ (เช่น validation ไม่ผ่าน) */
  canSave?: boolean;
  /** aria-label ของปุ่มคืนค่า */
  clearLabel?: string;
  /** aria-label ของปุ่มบันทึก (เช่น `บันทึก device-settings-name`) */
  saveLabel?: string;
}

/**
 * InputSave — ช่องกรอกที่มีปุ่มคืนค่า (X) + บันทึก (✓) อยู่ในช่อง
 * แสดงปุ่มเมื่อค่าเปลี่ยน (dirty) หรือกำลังบันทึก/saved; กดบันทึกแล้ว spinner หมุนจนเสร็จ
 */
export const InputSave = React.forwardRef<HTMLInputElement, InputSaveProps>(
  (
    {
      value,
      onChange,
      onSave,
      onClear,
      dirty = false,
      saving = false,
      saved = false,
      canSave = true,
      clearLabel = "Reset",
      saveLabel = "Save",
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const showActions = dirty || saving || saved;
    const pad = showActions ? (dirty || saving ? "pr-16" : "pr-10") : "";
    return (
      <div className="relative">
        <Input
          ref={ref}
          {...props}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={cn(className, pad)}
        />
        {showActions && (
          <span className="absolute inset-y-0 right-1.5 flex items-center gap-1">
            {dirty && !saving && (
              <button
                type="button"
                aria-label={clearLabel}
                onClick={onClear}
                disabled={disabled}
                className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none disabled:opacity-50"
              >
                <X size={14} aria-hidden />
              </button>
            )}
            <button
              type="button"
              aria-label={saveLabel}
              onClick={onSave}
              disabled={saving || disabled || (!dirty && !saved) || canSave === false}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-md text-[var(--color-primary-foreground)] transition-colors focus-visible:outline-none focus-visible:shadow-[var(--focus-shadow)] disabled:opacity-60",
                saved ? "bg-[var(--color-positive)]" : "bg-[var(--color-primary)]"
              )}
            >
              {saving ? (
                <Loader2 size={15} aria-hidden className="animate-spin" />
              ) : (
                <Check size={15} strokeWidth={2.5} aria-hidden />
              )}
            </button>
          </span>
        )}
      </div>
    );
  }
);
InputSave.displayName = "InputSave";
