import { useState } from "react";
import { ArrowRight, Download, FileDown, RotateCcw } from "lucide-react";
import { exportUrl } from "@/lib/datalake/client";
import type { RunAnalysisResponse } from "@/lib/datalake/types";
import { BronzeTab } from "./BronzeTab";
import { CopilotTab } from "./CopilotTab";
import { GoldTab } from "./GoldTab";
import { SilverTab } from "./SilverTab";

type TabKey = "gold" | "bronze" | "silver" | "copilot";

const TABS: { key: TabKey; n: string; label: string }[] = [
  { key: "gold", n: "01", label: "Gold · Gráficos & ML" },
  { key: "bronze", n: "02", label: "Bronze · Auditoría" },
  { key: "silver", n: "03", label: "Silver · Limpieza & Esquema" },
  { key: "copilot", n: "04", label: "Consultas sobre tus datos" },
];

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/70 bg-card/80 px-3.5 py-3">
      <div className="label-tag">{label}</div>
      <div className="mt-0.5 font-display text-xl font-bold tabular-nums">{value}</div>
    </div>
  );
}

export function ResultWorkspace({
  run,
  onReset,
}: {
  run: RunAnalysisResponse;
  onReset: () => void;
}) {
  const [tab, setTab] = useState<TabKey>("gold");
  const { silver, storage } = run;
  const nf = (n: number) => n.toLocaleString("es-AR");

  return (
    <div className="space-y-4">
      {/* Executive top bar */}
      <div className="glass-strong rounded-2xl p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="label-tag text-primary dark:text-glow mb-1">
              Resultado · {run.filename}
            </div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tight tabular-nums">
                <span className="text-muted-foreground/70">
                  {Math.round(silver.health_score_before)}
                </span>
                <ArrowRight className="inline h-7 w-7 mx-2 -mt-1.5 text-primary dark:text-glow" />
                <span className="text-glow-green">{Math.round(silver.health_score_after)}</span>
                <span className="text-lg font-semibold text-muted-foreground"> / 100</span>
              </div>
              <div className="text-[12px] font-mono-data text-muted-foreground">
                DATA HEALTH SCORE · ANTES BRONZE → DESPUÉS SILVER
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={exportUrl(run.run_id, "csv")}
              download
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
            >
              <Download className="h-4 w-4" />
              Descargar limpio (.CSV)
            </a>
            <a
              href={exportUrl(run.run_id, "parquet")}
              download
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-sm font-medium hover:bg-accent/40 transition"
            >
              <FileDown className="h-4 w-4 text-primary dark:text-glow" />
              Descargar Parquet
            </a>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-primary/40 glass text-sm font-medium text-primary dark:text-glow hover:bg-accent/50 transition"
            >
              <RotateCcw className="h-4 w-4" />
              Probar otro archivo
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          <Stat label="Filas procesadas" value={nf(silver.row_count)} />
          <Stat label="Duplicados eliminados" value={nf(silver.duplicates_removed)} />
          <Stat label="Celdas corregidas" value={nf(silver.cells_cleaned)} />
          <Stat
            label="Columnas"
            value={`${silver.column_count}${silver.empty_columns_removed ? ` (−${silver.empty_columns_removed} vacías)` : ""}`}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11.5px] font-mono-data">
          <span className="text-muted-foreground">
            {storage.backend === "r2" ? "CLOUDFLARE R2" : "STORAGE LOCAL"}
          </span>
          {[
            ["bronze/", storage.bronze_uri],
            ["silver/", storage.silver_uri],
            ["gold/", storage.gold_uri],
          ].map(([layer, uri], i) => (
            <span key={layer} className="inline-flex items-center gap-2">
              {i > 0 && <ArrowRight className="h-3 w-3 text-muted-foreground" />}
              <span
                title={uri}
                className="rounded border border-border/70 bg-muted/60 px-1.5 py-0.5 text-foreground"
              >
                {layer}
              </span>
            </span>
          ))}
          <span className="text-muted-foreground">· se borra a las 24 h</span>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Capas del Lakehouse"
        className="flex gap-1.5 overflow-x-auto pb-1"
      >
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`dl-tab-${t.key}`}
              aria-selected={active}
              aria-controls={`dl-panel-${t.key}`}
              onClick={() => setTab(t.key)}
              className={[
                "shrink-0 inline-flex items-center gap-2 h-10 px-4 rounded-lg border text-sm font-medium transition whitespace-nowrap",
                active
                  ? "glass-strong border-glow/60 bg-glow/8 text-foreground"
                  : "glass border-border/70 text-muted-foreground hover:text-foreground hover:border-glow/40",
              ].join(" ")}
            >
              <span className="font-mono-data text-[11px] text-primary dark:text-glow">{t.n}</span>
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`dl-panel-${tab}`}
        aria-labelledby={`dl-tab-${tab}`}
        className="glass rounded-2xl p-4 md:p-6"
      >
        {tab === "gold" && <GoldTab run={run} />}
        {tab === "bronze" && <BronzeTab run={run} />}
        {tab === "silver" && <SilverTab run={run} />}
        {tab === "copilot" && <CopilotTab run={run} />}
      </div>
    </div>
  );
}
