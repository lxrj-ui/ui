"use client";
// components/ui/status-pill.tsx — สถานะออนไลน์/ออฟไลน์/รอเชื่อม (2 โหมด: dot pill · icon ปลั๊กแยกข้อความ)
import * as React from "react";
import { Plug, Unplug } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type StatusKind = "online" | "offline" | "unknown";

export const STATUS_PILL_META: Record<StatusKind, { label: string; dot: string; className: string }> = {
  online: {
    label: "Online",
    dot: "bg-[var(--color-positive)]",
    className:
      "text-[var(--color-positive-text)] border-[color-mix(in_srgb,var(--color-positive)_14%,transparent)] bg-[color-mix(in_srgb,var(--color-positive)_12%,transparent)]",
  },
  offline: {
    label: "Offline",
    dot: "bg-[var(--color-negative)]",
    className:
      "text-[var(--color-negative-text)] border-[color-mix(in_srgb,var(--color-negative)_14%,transparent)] bg-[color-mix(in_srgb,var(--color-negative)_12%,transparent)]",
  },
  unknown: {
    label: "Pending",
    dot: "bg-[var(--color-warning-text)]",
    className:
      "text-[var(--color-warning-text)] border-[color-mix(in_srgb,var(--color-warning)_14%,transparent)] bg-[color-mix(in_srgb,var(--color-warning)_12%,transparent)]",
  },
};

export interface StatusPillProps {
  status?: StatusKind;
  /** dot = pill จุดสี + ข้อความในกรอบเดียว · icon = วงกลมปลั๊ก + ข้อความแยก (ตาราง Devices) */
  variant?: "dot" | "icon";
  /** override ป้ายข้อความต่อสถานะ (เช่น ภาษาไทย) */
  labels?: Partial<Record<StatusKind, string>>;
  className?: string;
}

export function StatusPill({ status = "unknown", variant = "dot", labels, className }: StatusPillProps) {
  const meta = STATUS_PILL_META[status] ?? STATUS_PILL_META.unknown;
  const label = labels?.[status] ?? meta.label;
  if (variant === "icon") {
    const circle =
      status === "online"
        ? "bg-[var(--color-positive)] text-[var(--color-background)]"
        : status === "offline"
          ? "bg-[var(--color-negative)] text-[var(--color-background)]"
          : "bg-[var(--color-warning-text)] text-[var(--color-background)]";
    const textTone =
      status === "online"
        ? "text-[var(--color-positive-text)]"
        : status === "offline"
          ? "text-[var(--color-negative-text)]"
          : "text-[var(--color-warning-text)]";
    return (
      <span className={cn("inline-flex items-center gap-1.5", className)}>
        <span className={cn("grid size-5 shrink-0 place-items-center rounded-full", circle)} aria-hidden>
          {status === "online" ? <Plug size={12} strokeWidth={2.5} /> : status === "offline" ? <Unplug size={12} strokeWidth={2.5} /> : <span className="size-1.5 rounded-full bg-[var(--color-background)]" />}
        </span>
        <span className={cn("text-sm font-medium", textTone)}>{label}</span>
      </span>
    );
  }
  return (
    <Badge variant="outline" className={cn(meta.className, className)}>
      <span className={cn("size-1.5 shrink-0 rounded-full", meta.dot)} aria-hidden />
      {label}
    </Badge>
  );
}
