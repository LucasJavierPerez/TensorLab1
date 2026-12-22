import { useCallback, useEffect, useRef, useState } from "react";
import { FEATURED_SAMPLE, ingestFile, runSample } from "@/lib/datalake/client";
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

type Props = {
  engine: EngineState & { retry: () => void };
  /** Incremented by the page to run the featured sample; 0 means not requested. */
  featuredRequest: number;
};

export function Sandbox({ engine, featuredRequest }: Props) {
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

  useEffect(() => {
    if (featuredRequest > 0) {
      void execute(FEATURED_SAMPLE.filename, () => runSample(FEATURED_SAMPLE.id));
    }
  }, [featuredRequest, execute]);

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
            title="Miralo con un ejemplo o con tu propio archivo"
          >
            Los archivos de ejemplo son ficticios, pero los resultados no están armados de antemano:
            el motor los calcula en el momento.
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
