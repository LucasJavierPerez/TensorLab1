import type { ReactNode } from "react";
import type { Dtype, Row, Severity } from "@/lib/datalake/types";
import { formatCell } from "@/lib/datalake/format";

const SEVERITY_STYLES: Record<Severity, { label: string; className: string }> = {
  high: {
    label: "ALTA",
    className: "bg-destructive/12 text-destructive border-destructive/35",
  },
  medium: {
    label: "MEDIA",
    className: "bg-warning/15 text-warning border-warning/40",
  },
  low: {
    label: "BAJA",
    className: "bg-muted text-muted-foreground border-border",
  },
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  const s = SEVERITY_STYLES[severity];
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-mono-data font-semibold tracking-wide ${s.className}`}
    >
      {s.label}
    </span>
  );
}

const DTYPE_STYLES: Record<Dtype, string> = {
  date: "bg-accent text-accent-foreground border-glow/30",
  number: "bg-glow/10 text-primary dark:text-glow border-glow/35",
  category: "bg-secondary text-secondary-foreground border-border",
  text: "bg-muted text-muted-foreground border-border",
};

export function DtypeBadge({ dtype }: { dtype: Dtype }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-mono-data font-semibold uppercase tracking-wide ${DTYPE_STYLES[dtype]}`}
    >
      {dtype}
    </span>
  );
}

export function SectionTitle({
  tag,
  title,
  children,
}: {
  tag: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      <div className="label-tag mb-1">{tag}</div>
      <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
      {children && <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{children}</p>}
    </div>
  );
}

/** Horizontally scrollable preview table for arbitrary records. */
export function DataTable({
  rows,
  columns,
  maxRows = 12,
  caption,
}: {
  rows: Row[];
  columns?: string[];
  maxRows?: number;
  caption?: string;
}) {
  const cols = columns ?? (rows[0] ? Object.keys(rows[0]) : []);
  const shown = rows.slice(0, maxRows);
  if (cols.length === 0 || shown.length === 0) {
    return (
      <div className="rounded-lg border border-border/70 bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground">
        Sin filas para mostrar.
      </div>
    );
  }
  return (
    <div className="rounded-lg border border-border/70 overflow-hidden bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[12px] font-mono-data">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="bg-muted/60 border-b border-border/70">
              <th className="px-3 py-2 text-muted-foreground font-semibold w-8">#</th>
              {cols.map((c) => (
                <th
                  key={c}
                  className="px-3 py-2 text-muted-foreground font-semibold whitespace-nowrap"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((row, i) => (
              <tr
                key={i}
                className="border-b border-border/50 last:border-0 hover:bg-accent/30 transition"
              >
                <td className="px-3 py-1.5 text-muted-foreground/70">{i + 1}</td>
                {cols.map((c) => {
                  const empty = row[c] === null || row[c] === undefined || row[c] === "";
                  return (
                    <td
                      key={c}
                      className={`px-3 py-1.5 whitespace-nowrap ${
                        empty ? "text-muted-foreground/50" : "text-foreground"
                      }`}
                    >
                      {formatCell(row[c])}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length > shown.length && (
        <div className="px-3 py-1.5 border-t border-border/70 bg-muted/40 text-[11px] font-mono-data text-muted-foreground">
          Mostrando {shown.length} de {rows.length} filas de muestra
        </div>
      )}
    </div>
  );
}
