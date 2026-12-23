"use client";
import * as React from "react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";

const rows = [
  { name: "Model A", latency: "858ms", cost: "$1" },
  { name: "Model B", latency: "1m 13s", cost: "$0.10" },
  { name: "Model C", latency: "314ms", cost: "$0.02" },
];

export function SortableTableDemo() {
  const [dir, setDir] = React.useState<"asc" | "desc" | null>("asc");
  const sorted = [...rows].sort((a, b) => {
    if (!dir) return 0;
    const c = a.name.localeCompare(b.name);
    return dir === "asc" ? c : -c;
  });
  return (
    <div className="mb-3 overflow-hidden rounded-lg border bg-card" style={{ borderColor: "var(--color-border)" }}>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead sortable sortDirection={dir} onSort={() => setDir((d) => (d === "asc" ? "desc" : "asc"))}>Name</TableHead>
            <TableHead sortable sortDirection={null} onSort={() => {}} className="text-right">Latency</TableHead>
            <TableHead className="text-right">Cost</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((r) => (
            <TableRow key={r.name}>
              <TableCell>{r.name}</TableCell>
              <TableCell numeric>{r.latency}</TableCell>
              <TableCell numeric>{r.cost}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
