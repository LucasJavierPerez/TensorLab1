import { CheckCircle2 } from "lucide-react";
import type { RunAnalysisResponse } from "@/lib/datalake/types";
import { DataTable, SeverityBadge } from "./shared";

export function BronzeTab({ run }: { run: RunAnalysisResponse }) {
  const { issues, row_count, column_count, raw_columns, sample_rows } = run.bronze;
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-[12px] font-mono-data text-muted-foreground">
        <span>
          <span className="text-foreground font-semibold">{row_count.toLocaleString("es-AR")}</span>{" "}
          filas crudas
        </span>
        <span>
          <span className="text-foreground font-semibold">{column_count}</span> columnas
        </span>
        <span className="break-all">{run.storage.bronze_uri}</span>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold mb-3">
          Problemas detectados ({issues.length})
        </h3>
        {issues.length === 0 ? (
          <div className="rounded-xl border border-glow/30 bg-accent/50 px-4 py-5 text-sm flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            El archivo llegó prolijo: no detectamos problemas de calidad.
          </div>
        ) : (
          <ul className="space-y-2.5">
            {issues.map((i) => (
              <li key={i.id} className="rounded-xl border border-border/70 bg-card p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <SeverityBadge severity={i.severity} />
                  <span className="font-mono-data text-[11px] text-muted-foreground uppercase">
                    {i.category.replace(/_/g, " ")}
                  </span>
                  {i.column && (
                    <span className="font-mono-data text-[11px] px-1.5 py-0.5 rounded bg-muted text-foreground">
                      {i.column}
                    </span>
                  )}
                  <span className="ml-auto font-mono-data text-[12px] font-semibold text-foreground">
                    {i.count.toLocaleString("es-AR")} caso{i.count === 1 ? "" : "s"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-foreground leading-snug">{i.message}</p>
                {i.examples.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {i.examples.slice(0, 6).map((ex, idx) => (
                      <code
                        key={`${ex}-${idx}`}
                        className="rounded border border-destructive/25 bg-destructive/8 px-1.5 py-0.5 text-[11.5px] font-mono-data text-foreground"
                      >
                        {ex === "" ? "(vacío)" : ex}
                      </code>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold mb-1">Datos crudos (Bronze)</h3>
        <p className="text-[12.5px] text-muted-foreground mb-3">
          Exactamente como llegaron, sin tocar. Es tu respaldo auditable.
        </p>
        <DataTable rows={sample_rows} columns={raw_columns} caption="Vista previa Bronze" />
      </div>
    </div>
  );
}
