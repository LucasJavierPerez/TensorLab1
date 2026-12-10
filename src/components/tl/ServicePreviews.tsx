import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  Moon,
  Play,
  RefreshCw,
  Terminal,
} from "lucide-react";

export type ServicePreviewId =
  | "analitica"
  | "ingenieria"
  | "predictivo"
  | "asistentes-ai"
  | "vision"
  | "capacitacion";

export function ServicePreview({ id }: { id: ServicePreviewId }) {
  switch (id) {
    case "analitica":
      return <AnalyticsPreview />;
    case "ingenieria":
      return <PipelinePreview />;
    case "predictivo":
      return <PredictivePreview />;
    case "asistentes-ai":
      return <RagAssistantPreview />;
    case "vision":
      return <VisionPreview />;
    case "capacitacion":
      return <TrainingPreview />;
  }
}

function PreviewShell({
  label,
  right,
  children,
}: {
  label: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border/70 bg-background/80 dark:bg-background/60 overflow-hidden flex flex-col h-full">
      <div className="px-3.5 py-2.5 border-b border-border/60 bg-muted/40 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2 w-2 rounded-full bg-primary dark:bg-glow shrink-0" />
          <span className="font-mono-data text-[10px] text-muted-foreground uppercase tracking-wider truncate">
            {label}
          </span>
        </div>
        {right}
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">{children}</div>
    </div>
  );
}

/* 1. Analítica de Datos & BI */
const BI_DATA = {
  "30D": {
    kpis: [
      { label: "Margen bruto", value: "31.4%", delta: "+2.1 pp" },
      { label: "Ticket prom.", value: "$48.2K", delta: "+6.4%" },
      { label: "Quiebre stock", value: "1.8%", delta: "-1.4 pp" },
    ],
    bars: [
      { m: "S1", v: 62 },
      { m: "S2", v: 74 },
      { m: "S3", v: 69 },
      { m: "S4", v: 88 },
    ],
    note: "Ejemplo ilustrativo · actualización diaria automática",
  },
  "90D": {
    kpis: [
      { label: "Margen bruto", value: "30.8%", delta: "+3.4 pp" },
      { label: "Ticket prom.", value: "$46.9K", delta: "+9.2%" },
      { label: "Quiebre stock", value: "2.1%", delta: "-2.0 pp" },
    ],
    bars: [
      { m: "M1", v: 58 },
      { m: "M2", v: 71 },
      { m: "M3", v: 84 },
      { m: "M4", v: 79 },
      { m: "M5", v: 91 },
      { m: "M6", v: 95 },
    ],
    note: "Ejemplo ilustrativo · comparativa trimestral por línea",
  },
  "12M": {
    kpis: [
      { label: "Margen bruto", value: "29.9%", delta: "+4.8 pp" },
      { label: "Ticket prom.", value: "$44.5K", delta: "+14.0%" },
      { label: "Quiebre stock", value: "2.4%", delta: "-3.1 pp" },
    ],
    bars: [
      { m: "Q1", v: 52 },
      { m: "Q2", v: 64 },
      { m: "Q3", v: 78 },
      { m: "Q4", v: 94 },
    ],
    note: "Ejemplo ilustrativo · consolidado anual multi-sucursal",
  },
} as const;

