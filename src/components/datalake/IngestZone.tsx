import { useRef, useState } from "react";
import {
  AlertTriangle,
  Download,
  FileSpreadsheet,
  Play,
  Tractor,
  Truck,
  UploadCloud,
} from "lucide-react";
import { FEATURED_SAMPLE, sampleDownloadUrl, validateUpload } from "@/lib/datalake/client";
import type { SampleInfo } from "@/lib/datalake/types";
import type { EngineState } from "./useEngine";

type Props = {
  engine: EngineState & { retry: () => void };
  onFile: (file: File) => void;
  onSample: (sample: SampleInfo) => void;
  error: string | null;
};

function sampleIcon(sample: SampleInfo) {
  const v = `${sample.vertical} ${sample.id}`.toLowerCase();
  return v.includes("log") || v.includes("flota") ? Truck : Tractor;
}

export function IngestZone({ engine, onFile, onSample, error }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const offline = engine.status === "offline";

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const problem = validateUpload(file);
    if (problem) {
      setLocalError(problem);
      return;
    }
    setLocalError(null);
    onFile(file);
  };

  const shownError = localError ?? error;

  return (
    <div className="grid grid-cols-12 gap-5">
      {shownError && (
        <div
          role="alert"
          className="col-span-12 flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-[13px] text-foreground"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-destructive" />
          <span>{shownError}</span>
        </div>
      )}

      {/* Samples */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-3">
        <div className="label-tag">Empezá con un ejemplo</div>
        {engine.status === "checking" && (
          <div className="glass rounded-xl p-5 text-sm text-muted-foreground">
            Buscando muestras disponibles…
          </div>
        )}
        {engine.status !== "checking" && engine.samples.length === 0 && (
          <div className="glass rounded-xl p-5 text-sm text-muted-foreground leading-relaxed">
            Las muestras (Agro, Campo &amp; Logística, Flota) aparecen acá apenas el motor responda.
          </div>
        )}
        {engine.samples.map((s) => {
          const Icon = sampleIcon(s);
          const featured = s.id === FEATURED_SAMPLE.id;
          return (
            <div
              key={s.id}
              className={`glass-strong rounded-xl flex flex-col gap-3 ${
                featured ? "p-6 border border-glow/50 bg-glow/5" : "p-4"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="h-9 w-9 shrink-0 rounded-lg border border-border/70 bg-accent/70 grid place-items-center text-primary dark:text-glow">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15px] font-semibold leading-snug">
                      {s.name}
                    </span>
                    <span className="text-[10px] font-mono-data px-1.5 py-0.5 rounded bg-glow/15 text-primary dark:text-glow">
                      {s.vertical.toUpperCase()}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-muted-foreground leading-snug">
                    {s.description}
                  </p>
                  <div className="mt-1 text-[11px] font-mono-data text-muted-foreground">
                    ~{s.rows_approx.toLocaleString("es-AR")} filas · {s.filename}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onSample(s)}
                  className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md text-[13px] font-medium transition ${
                    featured
                      ? "bg-foreground text-background hover:opacity-90"
                      : "border border-border glass hover:bg-accent/40"
                  }`}
                >
                  <Play className="h-3.5 w-3.5" />
                  Ver ejemplo
                </button>
                <a
                  href={sampleDownloadUrl(s.id)}
                  download={s.filename}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-border glass text-[13px] font-medium hover:bg-accent/40 transition"
                >
                  <Download className="h-3.5 w-3.5 text-primary dark:text-glow" />
                  Descargar Excel sucio
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dropzone */}
      <div className="col-span-12 lg:col-span-5">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!offline) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            if (!offline) handleFile(e.dataTransfer.files?.[0]);
          }}
          className={[
            "relative h-full min-h-[280px] rounded-2xl border-2 border-dashed p-6 md:p-8 flex flex-col items-center justify-center text-center transition",
            offline
              ? "border-border/70 bg-muted/30 opacity-80"
              : dragging
                ? "border-glow bg-glow/10 clinical-glow"
                : "border-border bg-card/70 hover:border-glow/60 hover:bg-glow/5",
          ].join(" ")}
        >
          <span className="h-14 w-14 rounded-2xl border border-glow/40 bg-glow/10 grid place-items-center text-primary dark:text-glow">
            <UploadCloud className="h-7 w-7" />
          </span>
          <h3 className="mt-4 font-display text-xl font-semibold">
            {dragging ? "Soltá el archivo acá" : "O probá con tu propio archivo"}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Arrastralo acá o elegilo. Formatos{" "}
            <span className="font-mono-data text-foreground">.xlsx</span>,{" "}
            <span className="font-mono-data text-foreground">.xls</span> o{" "}
            <span className="font-mono-data text-foreground">.csv</span> · hasta 5 MB. Los archivos
            se borran solos a las 24 h.
          </p>
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            className="sr-only"
            aria-label="Elegir archivo Excel o CSV"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            disabled={offline}
            onClick={() => inputRef.current?.click()}
            className="mt-5 inline-flex items-center gap-1.5 h-10 px-5 rounded-md border border-border glass text-sm font-medium hover:bg-accent/40 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Elegir archivo
          </button>
          {offline && (
            <p className="mt-3 text-xs font-mono-data text-muted-foreground">
              Disponible cuando el motor esté conectado.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
