"use client";

import { Tooltip } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { CopyPageButton } from "@/components/copy-page-button";
import { Pagination } from "@/components/pagination";

export default function TooltipPage() {
  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-3">
        <Badge className="mt-1">Overlay</Badge>
        <CopyPageButton text="Tooltip — LXRJ-UI" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-2" style={{ fontFamily: "var(--font-brand)", color: "var(--color-foreground)" }}>
        Tooltip
      </h1>
      <p className="text-sm mb-8" style={{ color: "var(--color-muted-foreground)" }}>
        Transient hint shown on hover or focus — inverted micro-surface (foreground on background), token colors for dark mode.
        Use <code>interactive</code> for a hover card with clickable links/buttons; for rich interactive content prefer Popover.
      </p>

      <h2 className="text-base font-semibold mb-3">Default (top)</h2>
      <div className="mb-10 flex flex-wrap items-center gap-4">
        <Tooltip content="บันทึกการตั้งค่า">
          <button type="button" className="rounded-md border px-3 py-1.5 text-sm" style={{ borderColor: "var(--color-border)", background: "var(--color-card)", color: "var(--color-foreground)" }}>
            Hover me
          </button>
        </Tooltip>
      </div>

      <h2 className="text-base font-semibold mb-3">Bottom</h2>
      <div className="mb-10 flex flex-wrap items-center gap-4">
        <Tooltip content="ข้อความด้านล่าง" side="bottom">
          <button type="button" className="rounded-md border px-3 py-1.5 text-sm" style={{ borderColor: "var(--color-border)", background: "var(--color-card)", color: "var(--color-foreground)" }}>
            Hover me (bottom)
          </button>
        </Tooltip>
      </div>

      <h2 className="text-base font-semibold mb-3">Interactive tooltip / Hover card (click link inside)</h2>
      <p className="mb-3 text-sm" style={{ color: "var(--color-muted-foreground)" }}>
        Interactive Tooltip (Hover Card) keeps the bubble hoverable so links/buttons work. Per WAI-ARIA, prefer Popover when content is rich/primary.
      </p>
      <div className="mb-10 flex flex-wrap items-center gap-4">
        <Tooltip
          interactive
          className="w-64 max-w-xs whitespace-normal text-left"
          content={
            <span className="flex flex-col gap-1.5">
              <span className="font-semibold">อุปกรณ์ออฟไลน์</span>
              <span>• ตรวจสอบการเชื่อมต่อก่อน จึงจะตั้งค่าได้</span>
              <a href="#" className="w-fit underline underline-offset-2">ไปที่หน้าการเชื่อมต่อ</a>
            </span>
          }
        >
          <button type="button" className="inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold" style={{ borderColor: "var(--color-destructive)", color: "var(--color-destructive)" }}>
            ?
          </button>
        </Tooltip>
      </div>

      <h2 className="text-base font-semibold mb-3">Code</h2>
      <pre className="rounded-md border p-4 text-xs overflow-x-auto font-mono leading-6" style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)", fontFamily: "var(--font-mono)" }}>
{`import { Tooltip } from "@/components/ui/tooltip"

<Tooltip content="บันทึกการตั้งค่า">
  <button type="button">Hover me</button>
</Tooltip>

<Tooltip content="ข้อความด้านล่าง" side="bottom">...</Tooltip>

<Tooltip interactive content={<span>... <a href="/connect">ไปที่หน้าการเชื่อมต่อ</a></span>}>
  <button type="button">?</button>
</Tooltip>`}
      </pre>

      <Pagination prev={{ href: "/docs/components/tablist", label: "Tablist" }} next={{ href: "/docs/components", label: "All components" }} />
    </div>
  );
}
