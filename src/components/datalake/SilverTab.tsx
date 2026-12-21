import { CheckCircle2, ArrowRight } from "lucide-react";
import type { RunAnalysisResponse } from "@/lib/datalake/types";
import { DataTable, DtypeBadge } from "./shared";

export function SilverTab({ run }: { run: RunAnalysisResponse }) {
  const { transformations, schema, sample_rows } = run.silver;
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-lg font-semibold mb-3">
          Transformaciones aplicadas ({transformations.length})
        </h3>
        {transformations.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hizo falta transformar nada.</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {transformations.map((t, i) => (
              <li
                key={`${t}-${i}`}
                className="flex items-start gap-2 rounded-lg border border-border/70 bg-card px-3 py-2.5 text-[13px] leading-snug"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-success" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold mb-3">Esquema normalizado</h3>
        <div className="rounded-lg border border-border/70 overflow-hidden bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <caption className="sr-only">Esquema Silver</caption>
              <thead>
                <tr className="bg-muted/60 border-b border-border/70 label-tag">
                  <th className="px-3 py-2 font-semibold">Columna</th>
                  <th className="px-3 py-2 font-semibold">Nombre original</th>
                  <th className="px-3 py-2 font-semibold">Tipo</th>
                  <th className="px-3 py-2 font-semibold text-right">Nulos</th>
                  <th className="px-3 py-2 font-semibold text-right">Únicos</th>
                </tr>
              </thead>
              <tbody>
                {schema.map((c) => (
                  <tr
                    key={c.name}
                    className="border-b border-border/50 last:border-0 hover:bg-accent/30 transition"
                  >
                    <td className="px-3 py-2 font-mono-data font-semibold text-foreground whitespace-nowrap">
                      {c.name}
                    </td>
                    <td className="px-3 py-2 font-mono-data text-muted-foreground whitespace-nowrap">
                      {c.original_name !== c.name ? (
                        <span className="inline-flex items-center gap-1.5">
                          {c.original_name}
                          <ArrowRight className="h-3 w-3 text-primary dark:text-glow" />
                        </span>
                      ) : (
                        c.original_name
                      )}
                    </td>
                    <td className="px-3 py-2">
                      <DtypeBadge dtype={c.dtype} />
                    </td>
                    <td className="px-3 py-2 font-mono-data text-right">{c.null_count}</td>
                    <td className="px-3 py-2 font-mono-data text-right">{c.unique_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold mb-1">Datos limpios (Silver)</h3>
        <p className="text-[12.5px] text-muted-foreground mb-3">
          Tipados, normalizados y guardados en Parquet. Listos para BI, ML o SQL.
        </p>
        <DataTable
          rows={sample_rows}
          columns={schema.map((c) => c.name)}
          caption="Vista previa Silver"
        />
      </div>
    </div>
  );
}