function AnalyticsPreview() {
  const [period, setPeriod] = useState<keyof typeof BI_DATA>("90D");
  const current = BI_DATA[period];

  return (
    <PreviewShell
      label="Preview · Tablero Ejecutivo"
      right={
        <div className="flex items-center gap-1">
          {(["30D", "90D", "12M"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={[
                "px-2 py-0.5 rounded text-[10px] font-mono-data transition",
                period === p
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {p}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-3 gap-2">
        {current.kpis.map((k) => (
          <div key={k.label} className="rounded-lg border border-border/60 bg-card/60 p-2.5">
            <div className="text-[10px] text-muted-foreground truncate">{k.label}</div>
            <div className="font-display text-lg font-semibold mt-0.5">{k.value}</div>
            <div className="font-mono-data text-[10px] text-primary dark:text-glow">{k.delta}</div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border/60 bg-card/40 p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono-data text-muted-foreground uppercase">
            Evolución de contribución ({period})
          </span>
          <span className="text-[10px] font-mono-data text-primary dark:text-glow">
            Índice base 100
          </span>
        </div>
        <div className="flex items-end gap-2 h-24 pt-2">
          {current.bars.map((b) => (
            <div key={b.m} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div className="w-full relative flex-1 flex items-end">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-primary/50 to-glow/85 transition-all duration-300"
                  style={{ height: `${b.v}%` }}
                />
              </div>
              <span className="text-[10px] font-mono-data text-muted-foreground">{b.m}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-[10px] font-mono-data text-muted-foreground">{current.note}</div>
    </PreviewShell>
  );
}

/* 2. Ingeniería de Datos & Automatización */
const PIPELINE_MODES = [
  {
    id: "ingesta",
    label: "1. Ingesta",
    logs: [
      "[07:00:01] Conectando ERP SQL + 3 planillas Excel + API comercial...",
      "[07:00:04] 14,820 registros nuevos leídos sin bloqueo operativo.",
    ],
  },
  {
    id: "transform",
    label: "2. Limpieza",
    logs: [
      "[07:00:05] Normalizando fechas, CUITs y códigos de producto...",
      "[07:00:07] Validación OK: 0 duplicados · 12 anomalías aisladas en log.",
    ],
  },
  {
    id: "destino",
    label: "3. Publicación",
    logs: [
      "[07:00:09] Base analítica actualizada (PostgreSQL / DuckDB).",
      "[07:00:10] Resumen diario enviado por mail/WhatsApp a gerencia.",
    ],
  },
] as const;

function PipelinePreview() {
  const [stepIdx, setStepIdx] = useState(2);
  const current = PIPELINE_MODES[stepIdx];

  return (
    <PreviewShell
      label="Preview · Pipeline ETL"
      right={
        <button
          type="button"
          onClick={() => setStepIdx((i) => (i + 1) % PIPELINE_MODES.length)}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-foreground text-background text-[10px] font-mono-data hover:opacity-90 transition"
        >
          <RefreshCw className="h-2.5 w-2.5" />
          Siguiente paso
        </button>
      }
    >
      <div className="grid grid-cols-3 gap-2 items-center">
        <div
          className={[
            "rounded-lg border p-2.5 transition",
            stepIdx === 0 ? "border-glow/60 bg-glow/10" : "border-border/60 bg-card/50",
          ].join(" ")}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono-data text-primary dark:text-glow mb-1.5">
            <FileSpreadsheet className="h-3 w-3" /> FUENTES
          </div>
          <div className="space-y-1 text-[11px] text-muted-foreground">
            <div>• Excel / CSV</div>
            <div>• ERP / SQL</div>
            <div>• APIs externas</div>
          </div>
        </div>

        <div
          className={[
            "rounded-lg border p-2.5 transition",
            stepIdx === 1 ? "border-glow/60 bg-glow/10" : "border-border/60 bg-card/50",
          ].join(" ")}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono-data text-primary dark:text-glow mb-1.5">
            <Database className="h-3 w-3" /> PYTHON ETL
          </div>
          <div className="space-y-1 text-[11px] text-muted-foreground">
            <div>• Limpieza</div>
            <div>• Reglas negocio</div>
            <div>• Validación</div>
          </div>
        </div>

        <div
          className={[
            "rounded-lg border p-2.5 transition",
            stepIdx === 2 ? "border-glow/60 bg-glow/10" : "border-border/60 bg-card/50",
          ].join(" ")}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono-data text-primary dark:text-glow mb-1.5">
            <CheckCircle2 className="h-3 w-3" /> DESTINO
          </div>
          <div className="space-y-1 text-[11px] text-muted-foreground">
            <div>• Tableros BI</div>
            <div>• Alertas auto</div>
            <div>• Modelos ML</div>
          </div>
        </div>
      </div>

      <div className="flex gap-1.5">
        {PIPELINE_MODES.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={[
              "flex-1 py-1 rounded text-[10px] font-mono-data border transition",
              stepIdx === idx
                ? "border-glow/50 bg-glow/10 text-primary dark:text-glow font-medium"
                : "border-border/50 text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border/60 bg-muted/50 p-2.5 font-mono-data text-[10px] space-y-1 text-foreground/85">
        <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
          <Terminal className="h-3 w-3 text-primary dark:text-glow" />
          <span>EJECUCIÓN PROGRAMADA · CRON DIARIO</span>
        </div>
        {current.logs.map((line) => (
          <div key={line} className="leading-relaxed">
            {line}
          </div>
        ))}
      </div>
    </PreviewShell>
  );
}

/* 3. Modelado Predictivo & Optimización */
const FORECAST_SCENARIOS = {
  conservador: {
    label: "Conservador",
    delta: "+4.2%",
    forecast: [62, 63, 65, 64, 67, 68],
    band: 6,
  },
  base: {
    label: "Base",
    delta: "+11.5%",
    forecast: [64, 68, 71, 74, 77, 81],
    band: 8,
  },
  optimista: {
    label: "Optimista",
    delta: "+18.4%",
    forecast: [66, 72, 77, 82, 87, 92],
    band: 9,
  },
} as const;

const HIST_VALUES = [42, 46, 44, 51, 55, 53, 59, 61];

function PredictivePreview() {
  const [scenario, setScenario] = useState<keyof typeof FORECAST_SCENARIOS>("base");
  const cur = FORECAST_SCENARIOS[scenario];

  const allLen = HIST_VALUES.length + cur.forecast.length;
  const w = 300;
  const h = 92;
  const xAt = (idx: number) => (idx / (allLen - 1)) * (w - 16) + 8;
  const yAt = (val: number) => h - ((val - 30) / 72) * (h - 16) - 8;

  const histPath = HIST_VALUES.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i)},${yAt(v)}`).join(" ");
  const startIdx = HIST_VALUES.length - 1;
  const fcPoints = [HIST_VALUES[startIdx], ...cur.forecast].map(
    (v, i) => [xAt(startIdx + i), yAt(v)] as const,
  );
  const fcPath = fcPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");

  const upper = fcPoints.map((p, i) => [p[0], p[1] - (i === 0 ? 0 : cur.band + i * 1.1)]);
  const lower = fcPoints.map((p, i) => [p[0], p[1] + (i === 0 ? 0 : cur.band + i * 1.1)]).reverse();
  const bandPath =
    upper.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ") +
    " " +
    lower.map((p) => `L${p[0]},${p[1]}`).join(" ") +
    " Z";

  return (
    <PreviewShell
      label="Preview · Proyección & Bandas CI 95%"
      right={
        <div className="flex items-center gap-1">
          {(["conservador", "base", "optimista"] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScenario(sc)}
              className={[
                "px-2 py-0.5 rounded text-[10px] font-mono-data transition",
                scenario === sc
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {FORECAST_SCENARIOS[sc].label}
            </button>
          ))}
        </div>
      }
    >
      <div className="rounded-lg border border-border/60 bg-card/40 p-3">
        <div className="flex items-center justify-between text-[10px] font-mono-data mb-1.5">
          <span className="text-muted-foreground">HISTÓRICO VS. PROYECCIÓN (6M)</span>
          <span className="text-primary dark:text-glow font-medium">
            {cur.label}: {cur.delta}
          </span>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-24" preserveAspectRatio="none">
          <line
            x1={xAt(startIdx)}
            x2={xAt(startIdx)}
            y1={4}
            y2={h - 4}
            stroke="var(--border)"
            strokeDasharray="3 3"
          />
          <path d={bandPath} fill="var(--glow)" fillOpacity="0.16" />
          <path
            d={histPath}
            fill="none"
            stroke="var(--foreground)"
            strokeWidth="1.8"
            strokeOpacity="0.7"
          />
          <path d={fcPath} fill="none" stroke="var(--glow)" strokeWidth="2" strokeDasharray="4 3" />
          <circle
            cx={fcPoints[fcPoints.length - 1][0]}
            cy={fcPoints[fcPoints.length - 1][1]}
            r="3"
            fill="var(--glow)"
          />
        </svg>
        <div className="flex items-center justify-between text-[10px] font-mono-data text-muted-foreground mt-1">
          <span>Observado</span>
          <span>Hoy</span>
          <span>Horizonte +6m</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="font-mono-data text-[10px] text-muted-foreground">
          Prophet · XGBoost · Programación Lineal
        </span>
        <Link
          to="/laboratorio"
          className="inline-flex items-center gap-1 font-mono-data text-[10px] text-primary dark:text-glow hover:underline shrink-0"
        >
          <FlaskConical className="h-3 w-3" />
          Ver modelos reales <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </PreviewShell>
  );
}

/* 4. Analista Nocturno & Chat Privado con IA */
const NIGHT_SHIFT = {
  salud: {
    label: "Salud & Gestión",
    context: "Centro de salud y rehabilitación · 2 áreas operativas",
    findings: [
      {
        title: "Ausentismo en Kinesiología: 14,2 % ayer",
        detail:
          "Contra 8,9 % promedio de las últimas 8 semanas (+5,3 pp). Concentrado en 2 franjas de la tarde.",
        pills: ["SQL verificado", "0 PII al modelo"],
      },
      {
        title: "Huecos de carga: 3 profesionales sin registrar asistencias",
        detail:
          "11 turnos cerrados sin asistencia cargada; impactan en la facturación a obras sociales del mes.",
        pills: ["SQL verificado", "Cifras 100 %"],
      },
      {
        title: "Proyección de cierre mensual: 1.840 prestaciones",
        detail: "Banda de error ±1 MAE = ±62 según backtesting de los últimos 6 cierres.",
        pills: ["Backtest ±1 MAE", "0 PII al modelo"],
      },
    ],
  },
  distribuidora: {
    label: "Distribuidora",
    context: "Distribuidora mayorista · ERP + planillas de reparto",
    findings: [
      {
        title: "Quiebre de stock en 6 SKUs de alta rotación",
        detail:
          "Cobertura de 1,8 días vs. 6,5 días promedio de las últimas 8 semanas. Reposición sugerida antes del jueves.",
        pills: ["SQL verificado", "Cifras 100 %"],
      },
      {
        title: "Margen de la zona Sur: -2,4 pp vs. semana anterior",
        detail: "Explicado por flete (+9 %) y descuentos fuera de lista en 14 pedidos.",
        pills: ["SQL verificado", "Revisor: sin contradicciones"],
      },
      {
        title: "Proyección de facturación mensual: 100 % ± 4 %",
        detail:
          "Banda ±1 MAE del backtest sobre los últimos 6 meses; hoy viene 3,1 % por debajo del ritmo esperado.",
        pills: ["Backtest ±1 MAE"],
      },
    ],
  },
  industria: {
    label: "Industria / Planta",
    context: "Planta de producción · MES + registros de calidad",
    findings: [
      {
        title: "Paradas no programadas en Línea 3: 94 min ayer",
        detail:
          "Contra 31 min promedio de las últimas 6 semanas. Causa más frecuente: cambio de formato.",
        pills: ["SQL verificado", "Cifras 100 %"],
      },
      {
        title: "Rechazo de calidad en turno noche: 3,8 %",
        detail:
          "Supera el umbral de 2,5 % definido por planta. 4 de 5 lotes afectados comparten la misma materia prima.",
        pills: ["SQL verificado", "Revisor: sin contradicciones"],
      },
      {
        title: "Proyección de producción mensual: 96 % del plan",
        detail: "Banda ±1 MAE del backtest = ±2,7 pp. Brecha concentrada en la segunda quincena.",
        pills: ["Backtest ±1 MAE"],
      },
    ],
  },
} as const;

const NIGHT_STATUS = [
  "Cálculo Python",
  "LLM local",
  "Revisor",
  "Cifras verificadas: 100%",
] as const;

const CHAT_EXAMPLES = [
  {
    q: "¿Qué línea perdió margen en Q3?",
    a: "La línea Distribución Sur redujo su margen en 3.2 pp por aumento en costo logístico (+11%) y descuentos comerciales no compensados.",
    sources: ["Margenes_Q3.xlsx · Hoja 2", "Costos_Flete_2026.csv"],
  },
  {
    q: "¿Cuál es la dosis óptima de N en Zona B?",
    a: "Según la curva Mitscherlich ajustada (MO 3.1%, P Bray 14 ppm), la dosis óptima económica es 118 kg N/ha con margen estimado de USD 640/ha.",
    sources: ["02_nutricion_suelos.ipynb", "Analisis_Suelo_Lote4.pdf"],
  },
  {
    q: "¿Qué exige el protocolo ante desvío térmico?",
    a: "Si el sensor supera 8 °C por más de 15 minutos, aislar el lote afectado, registrar ticket en sistema y notificar a control de calidad antes de liberar despacho.",
    sources: ["Manual_Calidad_v4.pdf · p.18"],
  },
  {
    q: "¿Cuántos pedidos quedaron sin facturar este mes?",
    a: "Hay 37 pedidos entregados sin factura emitida, por un total de 4,2 % del volumen del mes. 29 corresponden a 3 clientes con facturación semanal.",
    sources: ["SQL · pedidos ⨝ facturas (solo lectura)", "Reglas_Facturacion.pdf · p.4"],
  },
] as const;

function VerifiedPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-glow/10 border border-glow/30 text-[9px] font-mono-data text-primary dark:text-glow">
      <CheckCircle2 className="h-2.5 w-2.5" />
      {children}
    </span>
  );
}

function RagAssistantPreview() {
  const [tab, setTab] = useState<"noche" | "chat">("noche");
  const [industry, setIndustry] = useState<keyof typeof NIGHT_SHIFT>("salud");
  const [selected, setSelected] = useState(0);
  const night = NIGHT_SHIFT[industry];
  const chat = CHAT_EXAMPLES[selected];

  return (
    <PreviewShell
      label="Preview · Analista Nocturno & Chat Privado"
      right={
        <div className="flex items-center gap-1">
          {(
            [
              { id: "noche", label: "Turno Noche · 07:00", icon: Moon },
              { id: "chat", label: "Chat de día · SQL & Docs", icon: Bot },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={[
                "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono-data transition",
                tab === t.id
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              <t.icon className="h-2.5 w-2.5" />
              <span className="hidden sm:inline">{t.label}</span>
              <span className="sm:hidden">{t.id === "noche" ? "Noche" : "Chat"}</span>
            </button>
          ))}
        </div>
      }
    >
      {tab === "noche" ? (
        <>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(NIGHT_SHIFT) as (keyof typeof NIGHT_SHIFT)[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setIndustry(k)}
                className={[
                  "px-2.5 py-1 rounded-md text-[10px] border transition",
                  industry === k
                    ? "border-glow/50 bg-glow/10 text-foreground font-medium"
                    : "border-border/60 bg-card/40 text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {NIGHT_SHIFT[k].label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1 text-[9px] font-mono-data text-muted-foreground">
            {NIGHT_STATUS.map((st, i) => (
              <span key={st} className="inline-flex items-center gap-1">
                <span
                  className={
                    i === NIGHT_STATUS.length - 1 ? "text-primary dark:text-glow font-medium" : ""
                  }
                >
                  {st}
                </span>
                {i < NIGHT_STATUS.length - 1 && <ArrowRight className="h-2.5 w-2.5" />}
              </span>
            ))}
          </div>

          <div className="rounded-lg border border-border/60 bg-card/50 p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono-data">
              <span className="text-primary dark:text-glow font-medium">
                INFORME 07:00 · HALLAZGOS
              </span>
              <span className="text-muted-foreground truncate">{night.context}</span>
            </div>
            <ol className="space-y-2.5">
              {night.findings.map((f, idx) => (
                <li key={f.title} className="flex items-start gap-2">
                  <span className="font-mono-data text-[10px] text-primary dark:text-glow mt-0.5">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-foreground leading-snug">
                      {f.title}
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">{f.detail}</p>
                    <div className="flex flex-wrap gap-1">
                      {f.pills.map((p) => (
                        <VerifiedPill key={p}>{p}</VerifiedPill>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="text-[10px] font-mono-data text-muted-foreground">
            Infraestructura privada · Sin APIs públicas · Costo de tokens: USD 0 · Ejemplos
            ilustrativos
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-wrap gap-1.5">
            {CHAT_EXAMPLES.map((item, idx) => (
              <button
                key={item.q}
                type="button"
                onClick={() => setSelected(idx)}
                className={[
                  "px-2.5 py-1 rounded-md text-[10px] text-left border transition",
                  selected === idx
                    ? "border-glow/50 bg-glow/10 text-foreground font-medium"
                    : "border-border/60 bg-card/40 text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {item.q}
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-border/60 bg-card/50 p-3 space-y-2.5">
            <div className="flex items-start gap-2">
              <Bot className="h-3.5 w-3.5 text-primary dark:text-glow shrink-0 mt-0.5" />
              <p className="text-xs text-foreground/90 leading-relaxed">{chat.a}</p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/50">
              <span className="text-[10px] font-mono-data text-muted-foreground">Fuentes:</span>
              {chat.sources.map((src) => (
                <span
                  key={src}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-muted/70 text-[10px] font-mono-data text-foreground/85"
                >
                  <FileText className="h-2.5 w-2.5 text-primary dark:text-glow" />
                  {src}
                </span>
              ))}
              <VerifiedPill>Verificado</VerifiedPill>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono-data">
            <span className="text-muted-foreground">
              Respuestas trazables · sobre tus archivos y tu base
            </span>
            <Link
              to="/laboratorio"
              className="inline-flex items-center gap-1 text-primary dark:text-glow hover:underline"
            >
              Probar Lab AI en vivo <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </>
      )}
    </PreviewShell>
  );
}

/* 5. Computer Vision & Sensores */
function VisionPreview() {
  const [tab, setTab] = useState<"video" | "casos">("video");

  return (
    <PreviewShell
      label="Demo Real · Computer Vision"
      right={
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab("video")}
            className={[
              "px-2 py-0.5 rounded text-[10px] font-mono-data transition inline-flex items-center gap-1",
              tab === "video"
                ? "bg-foreground text-background font-medium"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            <Play className="h-2.5 w-2.5" /> Video real
          </button>
          <button
            type="button"
            onClick={() => setTab("casos")}
            className={[
              "px-2 py-0.5 rounded text-[10px] font-mono-data transition",
              tab === "casos"
                ? "bg-foreground text-background font-medium"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            Otros usos
          </button>
        </div>
      }
    >
      {tab === "video" ? (
        <div className="relative rounded-lg overflow-hidden border border-border/60 aspect-video bg-black/80">
          <video
            src="/ganado_detectado.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded-md glass-strong text-[10px] font-mono-data">
            <span className="text-primary dark:text-glow font-medium">
              YOLO · DETECCIÓN + CONTEO
            </span>
            <span className="text-muted-foreground">Edge / Cloud</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {[
            {
              t: "Conteo automático",
              d: "Hacienda, pallets, bultos o vehículos en ingreso/egreso con cámara fija.",
            },
            {
              t: "Control de calidad visual",
              d: "Detección de defectos, piezas faltantes o etiquetas en línea de producción.",
            },
            {
              t: "Monitoreo satelital / drone",
              d: "Índices NDVI, mapeo de malezas o seguimiento de obra.",
            },
          ].map((c) => (
            <div key={c.t} className="rounded-lg border border-border/60 bg-card/50 p-2.5">
              <div className="text-xs font-medium text-foreground">{c.t}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{c.d}</div>
            </div>
          ))}
        </div>
      )}
      <div className="text-[10px] font-mono-data text-muted-foreground">
        Inferencia optimizada sobre cámaras existentes sin cambiar hardware
      </div>
    </PreviewShell>
  );
}

/* 6. Capacitación & Mentoría Aplicada */
const TRAINING_TRACKS = {
  python: {
    label: "Python & Datos",
    audience: "Analistas y equipos técnicos",
    modules: [
      "Automatización de Excel y limpieza con Pandas / Polars",
      "Análisis exploratorio, estadística aplicada y visualización",
      "Proyecto integrador con datasets reales de tu empresa",
    ],
    output: "Notebooks reutilizables + scripts productivos para el equipo",
  },
  bi: {
    label: "BI & KPIs",
    audience: "Mandos medios y gestión",
    modules: [
      "Diseño de métricas accionables (evitar métricas vanidosas)",
      "Modelado de datos y construcción de tableros ejecutivos",
      "Lectura crítica de reportes y toma de decisiones con datos",
    ],
    output: "Manual de KPIs + tablero piloto armado durante el taller",
  },
  ia: {
    label: "IA Aplicada",
    audience: "Equipos operativos y dirección",
    modules: [
      "Casos reales de alto ROI vs. humo en IA generativa",
      "Flujos prácticos con documentos, planillas y automatización",
      "Criterios de privacidad, validación y gobierno de datos",
    ],
    output: "Guía de adopción interna + prompts y flujos verificados",
  },
} as const;

function TrainingPreview() {
  const [track, setTrack] = useState<keyof typeof TRAINING_TRACKS>("python");
  const cur = TRAINING_TRACKS[track];

  return (
    <PreviewShell
      label="Preview · Programa de Capacitación"
      right={
        <div className="flex items-center gap-1">
          {(["python", "bi", "ia"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setTrack(k)}
              className={[
                "px-2 py-0.5 rounded text-[10px] font-mono-data transition",
                track === k
                  ? "bg-foreground text-background font-medium"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {TRAINING_TRACKS[k].label}
            </button>
          ))}
        </div>
      }
    >
      <div className="rounded-lg border border-border/60 bg-card/50 p-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono-data">
          <span className="text-primary dark:text-glow uppercase">Público: {cur.audience}</span>
          <span className="text-muted-foreground">100% práctico</span>
        </div>
        <ul className="space-y-1.5 pt-1">
          {cur.modules.map((m, idx) => (
            <li key={m} className="flex items-start gap-2 text-xs text-foreground/90">
              <span className="font-mono-data text-[10px] text-primary dark:text-glow mt-0.5">
                0{idx + 1}
              </span>
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <ArrowRight className="h-3.5 w-3.5 text-primary dark:text-glow shrink-0" />
        <span>
          <strong className="text-foreground">Se llevan:</strong> {cur.output}
        </span>
      </div>
    </PreviewShell>
  );
}
