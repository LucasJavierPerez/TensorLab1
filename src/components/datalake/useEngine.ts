import { useCallback, useEffect, useState } from "react";
import { getHealth, getSamples } from "@/lib/datalake/client";
import type { HealthResponse, SampleInfo } from "@/lib/datalake/types";

export type EngineState =
  | { status: "checking"; health: null; samples: SampleInfo[] }
  | { status: "online"; health: HealthResponse; samples: SampleInfo[] }
  | { status: "offline"; health: null; samples: SampleInfo[] };

/** Probes the engine once on mount (client only) and again whenever `retry` is called. */
export function useEngine(): EngineState & { retry: () => void } {
  const [state, setState] = useState<EngineState>({
    status: "checking",
    health: null,
    samples: [],
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    // Timeout so a black-holed URL does not leave the badge "checking" forever.
    const timer = setTimeout(() => controller.abort(), 8000);

    (async () => {
      try {
        const health = await getHealth(controller.signal);
        const samples = await getSamples(controller.signal).catch(() => [] as SampleInfo[]);
        if (!cancelled) setState({ status: "online", health, samples });
      } catch {
        if (!cancelled) setState({ status: "offline", health: null, samples: [] });
      } finally {
        clearTimeout(timer);
      }
    })();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setState({ status: "checking", health: null, samples: [] });
    setAttempt((a) => a + 1);
  }, []);

  return { ...state, retry };
}
