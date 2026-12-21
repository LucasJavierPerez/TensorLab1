import { useState } from "react";
import { Cpu, Database, HardDrive, Loader2, RefreshCw, Sparkles, Terminal } from "lucide-react";
import { DATALAKE_API_URL } from "@/lib/datalake/client";
import type { AiMode } from "@/lib/datalake/types";
import type { EngineState } from "./useEngine";

const AI_LABEL: Record<AiMode, string> = {
  gemini: "IA · Gemini",
  openai: "IA · OpenAI",
  local_analytical: "IA · Analítica local (DuckDB)",
};

type Props = EngineState & { retry: () => void };

export function EngineStatus({ status, health, retry }: Props) {
  const [showHelp, setShowHelp] = useState(false);

  if (status === "checking") {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono-data text-muted-foreground">
        <Loader2 className="h-3.5 w-3.5 animate-spin text-primary dark:text-glow" />
        Conectando con el motor del Data Lake…
      </div>
    );
  }

  if (status === "online" && health) {
    const chips = [
      {
        icon: health.storage_backend === "r2" ? Database : HardDrive,
        text: health.storage_backend === "r2" ? "Cloudflare R2" : "Storage local",
      },
      { icon: Cpu, text: `DuckDB ${health.duckdb_version}` },
      { icon: Sparkles, text: AI_LABEL[health.ai_mode] },
    ];
    return (
      <div
        className="inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 px-3.5 py-2 rounded-xl glass-strong text-xs font-mono-data"
        aria-live="polite"
      >
        <span className="inline-flex items-center gap-2">
          <span className="pulse-dot" />
          <span className="text-primary dark:text-glow font-semibold">MOTOR EN LÍNEA</span>
        </span>
        {chips.map((c) => (
          <span key={c.text} className="inline-flex items-center gap-1.5 text-muted-foreground">
            <c.icon className="h-3.5 w-3.5 text-primary dark:text-glow" />
            <span className="text-foreground/90">{c.text}</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="max-w-2xl rounded-xl glass-strong border border-warning/40 p-4"
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-mono-data">
          <span className="h-2 w-2 rounded-full bg-warning" />
          <span className="font-semibold text-foreground">MOTOR SIN CONEXIÓN</span>
          <span className="text-muted-foreground hidden sm:inline">· modo vista previa</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-border glass text-xs font-medium hover:bg-accent/40 transition"
          >
            <RefreshCw className="h-3.5 w-3.5 text-primary dark:text-glow" />
            Reintentar
          </button>
          <button
            type="button"
            onClick={() => setShowHelp((v) => !v)}
            aria-expanded={showHelp}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-border glass text-xs font-medium hover:bg-accent/40 transition"
          >
            <Terminal className="h-3.5 w-3.5 text-primary dark:text-glow" />
            ¿Cómo conectarlo?
          </button>
        </div>
      </div>
      <p className="mt-2 text-[13px] text-muted-foreground leading-relaxed">
        Todavía no hay un motor respondiendo en{" "}
        <code className="font-mono-data text-[12px] text-foreground">{DATALAKE_API_URL}</code>. No
        pasa nada: la página sigue funcionando y podés explorar cómo trabaja el Lakehouse más abajo.
      </p>
      {showHelp && (
        <div className="mt-3 space-y-2.5 text-[13px] text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-foreground">Opción 1 · Motor local.</strong> En la carpeta{" "}
            <code className="font-mono-data text-[12px] text-foreground">datalake-engine</code>:
          </p>
          <pre className="rounded-lg border border-border/70 bg-muted/60 px-3 py-2 text-[12px] font-mono-data text-foreground overflow-x-auto">
            uv sync{"\n"}uv run uvicorn datalake_engine.api.main:app --reload --port 8000
          </pre>
          <p>
            <strong className="text-foreground">Opción 2 · Motor desplegado.</strong> Definí{" "}
            <code className="font-mono-data text-[12px] text-foreground">
              VITE_DATALAKE_API_URL
            </code>{" "}
            con la URL pública del servicio (por ejemplo en Railway) y reiniciá el sitio. Recordá
            incluir el dominio del sitio en{" "}
            <code className="font-mono-data text-[12px]">CORS_ORIGINS</code>.
          </p>
        </div>
      )}
    </div>
  );
}
