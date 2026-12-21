import { useCallback, useEffect, useRef, useState } from "react";
import { ingestFile, runSample } from "@/lib/datalake/client";
import type { RunAnalysisResponse, SampleInfo } from "@/lib/datalake/types";
import { IngestZone } from "./IngestZone";
import { MedallionStepper } from "./MedallionStepper";
import { ResultWorkspace } from "./ResultWorkspace";
import { SectionTitle } from "./shared";
import type { EngineState } from "./useEngine";

type Phase =
  | { kind: "idle" }
  | { kind: "processing"; label: string }
  | { kind: "done"; run: RunAnalysisResponse };

export function Sandbox({ engine }: { engine: EngineState & { retry: () => void } }) {
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [error, setError] = useState<string | null>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);

  const execute = useCallback(async (label: string, job: () => Promise<RunAnalysisResponse>) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setError(null);
    setPhase({ kind: "processing", label });
    try {
      const run = await job();
      setPhase({ kind: "done", run });
    } catch (e) {
      setError(e instanceof Error ? e.message : "No pudimos procesar el archivo.");
      setPhase({ kind: "idle" });
    } finally {
      inFlight.current = false;
    }
  }, []);

  // Bring the sandbox into view when a run starts or finishes (client-only effect).
  useEffect(() => {
    if (phase.kind !== "idle") {
      anchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [phase.kind]);

  return (
    <section id="sandbox" className="scroll-mt-20 py-12 md:py-16 border-b border-border/70">
      <div className="mx-auto max-w-[1400px] px-6">
        <div ref={anchorRef} className="scroll-mt-20 mb-6">
          <SectionTitle
            tag="— Módulo 1 · Sandbox en vivo"
            title="Probalo con un archivo real (o uno sucio de muestra)"
          >
            No hay datos de ejemplo escritos a mano: lo que ves abajo lo calcula el motor en este
            momento sobre el archivo que elijas.
          </SectionTitle>
        </div>

        {phase.kind === "idle" && (
          <IngestZone
            engine={engine}
            error={error}
            onFile={(file) => void execute(file.name, () => ingestFile(file))}
            onSample={(s: SampleInfo) => void execute(s.filename, () => runSample(s.id))}
          />
        )}
        {phase.kind === "processing" && <MedallionStepper label={phase.label} />}
        {phase.kind === "done" && (
          <ResultWorkspace
            run={phase.run}
            onReset={() => {
              setError(null);
              setPhase({ kind: "idle" });
            }}
          />
        )}
      </div>
    </section>
  );
}
