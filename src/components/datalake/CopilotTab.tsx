import { useState } from "react";
import { AlertTriangle, ChevronDown, Loader2, Send, Sparkles } from "lucide-react";
import { askRun } from "@/lib/datalake/client";
import type { AiMode, AskResponse, RunAnalysisResponse } from "@/lib/datalake/types";
import { DataTable } from "./shared";

const MODE_LABEL: Record<AiMode, string> = {
  gemini: "Gemini",
  openai: "OpenAI",
  local_analytical: "Consulta directa · DuckDB",
};

export function CopilotTab({ run }: { run: RunAnalysisResponse }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answer, setAnswer] = useState<AskResponse | null>(null);
  const [showSql, setShowSql] = useState(false);

  const ask = async (q: string) => {
    const text = q.trim();
    if (!text || loading) return;
    setQuestion(text);
    setLoading(true);
    setError(null);
    try {
      const res = await askRun(run.run_id, text);
      setAnswer(res);
      setShowSql(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No pudimos responder esa pregunta.");
    } finally {
      setLoading(false);
    }
  };

  const suggestions = run.gold.suggested_questions;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="h-4 w-4 text-primary dark:text-glow" />
          <h3 className="font-display text-lg font-semibold">Preguntale a tus datos</h3>
        </div>
        <p className="text-[13px] text-muted-foreground leading-relaxed max-w-2xl">
          Escribí tu pregunta en español y la convertimos en una consulta sobre la tabla ya limpia.
          Funciona mejor con totales, promedios y rankings, y podés ver el SQL que se ejecutó.
        </p>
      </div>

      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              disabled={loading}
              onClick={() => void ask(s)}
              className="text-left rounded-full border border-glow/35 bg-glow/8 px-3 py-1.5 text-[12.5px] text-foreground hover:bg-glow/15 hover:border-glow/60 transition disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(question);
        }}
        className="flex gap-2"
      >
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={500}
          placeholder="Ej: ¿Cuál es el lote con mayor rendimiento?"
          aria-label="Pregunta sobre tus datos"
          className="flex-1 h-11 rounded-md border border-input bg-card px-3.5 text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring/60"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="inline-flex items-center gap-1.5 h-11 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Preguntar
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="inline-flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-[13px]"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-destructive" />
          {error}
        </div>
      )}

      {answer && (
        <div className="glass-strong rounded-xl p-5 space-y-4" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[12.5px] font-mono-data text-muted-foreground">
              “{answer.question}”
            </div>
            <span className="text-[10px] font-mono-data px-1.5 py-0.5 rounded bg-glow/15 text-primary dark:text-glow">
              {MODE_LABEL[answer.mode]}
            </span>
          </div>
          <p className="text-[15px] leading-relaxed text-foreground whitespace-pre-line">
            {answer.answer}
          </p>

          {answer.sql_used && (
            <div>
              <button
                type="button"
                onClick={() => setShowSql((v) => !v)}
                aria-expanded={showSql}
                className="inline-flex items-center gap-1.5 text-xs font-mono-data text-primary dark:text-glow hover:underline"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${showSql ? "rotate-180" : ""}`}
                />
                {showSql ? "Ocultar" : "Ver"} SQL de DuckDB
              </button>
              {showSql && (
                <pre className="mt-2 rounded-lg border border-border/70 bg-muted/60 p-3 text-[12px] font-mono-data text-foreground overflow-x-auto whitespace-pre-wrap">
                  {answer.sql_used}
                </pre>
              )}
            </div>
          )}

          {answer.data_preview.length > 0 && (
            <DataTable rows={answer.data_preview} caption="Resultado de la consulta" />
          )}
        </div>
      )}
    </div>
  );
}
