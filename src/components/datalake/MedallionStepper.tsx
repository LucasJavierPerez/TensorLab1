import { useEffect, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const STAGES = [
  {
    n: "01",
    layer: "Bronze",
    title: "Ingesta & Auditoría",
    note: "Guardamos el archivo tal cual llegó y detectamos problemas.",
  },
  {
    n: "02",
    layer: "Silver",
    title: "Limpieza & Parquet",
    note: "Normalizamos columnas, fechas y números; eliminamos duplicados.",
  },
  {
    n: "03",
    layer: "Gold",
    title: "Indicadores & ML",
    note: "Calculamos KPIs, gráficos y anomalías con Isolation Forest.",
  },
];

/** Animates through the 3 Medallion layers while a run is in flight; holds on the last one. */
export function MedallionStepper({ label }: { label: string }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 1100);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass-strong rounded-2xl p-6 md:p-8" role="status" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div>
          <div className="label-tag mb-1 text-primary dark:text-glow">Procesando en vivo</div>
          <div className="font-display text-xl font-semibold">{label}</div>
        </div>
        <div className="inline-flex items-center gap-2 text-xs font-mono-data text-muted-foreground">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-primary dark:text-glow" />
          Medallion Pipeline
        </div>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {STAGES.map((s, i) => {
          const done = i < stage;
          const active = i === stage;
          return (
            <li
              key={s.n}
              className={[
                "relative rounded-xl border p-4 transition-all duration-500",
                active
                  ? "border-glow/60 bg-glow/8 clinical-glow"
                  : done
                    ? "border-glow/30 bg-accent/50"
                    : "border-border/70 bg-muted/30 opacity-70",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-data text-xs font-semibold text-primary dark:text-glow">
                  {s.n} · {s.layer.toUpperCase()}
                </span>
                {done ? (
                  <CheckCircle2 className="h-4 w-4 text-success" />
                ) : active ? (
                  <Loader2 className="h-4 w-4 animate-spin text-primary dark:text-glow" />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-border" />
                )}
              </div>
              <div className="mt-2 font-display text-[15px] font-semibold">{s.title}</div>
              <p className="mt-1 text-[12.5px] text-muted-foreground leading-snug">{s.note}</p>
              <div className="mt-3 h-1 rounded-full bg-border/70 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-primary transition-all duration-1000 ease-out ${
                    done ? "w-full" : active ? "w-2/3" : "w-0"
                  }`}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
