import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption, TableEmpty } from "@/components/ui/table";
import { TableHeadInfo } from "@/components/ui/table-head-info";
import { StatusPill } from "@/components/ui/status-pill";
import { OrModelsTable, type OrModelsColumn, type OrModelsRow } from "@/components/ui/or-models-table";
import { Badge } from "@/components/ui/badge";
import { CopyPageButton } from "@/components/copy-page-button";
import { Pagination } from "@/components/pagination";
import { OrTableSettings } from "@/components/or-table-settings";
import { TableShellDemo } from "./shell-demo";
import { SortableTableDemo } from "./sortable-demo";

function AnatomyChip({ n, className }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={"absolute z-10 grid size-5 place-items-center rounded-full text-[11px] font-semibold text-white " + (className ?? "")}
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {n}
    </span>
  );
}

export const metadata = { title: "Table — LXRJ-UI" };

const invoices = [
  { invoice: "INV001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", method: "Bank Transfer", amount: "$350.00" },
  { invoice: "INV004", status: "Paid", method: "Credit Card", amount: "$450.00" },
];

/** ข้อมูลตัวอย่างชุดเดียวกับที่ใช้ทั้ง Anatomy + Main */
const demoColumns: OrModelsColumn[] = [
  { label: "Model Name", width: "280px", align: "left" },
  { label: "Weekly Tokens", width: "140px", align: "right", sortable: true },
  { label: "Input", width: "110px", align: "right", sortable: true },
  { label: "Output", width: "110px", align: "right" },
  { label: "Context", width: "130px", align: "right" },
  { label: "Released", width: "100px", align: "right", sortable: true, sorted: true },
];

const demoRows: OrModelsRow[] = [
  { key: "hy4", cells: [<span key="n" className="truncate">Tencent: Hy4 preview</span>, "3.49T", "$0.834", "$2.501", "1,048,576", "3d ago"] },
  { key: "wan", cells: [<span key="n" className="truncate">Alibaba: Wan 3.0 Prime</span>, "—", "from $0.068", "—", "—", "3d ago"] },
  { key: "qwen", cells: [<span key="n" className="truncate">Qwen: Qwen3.8 Flash</span>, "85.5B", "$0.15", "$0.47", "1,000,000", "4d ago"] },
  { key: "spark", cells: [<span key="n" className="truncate">Meta: Muse Spark 1.2</span>, "264B", "$0.10", "$0.20", "1,048,576", "1w ago"] },
];

