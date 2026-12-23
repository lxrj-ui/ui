"use client";

// components/ui/sidebar-app.tsx — SidebarApp (โซนบัญชี/เวิร์กสเปซ) ตามค่าจริงใน UI-SPEC
// ค่าที่ใช้: item min-h 36 · padding 6px 8px · gap 10 · radius 6 · 14px/500 · foreground
//            heading 12px/500 · .05em · muted · hover = card-hover + accent text · active = accent tint
// ใช้ <Link> ของ next/link (โปรเจกต์ที่ import ต้องมี next) — ถ้าไม่ใช้ Next ให้เปลี่ยนเป็น <a>

import * as React from "react";
import Link from "next/link";
import {
  Activity, ArrowLeft, Bell, Blocks, Building2, CircleDot, CreditCard, Database, FileText, FolderOpen,
  KeyRound, ListOrdered, Lock, LogOut, Route, Settings, Shield, ShieldCheck, SlidersHorizontal, User, Wrench,
} from "lucide-react";

import { cn } from "../../lib/utils";

export interface SidebarAppItem {
  label: string;
  href?: string;
  icon: React.ComponentType<{ size?: number | string; strokeWidth?: number; className?: string; style?: React.CSSProperties }>;
  beta?: boolean;
  active?: boolean;
}

export interface SidebarAppProps {
  groups: { label: string; items: SidebarAppItem[] }[];
  /** แสดงปุ่ม "← Account" ด้านบน (บริบทเวิร์กสเปซ) */
  backHref?: string;
  backLabel?: string;
  /** ปุ่ม Sign out ท้าย sidebar (ถ้าไม่ส่งมาจะไม่แสดง) */
  onSignOut?: () => void;
  className?: string;
}

/**
 * SidebarApp — sidebar ของแอป (ไม่ใช่ docs nav)
 * โครงเดียวกับ openrouter: กลุ่มหัวข้อ → แถวเมนู → ท้ายเป็นปุ่มไอคอน Sign out + tooltip
 */
function SidebarApp({ groups, backHref, backLabel = "Account", onSignOut, className }: SidebarAppProps) {
  return (
    <aside
      className={cn("flex h-full w-[216px] shrink-0 flex-col overflow-y-auto border-r pb-3", className)}
      style={{ borderColor: "var(--color-border)", background: "var(--color-card)" }}
      aria-label="เมนูบัญชี"
    >
      {backHref && (
        <Link
          href={backHref}
          className="flex h-10 items-center gap-2.5 px-2 text-[15px] font-medium no-underline transition-colors hover:bg-[var(--color-card-hover)]"
          style={{ color: "var(--color-muted-foreground)", borderBottom: "1px solid var(--color-border)", marginTop: 8 }}
        >
          <ArrowLeft size={16} strokeWidth={1.8} aria-hidden />
          {backLabel}
        </Link>
      )}

      {groups.map((group) => (
        <div key={group.label} className="px-3">
          {/* heading: 12px/500 · .05em · muted · leading 1.35 */}
          <h2
            className="mt-4 mb-2 pl-1 text-[13px] font-medium uppercase leading-[1.35] tracking-[.05em]"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            {group.label}
          </h2>
          <nav className="flex flex-col">
            {group.items.map((item) => {
              const Icon = item.icon;
              const inner = (
                <>
                  <Icon
                    size={16}
                    strokeWidth={1.8}
                    className="shrink-0 transition-colors"
                    style={{ color: item.active ? "inherit" : "var(--color-muted-foreground)" }}
                  />
                  <span className="truncate">{item.label}</span>
                  {item.beta && (
                    <span
                      className="ml-auto shrink-0 rounded-full px-[7px] py-[1px] text-[13px] font-semibold"
                      style={{
                        background: "color-mix(in srgb, var(--color-primary) 12%, transparent)",
                        color: "var(--color-primary)",
                      }}
                    >
                      Beta
                    </span>
                  )}
                </>
              );

              const cls =
                "group flex min-h-9 items-center gap-2.5 rounded-md px-2 py-1.5 mb-px text-[15px] font-medium no-underline transition-colors hover:bg-[var(--color-card-hover)] hover:text-[var(--color-accent-foreground)]";

              return item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cls}
                  style={{
                    color: item.active ? "var(--color-accent-foreground)" : "var(--color-foreground)",
                    background: item.active ? "var(--color-accent)" : undefined,
                  }}
                  aria-current={item.active ? "page" : undefined}
                >
                  {inner}
                </Link>
              ) : (
                <span key={item.label} className={cn(cls, "cursor-default")} style={{ color: "var(--color-foreground)" }}>
                  {inner}
                </span>
              );
            })}
          </nav>
        </div>
      ))}

      {onSignOut && (
        <div
          className="mt-auto flex items-center justify-end gap-1 px-3 pt-3"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <button
            type="button"
            onClick={onSignOut}
            aria-label="ออกจากระบบ"
            data-tip="Sign out"
            className="group/sign relative inline-flex size-8 items-center justify-center rounded-md transition-colors hover:bg-[var(--color-card-hover)]"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            <LogOut size={16} strokeWidth={1.8} />
            {/* tooltip: พื้นดำเหนือปุ่ม (แบบหน้าจริง) */}
            <span className="pointer-events-none absolute bottom-[calc(100%+8px)] right-0 whitespace-nowrap rounded-md bg-[#1c1c1a] px-2.5 py-2 text-[13px] font-medium text-white opacity-0 transition-opacity group-hover/sign:opacity-100">
              Sign out
            </span>
          </button>
        </div>
      )}
    </aside>
  );
}

const SAMPLE = [
  {
    label: "Workspace",
    items: [
      { label: "Activity", href: "#", icon: Activity, active: true },
      { label: "Logs", icon: ListOrdered },
      { label: "Keys", icon: KeyRound },
      { label: "Files", icon: FolderOpen, beta: true },
      { label: "Guardrails", icon: Shield },
      { label: "BYOK", icon: Database },
      { label: "Routing", icon: Route },
      { label: "Presets", icon: SlidersHorizontal },
      { label: "Tools", icon: Wrench },
      { label: "Observability", icon: CircleDot },
      { label: "Classifiers", icon: Blocks, beta: true },
      { label: "Settings", href: "#", icon: Settings },
    ],
  },
];

/** เดโมสำหรับหน้า gallery: โชว์ sidebar 2 บริบท (Account / Workspace) + Sign out ท้าย */
export function SidebarAppDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="h-[520px] overflow-hidden rounded-lg border" style={{ borderColor: "var(--color-border)" }}>
        <SidebarApp
          groups={[
            {
              label: "Account",
              items: [
                { label: "Workspaces", href: "#", icon: Building2, active: true },
                { label: "Profile", icon: User },
                { label: "Activity", href: "#", icon: Activity },
                { label: "Logs", icon: ListOrdered },
                { label: "Credits", icon: CreditCard },
                { label: "Guardrails", icon: Shield },
                { label: "Management keys", icon: Lock },
                { label: "Notifications", icon: Bell },
                { label: "Privacy", icon: FileText },
                { label: "Security", icon: ShieldCheck },
                { label: "Preferences", href: "#", icon: Settings },
              ],
            },
          ]}
          onSignOut={() => {}}
        />
      </div>

      <div className="h-[520px] overflow-hidden rounded-lg border" style={{ borderColor: "var(--color-border)" }}>
        <SidebarApp groups={SAMPLE} backHref="#" backLabel="Account" onSignOut={() => {}} />
      </div>
    </div>
  );
}

export { SidebarApp };
