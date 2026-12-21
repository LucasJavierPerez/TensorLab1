export type StorageBackend = "r2" | "local";
export type AiMode = "gemini" | "openai" | "local_analytical";
export type Severity = "high" | "medium" | "low";
export type Dtype = "date" | "number" | "category" | "text";
export type Row = Record<string, unknown>;

export interface HealthResponse {
  status: string;
  storage_backend: StorageBackend;
  ai_mode: AiMode;
  duckdb_version: string;
}

export interface SampleInfo {
  id: string;
  name: string;
  vertical: string;
  description: string;
  filename: string;
  rows_approx: number;
}

export interface BronzeIssue {
  id: string;
  severity: Severity;
  category: string;
  column: string | null;
  count: number;
  message: string;
  examples: string[];
}

export interface SchemaColumn {
  name: string;
  original_name: string;
  dtype: Dtype;
  null_count: number;
  unique_count: number;
}

export interface GoldKpi {
  label: string;
  value: string;
  numeric_value: number | null;
  subtitle: string;
}

export interface GoldChart {
  id: string;
  type: "bar" | "line" | "area";
  title: string;
  subtitle: string;
  x_key: string;
  y_key: string;
  y_label: string;
  data: Array<{ x: string; y: number }>;
}

export interface GoldAnomaly {
  row_index: number;
  score: number;
  severity: "high" | "medium";
  reason: string;
  metric_column: string;
  metric_value: number;
  expected_range: string;
  record: Row;
}

export interface RunAnalysisResponse {
  run_id: string;
  filename: string;
  created_at: string;
  expires_at: string;
  storage: {
    backend: StorageBackend;
    bronze_uri: string;
    silver_uri: string;
    gold_uri: string;
  };
  bronze: {
    row_count: number;
    column_count: number;
    raw_columns: string[];
    sample_rows: Row[];
    issues: BronzeIssue[];
  };
  silver: {
    health_score_before: number;
    health_score_after: number;
    row_count: number;
    column_count: number;
    duplicates_removed: number;
    empty_rows_removed: number;
    empty_columns_removed: number;
    cells_cleaned: number;
    schema: SchemaColumn[];
    transformations: string[];
    sample_rows: Row[];
  };
  gold: {
    kpis: GoldKpi[];
    charts: GoldChart[];
    anomalies: GoldAnomaly[];
    suggested_questions: string[];
  };
}

export interface AskResponse {
  run_id: string;
  question: string;
  answer: string;
  mode: AiMode;
  sql_used: string | null;
  data_preview: Row[];
}