export default function TablePage() {
  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-3">
        <Badge className="mt-1">Data</Badge>
        <CopyPageButton text="Table — LXRJ-UI" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-2" style={{ fontFamily: "var(--font-brand)", color: "var(--color-foreground)" }}>Table</h1>
      <p className="text-sm mb-8" style={{ color: "var(--color-muted-foreground)" }}>Data tables with row states, numeric alignment, and truncation. Hover → card-hover, selected → selected-bg.</p>

      <h2 className="text-base font-semibold mb-3">Anatomy</h2>
      <div className="relative mb-6">
        <div className="overflow-auto rounded-lg border bg-card" style={{ borderColor: "var(--color-border)" }}>
          <div className="relative w-full min-w-[900px]">
            <OrModelsTable columns={demoColumns} rows={demoRows} settings={<OrTableSettings />} density="regular" minWidth="900px" />
          </div>
        </div>
        <AnatomyChip n={1} className="top-2 left-2" />
        {/* ชิป 2 ชี้หัวคอลัมน์ที่ตำแหน่งคงที่ ~890px — บน phone จะล้นจอ
            (ทำให้ document เลื่อนแนวนอน) จึงซ่อนเฉพาะจอแคบ */}
        <AnatomyChip n={2} className="top-2 left-[calc(280px+140px+110px+110px+130px+100px+20px)] max-md:hidden" />
        <AnatomyChip n={3} className="top-1/2 left-2" />
        <AnatomyChip n={4} className="top-2 right-2" />
      </div>
      <ol className="mb-10 space-y-1.5 text-sm" style={{ color: "var(--color-muted-foreground)" }}>
        <li><span className="font-semibold" style={{ color: "var(--color-foreground)" }}>1 — Table wrapper</span> · คอนเทนเนอร์ scroll ได้ <code className="font-mono text-xs">overflow-auto rounded-lg border bg-card</code></li>
        <li><span className="font-semibold" style={{ color: "var(--color-foreground)" }}>2 — Table header</span> · แถบหัวตาราง sticky ผ่าน <code className="font-mono text-xs">data-table-has-sticky-header</code> + <code className="font-mono text-xs">or-table__header--sticky</code></li>
        <li><span className="font-semibold" style={{ color: "var(--color-foreground)" }}>3 — Table body</span> · แถวข้อมูลที่ scroll ได้ <code className="font-mono text-xs">or-table-wrapper--page-scroll overflow-x-auto</code></li>
        <li><span className="font-semibold" style={{ color: "var(--color-foreground)" }}>4 — Column sorting</span> · หัวคอลัมน์เป็นปุ่ม sortable ผ่าน <code className="font-mono text-xs">or-table__sort-button</code></li>
      </ol>

      <h2 className="text-base font-semibold mb-3">Main — OpenRouter models (ระบบหลัก)</h2>
      <p className="text-sm mb-3" style={{ color: "var(--color-muted-foreground)" }}>ตารางหลักทั้งระบบ — sticky header, horizontal page-scroll, sortable columns, tabular-nums ขวา, grid rows ตรง https://openrouter.ai/models</p>
      <div className="mb-10 overflow-auto rounded-lg border bg-card" style={{ borderColor: "var(--color-border)" }}>
        <div className="relative w-full min-w-[900px]">
          <OrModelsTable columns={demoColumns} rows={demoRows} settings={<OrTableSettings />} density="regular" minWidth="900px" />
        </div>
      </div>

      <h2 className="text-base font-semibold mb-3">TableHeadInfo — tooltip หัวตาราง</h2>
      <p className="text-sm mb-3" style={{ color: "var(--color-muted-foreground)" }}>
        หัวคอลัมน์มีเส้นประ + hover/focus แล้วขึ้น bubble ด้านบน (portal + fixed → ไม่โดน overflow-auto ของกรอบตารางตัด)
        — pattern เดียวกับ openrouter.ai/models
      </p>
      <div className="mb-3 overflow-hidden rounded-lg border bg-card" style={{ borderColor: "var(--color-border)" }}>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Model</TableHead>
              <TableHead className="text-right">
                <TableHeadInfo label="Latency" content="Median latency across providers (p50, 30 min rolling window)." />
              </TableHead>
              <TableHead className="text-right">
                <TableHeadInfo label="Key Knocking" content="เคาะ TCP ที่พอร์ต knock ก่อนเชื่อมต่อ WinBox เพื่อยอมรับ IP ชั่วคราว" />
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow><TableCell>Example model</TableCell><TableCell numeric>858ms</TableCell><TableCell numeric>OFF</TableCell></TableRow>
            <TableRow><TableCell>Another model</TableCell><TableCell numeric>1m 13s</TableCell><TableCell numeric>ON</TableCell></TableRow>
          </TableBody>
        </Table>
      </div>
      <pre className="rounded-md border p-4 text-xs overflow-x-auto font-mono leading-6 mb-10" style={{ backgroundColor: "var(--color-muted)" }}>
        {`import { TableHeadInfo } from "@/components/ui/table-head-info"

<TableHead className="text-right">
  <TableHeadInfo label="Latency" content="Median latency across providers (p50, 30 min rolling window)." />
</TableHead>`}
      </pre>

      <h2 className="text-base font-semibold mb-3">TableHead sortable — ลูกศรหน้า label</h2>
      <p className="text-sm mb-3" style={{ color: "var(--color-muted-foreground)" }}>
        ใช้ <code className="font-mono text-xs">TableHead sortable sortDirection onSort</code> — ลูกศรอยู่ซ้ายของข้อความ (absolute ในช่อง padding), ปกติซ่อน โชว์ ↕ ตอน hover, เรียงอยู่เป็น ↑/↓ สี primary, ตั้ง aria-sort อัตโนมัติ
      </p>
      <SortableTableDemo />
      <pre className="rounded-md border p-4 text-xs overflow-x-auto font-mono leading-6 mb-10" style={{ backgroundColor: "var(--color-muted)" }}>
        {`<TableHead sortable sortDirection="asc" onSort={() => setSort(...)}>Name</TableHead>`}
      </pre>

      <h2 className="text-base font-semibold mb-3">StatusPill — dot / icon (ปลั๊ก)</h2>
      <p className="text-sm mb-3" style={{ color: "var(--color-muted-foreground)" }}>
        <code className="font-mono text-xs">variant="dot"</code> = pill จุดสีในกรอบ · <code className="font-mono text-xs">variant="icon"</code> = วงกลมปลั๊ก (Plug/Unplug) + ข้อความแยก
      </p>
      <div className="mb-3 flex flex-wrap items-center gap-6 rounded-lg border bg-card p-4" style={{ borderColor: "var(--color-border)" }}>
        <StatusPill status="online" />
        <StatusPill status="offline" />
        <StatusPill status="unknown" />
        <StatusPill status="online" variant="icon" labels={{ online: "เชื่อมต่อ", offline: "ตัดการเชื่อมต่อ", unknown: "รอเชื่อม" }} />
        <StatusPill status="offline" variant="icon" labels={{ online: "เชื่อมต่อ", offline: "ตัดการเชื่อมต่อ", unknown: "รอเชื่อม" }} />
        <StatusPill status="unknown" variant="icon" labels={{ online: "เชื่อมต่อ", offline: "ตัดการเชื่อมต่อ", unknown: "รอเชื่อม" }} />
      </div>
      <pre className="rounded-md border p-4 text-xs overflow-x-auto font-mono leading-6 mb-10" style={{ backgroundColor: "var(--color-muted)" }}>
        {`import { StatusPill } from "@/components/ui/status-pill"

<StatusPill status="online" />
<StatusPill status="online" variant="icon" />
<StatusPill status="offline" variant="icon" />`}
      </pre>

      <h2 className="text-base font-semibold mb-3">Simple — invoices</h2>
      <div className="mb-10 overflow-hidden rounded-lg border bg-card" style={{ borderColor: "var(--color-border)" }}>
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead numeric>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.invoice}>
                <TableCell className="font-medium">{inv.invoice}</TableCell>
                <TableCell><Badge variant={inv.status === "Paid" ? "positive" : inv.status === "Pending" ? "warning" : "negative"}>{inv.status}</Badge></TableCell>
                <TableCell>{inv.method}</TableCell>
                <TableCell numeric>{inv.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <h2 className="text-base font-semibold mb-3">Empty</h2>
      <div className="mb-10 overflow-hidden rounded-lg border bg-card" style={{ borderColor: "var(--color-border)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableEmpty colSpan={2}>No users found.</TableEmpty>
          </TableBody>
        </Table>
      </div>

      <h2 className="text-base font-semibold mb-3">DataTableShell — แบบแอป (verified)</h2>
      <p className="text-sm mb-3" style={{ color: "var(--color-muted-foreground)" }}>เลย์เอาต์แบบแอป — กรอบสูงเท่าพื้นที่จอที่เหลือ, หัวตารางนิ่งเหนือข้อมูลเสมอ (ข้อมูลไม่ลอดหลังหัว), ข้อมูล scroll ภายในกรอบ (scrollbar ซ่อน) — ตามที่ใช้จริงใน /demo</p>

      <div className="mb-4">
        <TableShellDemo />
      </div>

      <h3 className="text-sm font-semibold mb-2">โครงสร้าง</h3>
      <pre className="rounded-md border p-4 text-xs font-mono leading-6 mb-4 overflow-x-auto" style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)", fontFamily: "var(--font-mono)" }}>
{`จอ (ไม่มี page scroll)
├─ controls block  ← ส่ง controlsRef เข้ามาให้ shell วัดขอบล่าง
└─ DataTableShell (สูง = 100dvh − ขอบล่าง controls − 16px)
    ├─ header  ← static นิ่งเหนือข้อมูลตลอด
    └─ พื้นที่ข้อมูล (overflow-y-auto, ซ่อน scrollbar) ← scroll อยู่แค่ในนี้`}
      </pre>

      <h3 className="text-sm font-semibold mb-2">Props</h3>
      <div className="mb-4 overflow-hidden rounded-lg border text-sm" style={{ borderColor: "var(--color-border)" }}>
        <OrModelsTable
          layout="single"
          sticky={false}
          columns={[{ label: "Prop" }, { label: "ค่าเริ่มต้น" }, { label: "คำอธิบาย" }]}
          rows={[
            { key: "controlsRef", cells: [<code key="p" className="font-mono text-xs">controlsRef</code>, "—", <span key="d" style={{ color: "var(--color-muted-foreground)" }}>Ref ของ controls block ด้านบน — shell วัดขอบล่างด้วย ResizeObserver เพื่อคำนวณความสูง</span>] },
            { key: "header", cells: [<code key="p" className="font-mono text-xs">header</code>, "—", <span key="d" style={{ color: "var(--color-muted-foreground)" }}>&lt;table&gt; ของหัวตาราง (ตารางแยกจากข้อมูล — คอลัมน์ตรงกันด้วย colgroup เดียวกัน)</span>] },
            { key: "children", cells: [<code key="p" className="font-mono text-xs">children</code>, "—", <span key="d" style={{ color: "var(--color-muted-foreground)" }}>&lt;table&gt; ของแถวข้อมูล (ไม่ต้องมี thead)</span>] },
            { key: "fillParent", cells: [<code key="p" className="font-mono text-xs">fillParent</code>, <code key="v" className="font-mono text-xs">false</code>, <span key="d" style={{ color: "var(--color-muted-foreground)" }}>true = สูงเต็ม parent (flex-1) แทนสูตร 100dvh — ใช้เมื่อฝังใน container ที่กำหนดความสูงเอง</span>] },
          ]}
        />
      </div>

      <h3 className="text-sm font-semibold mb-2">กฎที่ verify แล้ว (ห้ามลืม)</h3>
      <ol className="mb-10 space-y-1.5 text-sm list-decimal list-inside" style={{ color: "var(--color-muted-foreground)" }}>
        <li>ตารางใช้ <code className="font-mono text-xs">table-fixed + colgroup</code> (คอลัมน์ตัวเลข % / ชื่อยืดหด) — เนื้อหาเกินคอลัมน์ให้ <code className="font-mono text-xs">truncate</code> ห้ามล้นกรอบ</li>
        <li>ห้าม <code className="font-mono text-xs">overflow</code> บนหัวตารางหรือ ancestor ที่ทำให้ layout เลื่อน — การ scroll มีแค่พื้นที่ข้อมูลเท่านั้น</li>
        <li>เส้นคั่นใต้หัว = <code className="font-mono text-xs">inset 0 -1px 0 var(--color-border)</code> บน th เท่านั้น (เบราว์เซอร์ไม่วาด box-shadow บน thead) — ห้ามเส้นทึบสีขาวยืดใต้หัว จะกินข้อความแถว</li>
        <li>มุมโค้ง: บนที่ header wrapper, ล่างที่ <code className="font-mono text-xs">td แถวสุดท้าย</code> — ห้ามใช้ overflow-hidden ครอบหัวกับข้อมูลชั้นเดียว</li>
        <li>ซ่อน scrollbar ด้วย <code className="font-mono text-xs">[scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden</code> ทั้ง tabs และพื้นที่ข้อมูล</li>
        <li>ตัวเลขชิดขวา <code className="font-mono text-xs">tabular-nums</code>, ค่าว่างใช้ "—", วันที่ใช้สี muted</li>
      </ol>

      <h2 className="text-base font-semibold mb-3">Code</h2>
      <pre className="rounded-md border p-4 text-xs overflow-x-auto font-mono leading-6 mb-6" style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)", fontFamily: "var(--font-mono)" }}>
{`import { DataTableShell } from "@/components/ui/data-table-shell"

const controlsRef = useRef<HTMLDivElement>(null)

<div ref={controlsRef} className="sticky top-0 z-20 bg-background">
  {/* controls block — title / search / tabs */}
</div>

<DataTableShell controlsRef={controlsRef} header={
  <table className="w-full table-fixed border-separate border-spacing-0 text-sm">
    <colgroup><col /><col className="w-[9%]" />…</colgroup>
    <thead><tr>
      <th className="px-4 py-2.5 font-medium" style={thSticky}>Model Name</th>
      <th className="truncate px-3 py-2.5 font-medium text-right" style={thSticky}>Input</th>
    </tr></thead>
  </table>
}>
  <table className="w-full table-fixed border-separate border-spacing-0 text-sm">
    <colgroup>{/* เดียวกับหัว */}</colgroup>
    <tbody>{/* แถวข้อมูล — ไม่ต้องมี thead */}</tbody>
  </table>
</DataTableShell>`}
      </pre>
      <pre className="rounded-md border p-4 text-xs overflow-x-auto font-mono leading-6" style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)", fontFamily: "var(--font-mono)" }}>
{`import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Item</TableCell>
      <TableCell numeric>$100</TableCell>
    </TableRow>
  </TableBody>
</Table>`}
      </pre>

      <Pagination prev={{ href: "/docs/components/form/helper-text", label: "HelperText" }} next={{ href: "/docs/components/data/skeleton", label: "Skeleton" }} />
    </div>
  );
}
