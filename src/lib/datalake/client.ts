import type { AskResponse, HealthResponse, RunAnalysisResponse, SampleInfo } from "./types";

/**
 * Datalake engine client. Every function here performs network I/O and must only be
 * called from effects or event handlers (never during render) to stay SSR-safe.
 */
const DEFAULT_DATALAKE_API_URL = import.meta.env.DEV
  ? "http://localhost:8000"
  : "https://datalakeengine-production.up.railway.app";

export const DATALAKE_API_URL: string = (
  (import.meta.env.VITE_DATALAKE_API_URL as string | undefined) || DEFAULT_DATALAKE_API_URL
).replace(/\/+$/, "");

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_EXTENSIONS = [".xlsx", ".xls", ".csv"];

/** Sample launched by the page's main call to action. */
export const FEATURED_SAMPLE = { id: "agro_lotes", filename: "agro_lotes_sucios.xlsx" };

export class DatalakeApiError extends Error {
  status: number | null;
  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "DatalakeApiError";
    this.status = status;
  }
}

export function validateUpload(file: File): string | null {
  const name = file.name.toLowerCase();
  if (!ACCEPTED_EXTENSIONS.some((ext) => name.endsWith(ext))) {
    return "Formato no soportado. Subí un archivo .xlsx, .xls o .csv.";
  }
  if (file.size === 0) {
    return "El archivo está vacío. Probá con otro.";
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    const mb = (file.size / (1024 * 1024)).toFixed(1).replace(".", ",");
    return `El archivo pesa ${mb} MB y el máximo de la demo es 5 MB. Probá con una muestra más chica.`;
  }
  return null;
}

async function parseError(res: Response): Promise<DatalakeApiError> {
  let detail = "";
  try {
    const body = (await res.json()) as { detail?: unknown };
    if (typeof body.detail === "string") detail = body.detail;
  } catch {
    // body was not JSON; fall back to the status text
  }
  const fallback =
    res.status === 413
      ? "El archivo supera el tamaño máximo permitido."
      : res.status === 429
        ? "Demasiadas consultas seguidas. Esperá unos segundos y probá de nuevo."
        : `El motor respondió con un error (${res.status}).`;
  return new DatalakeApiError(detail || fallback, res.status);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${DATALAKE_API_URL}${path}`, init);
  } catch {
    throw new DatalakeApiError(
      "No se pudo conectar con el motor del Data Lake. Revisá que esté en línea.",
    );
  }
  if (!res.ok) throw await parseError(res);
  return (await res.json()) as T;
}

export function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  return request<HealthResponse>("/api/v1/health", { signal });
}

export async function getSamples(signal?: AbortSignal): Promise<SampleInfo[]> {
  const body = await request<{ samples: SampleInfo[] }>("/api/v1/samples", { signal });
  return body.samples;
}

export function runSample(sampleId: string): Promise<RunAnalysisResponse> {
  return request<RunAnalysisResponse>(`/api/v1/samples/${encodeURIComponent(sampleId)}/run`, {
    method: "POST",
  });
}

export function ingestFile(file: File): Promise<RunAnalysisResponse> {
  const form = new FormData();
  form.append("file", file);
  return request<RunAnalysisResponse>("/api/v1/ingest", { method: "POST", body: form });
}

export function askRun(runId: string, question: string): Promise<AskResponse> {
  return request<AskResponse>(`/api/v1/runs/${encodeURIComponent(runId)}/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
}

export function sampleDownloadUrl(sampleId: string): string {
  return `${DATALAKE_API_URL}/api/v1/samples/${encodeURIComponent(sampleId)}/download`;
}

export function exportUrl(runId: string, format: "csv" | "parquet"): string {
  return `${DATALAKE_API_URL}/api/v1/runs/${encodeURIComponent(runId)}/export?format=${format}`;
}
