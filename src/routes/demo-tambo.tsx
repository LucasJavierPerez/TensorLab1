import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  DollarSign,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  MessageCircle,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { Header } from "@/components/tl/Header";
import { Footer } from "@/components/tl/Footer";

export const Route = createFileRoute("/demo-tambo")({
  head: () => ({
    meta: [
      { title: "Demo Interactivo para Tambos & Agrónomos · TensorLabs" },
      {
        name: "description",
        content:
          "Ejemplo interactivo de analítica lechera: simulador de margen libre de alimentación (IOFC), alertas tempranas por curva de lactancia y cruce automático de planillas.",
      },
      { property: "og:title", content: "Demo Analítica para Tambos · TensorLabs" },
      {
        property: "og:description",
        content:
          "Cómo transformar planillas de control lechero y alimentación en alertas tempranas y margen medible por vaca.",
      },
    ],
  }),
  component: DemoTambo,
});

type LoteKey = "todos" | "alta" | "media" | "vaquillonas";

const COW_ALERTS: {
  id: string;
  lote: Exclude<LoteKey, "todos">;
  loteLabel: string;
  del: number;
  esperado: number;
  real: number;
  estado: "critico" | "atencion" | "ok";
  accion: string;
}[] = [
  {
    id: "#418",
    lote: "alta",
    loteLabel: "Lote Alta",
    del: 64,
    esperado: 36.4,
    real: 29.8,
    estado: "critico",
    accion: "Caída -18.1% en 3 días · revisar mastitis subclínica o consumo",
  },
  {
    id: "#205",
    lote: "alta",
    loteLabel: "Lote Alta",
    del: 48,
    esperado: 38.0,
    real: 33.4,
    estado: "atencion",
    accion: "Desvío -12.1% previo al pico · chequear condición corporal y rumia",
  },
  {
    id: "#612",
    lote: "vaquillonas",
    loteLabel: "Vaquillonas 1er parto",
    del: 92,
    esperado: 26.8,
    real: 22.9,
    estado: "critico",
    accion: "Caída brusca -14.6% · evaluar estrés térmico o competencia en comedero",
  },
  {
    id: "#319",
    lote: "media",
    loteLabel: "Lote Media",
    del: 155,
    esperado: 27.2,
    real: 24.5,
    estado: "atencion",
    accion: "Persistencia por debajo de curva Wood · ajustar balance energético",
  },
  {
    id: "#104",
    lote: "alta",
    loteLabel: "Lote Alta",
    del: 71,
    esperado: 35.9,
    real: 36.8,
    estado: "ok",
    accion: "Por encima de curva esperada (+2.5%) · sin desvíos",
  },
  {
    id: "#527",
    lote: "vaquillonas",
    loteLabel: "Vaquillonas 1er parto",
    del: 58,
    esperado: 28.4,
    real: 29.1,
    estado: "ok",
    accion: "Pico estable (+2.4%) · buena conversión de materia seca",
  },
];

// Curva de lactancia Wood determinística (DEL 15 a 285)
const DEL_POINTS = [15, 30, 45, 60, 90, 120, 150, 180, 210, 240, 270, 300];
const EXPECTED_CURVE = [26.5, 33.2, 36.4, 36.8, 34.5, 31.6, 28.9, 26.4, 24.1, 21.9, 19.8, 17.9];
const ACTUAL_CURVE = [26.2, 32.8, 35.1, 34.4, 31.8, 29.5, 27.6, 25.1, 22.8, 20.6, 18.8, 17.1];

function DemoTambo() {
  // Simulador interactivo de impacto económico
  const [vacas, setVacas] = useState(250);
  const [litrosPorVaca, setLitrosPorVaca] = useState(26);
  const [precioLeche, setPrecioLeche] = useState(0.38);
  const [costoAlim, setCostoAlim] = useState(4.9);

  // Filtro de alertas
  const [loteFilter, setLoteFilter] = useState<LoteKey>("todos");

  // Cálculos claros de economía lechera
  const litrosDia = vacas * litrosPorVaca;
  const litrosMes = litrosDia * 30;
  const ingresoDia = litrosDia * precioLeche;
  const costoAlimDia = vacas * costoAlim;
  const iofcPorVacaDia = litrosPorVaca * precioLeche - costoAlim;
  const iofcMes = iofcPorVacaDia * vacas * 30;
  const pctAlimSobreIngreso = ingresoDia > 0 ? (costoAlimDia / ingresoDia) * 100 : 0;

  // Escenario de mejora conservadora mediante control de desvíos (+1.2 L/VO/día y -4% desperdicio/desajuste de ración)
  const extraLitrosDia = vacas * 1.2;
  const gananciaExtraLecheMes = extraLitrosDia * precioLeche * 30;
  const ahorroRacionMes = costoAlimDia * 0.04 * 30;
  const impactoTotalMes = gananciaExtraLecheMes + ahorroRacionMes;

  const filteredAlerts =
    loteFilter === "todos" ? COW_ALERTS : COW_ALERTS.filter((a) => a.lote === loteFilter);

  const whatsappText = encodeURIComponent(
    `Hola Lucas, vi el demo interactivo de Tambo en TensorLabs (${vacas} VO) y me gustaría charlar cómo aplicarlo con nuestras planillas.`
  );
  const whatsappUrl = `https://wa.me/5493584241371?text=${whatsappText}`;

  // SVG curva de lactancia
  const svgW = 520;
  const svgH = 180;
  const xPos = (i: number) => 24 + (i / (DEL_POINTS.length - 1)) * (svgW - 40);
  const yPos = (v: number) => svgH - 22 - ((v - 14) / 26) * (svgH - 36);
  const expectedPath = EXPECTED_CURVE.map((v, i) => `${i === 0 ? "M" : "L"}${xPos(i)},${yPos(v)}`).join(" ");
  const actualPath = ACTUAL_CURVE.map((v, i) => `${i === 0 ? "M" : "L"}${xPos(i)},${yPos(v)}`).join(" ");
  const gapArea =
    EXPECTED_CURVE.map((v, i) => `${i === 0 ? "M" : "L"}${xPos(i)},${yPos(v)}`).join(" ") +
    " " +
    [...ACTUAL_CURVE]
      .reverse()
      .map((v, idx) => `L${xPos(ACTUAL_CURVE.length - 1 - idx)},${yPos(v)}`)
      .join(" ") +
    " Z";

  return (
    <div className="min-h-screen bg-atmosphere">
      <Header />

      {/* Hero compacto orientado a productor / ingeniero agrónomo */}
      <section className="border-b border-border/60 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-strong text-[11px] font-mono-data mb-5">
            <span className="pulse-dot" />
            <span className="text-primary dark:text-glow font-medium">DEMO INTERACTIVO</span>
            <span className="text-muted-foreground">· TAMBOS & ASESORES AGRONÓMICOS</span>
          </div>

          <div className="grid grid-cols-12 gap-8 items-end">
            <div className="col-span-12 lg:col-span-8">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.03] font-medium">
                De planillas de control lechero a{" "}
                <span className="italic font-medium text-glow-green">
                  alertas tempranas y margen por vaca
                </span>
                .
              </h1>
              <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
                Este ejemplo interactivo muestra cómo conectamos tus datos actuales (Excel, control lechero, planilla de ración o software de ordeñe) para monitorear <strong>margen libre de alimentación (IOFC)</strong> y detectar vacas o lotes fuera de curva antes de que impacten en el tanque.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-wrap gap-2.5 lg:justify-end">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-xs sm:text-sm font-medium hover:opacity-90 transition"
              >
                <MessageCircle className="h-4 w-4" />
                Probar con mis planillas
              </a>
              <Link
                to="/laboratorio"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-xs sm:text-sm hover:bg-accent/40 transition"
              >
                <FlaskConical className="h-4 w-4 text-primary dark:text-glow" />
                Ver código Python
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bloque 1: Simulador interactivo IOFC */}
      <section className="py-12 md:py-16 border-b border-border/60">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="label-tag mb-1">— Paso 1 · Simulador económico</div>
              <h2 className="font-display text-2xl md:text-3xl tracking-tight">
                Simulá el impacto en tu tambo (o en los tambos que asesorás)
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md glass text-[11px] font-mono-data text-muted-foreground">
              <SlidersHorizontal className="h-3.5 w-3.5 text-primary dark:text-glow" />
              Mové los controles en tiempo real
            </span>
          </div>

          <div className="grid grid-cols-12 gap-6 items-stretch">
            {/* Controles */}
            <div className="col-span-12 lg:col-span-5 glass-strong rounded-2xl p-6 space-y-5">
              <SliderControl
                label="Vacas en ordeñe (VO)"
                value={vacas}
                min={50}
                max={1200}
                step={10}
                display={`${vacas} VO`}
                onChange={setVacas}
              />
              <SliderControl
                label="Producción promedio diaria"
                value={litrosPorVaca}
                min={14}
                max={42}
                step={0.5}
                display={`${litrosPorVaca.toFixed(1)} L / VO / día`}
                onChange={setLitrosPorVaca}
              />
              <SliderControl
                label="Precio de la leche"
                value={precioLeche}
                min={0.25}
                max={0.55}
                step={0.01}
                display={`USD ${precioLeche.toFixed(2)} / L`}
                onChange={setPrecioLeche}
              />
              <SliderControl
                label="Costo de alimentación por VO"
                value={costoAlim}
                min={2.5}
                max={9.0}
                step={0.1}
                display={`USD ${costoAlim.toFixed(2)} / VO / día`}
                onChange={setCostoAlim}
              />
              <div className="pt-2 border-t border-border/50 text-[11px] text-muted-foreground leading-relaxed">
                Referencia orientativa en USD para comparar rápidamente eficiencia de ración e ingreso libre de alimentación (<strong>IOFC</strong>).
              </div>
            </div>

            {/* Resultados en tiempo real */}
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="glass rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="label-tag">Producción mensual</span>
                    <Droplets className="h-4 w-4 text-primary dark:text-glow" />
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-semibold">
                    {Math.round(litrosMes).toLocaleString("es-AR")} L
                  </div>
                  <div className="font-mono-data text-[11px] text-muted-foreground mt-1">
                    {Math.round(litrosDia).toLocaleString("es-AR")} L / día en tanque
                  </div>
                </div>

                <div className="glass rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="label-tag">IOFC por vaca</span>
                    <DollarSign className="h-4 w-4 text-primary dark:text-glow" />
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-semibold">
                    USD {iofcPorVacaDia.toFixed(2)}
                  </div>
                  <div className="font-mono-data text-[11px] text-muted-foreground mt-1">
                    Alim.: {pctAlimSobreIngreso.toFixed(1)}% del ingreso
                  </div>
                </div>

                <div className="glass rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="label-tag">Margen libre / mes</span>
                    <BarChart3 className="h-4 w-4 text-primary dark:text-glow" />
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-semibold">
                    USD {Math.round(iofcMes).toLocaleString("es-AR")}
                  </div>
                  <div className="font-mono-data text-[11px] text-muted-foreground mt-1">
                    Ingreso leche − alimentación
                  </div>
                </div>
              </div>

              {/* Bloque de oportunidad conservadora */}
              <div className="glass-strong rounded-2xl p-6 border border-glow/30 bg-glow/5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-primary dark:text-glow mb-2">
                    <TrendingUp className="h-4 w-4" />
                    <span className="label-tag text-primary dark:text-glow">
                      Potencial capturable controlando desvíos a tiempo
                    </span>
                  </div>
                  <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
                    + USD {Math.round(impactoTotalMes).toLocaleString("es-AR")}{" "}
                    <span className="text-base font-normal text-muted-foreground">/ mes estimados</span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                    Cálculo conservador bajo dos mejoras típicas al monitorear datos semanalmente:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-lg border border-border/60 bg-background/70 p-3.5">
                    <div className="font-mono-data text-[10px] text-primary dark:text-glow uppercase">
                      +1.2 L / VO / día recuperados
                    </div>
                    <div className="font-display text-lg font-medium mt-0.5">
                      + USD {Math.round(gananciaExtraLecheMes).toLocaleString("es-AR")} / mes
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      Detección temprana de vacas bajo curva y ajustes de loteo.
                    </div>
                  </div>
                  <div className="rounded-lg border border-border/60 bg-background/70 p-3.5">
                    <div className="font-mono-data text-[10px] text-primary dark:text-glow uppercase">
                      -4% en desvíos de ración
                    </div>
                    <div className="font-display text-lg font-medium mt-0.5">
                      + USD {Math.round(ahorroRacionMes).toLocaleString("es-AR")} / mes
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      Control de consumo real vs. formulado y eficiencia de conversión.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloque 2: Curva Wood + Tabla de alertas tempranas */}
      <section className="py-12 md:py-16 border-b border-border/60 bg-card/20">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6 items-start">
          {/* Curva real vs esperada */}
          <div className="col-span-12 lg:col-span-5 glass-strong rounded-2xl p-6 space-y-4">
            <div>
              <div className="label-tag mb-1">— Paso 2 · Modelo de curva de lactancia</div>
              <h2 className="font-display text-2xl tracking-tight">
                Curva esperada (Wood) vs. producción real
              </h2>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Cada semana el modelo compara la curva biológica esperada del lote contra los litros observados y resalta la brecha perdida en litros/vaca.
              </p>
            </div>

            <div className="rounded-xl border border-border/60 bg-background/80 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-data mb-3">
                <span className="text-muted-foreground">LITROS / VACA / DÍA SEGÚN DEL</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-3 bg-primary dark:bg-glow inline-block" /> Esperada
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-3 bg-amber-500 inline-block" /> Real observada
                  </span>
                </div>
              </div>

              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44" preserveAspectRatio="none">
                {[20, 28, 36].map((lvl) => (
                  <g key={lvl}>
                    <line
                      x1={20}
                      x2={svgW - 12}
                      y1={yPos(lvl)}
                      y2={yPos(lvl)}
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={4}
                      y={yPos(lvl) + 3}
                      fill="var(--muted-foreground)"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      {lvl}
                    </text>
                  </g>
                ))}
                <path d={gapArea} fill="#f59e0b" fillOpacity="0.16" />
                <path d={expectedPath} fill="none" stroke="var(--glow)" strokeWidth="2.2" />
                <path d={actualPath} fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="5 3" />
              </svg>

              <div className="flex justify-between text-[10px] font-mono-data text-muted-foreground mt-1 px-4">
                <span>DEL 15</span>
                <span>DEL 60 (Pico)</span>
                <span>DEL 150</span>
                <span>DEL 300</span>
              </div>
            </div>

            <div className="rounded-lg border border-border/60 bg-card/50 p-3.5 text-xs text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Brecha detectada en ejemplo:</strong> -1.8 L/VO/día promedio entre DEL 60 y DEL 120. En un rodeo de {vacas} VO equivale a ~{Math.round(vacas * 0.35 * 1.8 * 30).toLocaleString("es-AR")} litros/mes recuperables.
            </div>
          </div>

          {/* Panel de alertas tempranas */}
          <div className="col-span-12 lg:col-span-7 glass-strong rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="label-tag mb-1">— Paso 3 · Alertas accionables</div>
                <h2 className="font-display text-2xl tracking-tight">
                  Desvíos individuales detectados automáticamente
                </h2>
              </div>
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    ["todos", "Todos"],
                    ["alta", "Alta"],
                    ["media", "Media"],
                    ["vaquillonas", "Vaquillonas"],
                  ] as const
                ).map(([key, lbl]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setLoteFilter(key)}
                    className={[
                      "px-2.5 py-1 rounded text-[11px] font-mono-data border transition",
                      loteFilter === key
                        ? "bg-foreground text-background border-foreground"
                        : "border-border/60 text-muted-foreground hover:text-foreground",
                    ].join(" ")}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              {filteredAlerts.map((cow) => {
                const diffPct = (((cow.real - cow.esperado) / cow.esperado) * 100).toFixed(1);
                return (
                  <div
                    key={cow.id}
                    className="rounded-xl border border-border/60 bg-background/75 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-data text-xs font-semibold text-foreground">
                          Caravana {cow.id}
                        </span>
                        <span className="text-[10px] font-mono-data px-2 py-0.5 rounded bg-muted text-muted-foreground">
                          {cow.loteLabel} · DEL {cow.del}
                        </span>
                        {cow.estado === "critico" && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono-data px-2 py-0.5 rounded bg-red-500/15 text-red-600 dark:text-red-400">
                            <AlertTriangle className="h-3 w-3" /> Alerta
                          </span>
                        )}
                        {cow.estado === "atencion" && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono-data px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">
                            <AlertTriangle className="h-3 w-3" /> Seguimiento
                          </span>
                        )}
                        {cow.estado === "ok" && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono-data px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" /> En curva
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{cow.accion}</p>
                    </div>

                    <div className="sm:text-right shrink-0 font-mono-data">
                      <div className="text-xs text-foreground">
                        {cow.real.toFixed(1)} L{" "}
                        <span className="text-muted-foreground">/ {cow.esperado.toFixed(1)} L esp.</span>
                      </div>
                      <div
                        className={[
                          "text-[11px] font-medium",
                          cow.real < cow.esperado ? "text-amber-600 dark:text-amber-400" : "text-primary dark:text-glow",
                        ].join(" ")}
                      >
                        {Number(diffPct) > 0 ? `+${diffPct}%` : `${diffPct}%`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bloque 3: Cómo funciona con sus planillas + especial para Ingenieros Agrónomos */}
      <section className="py-16">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6 glass rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-glow">
              <FileSpreadsheet className="h-4 w-4" />
              <span className="label-tag text-primary dark:text-glow">Para productores y gerentes de tambo</span>
            </div>
            <h3 className="font-display text-2xl">Sin cambiar tu sistema actual</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              No hace falta instalar sensores caros ni migrar de software. Nos conectamos a lo que ya generás hoy: planillas Excel, reportes de control lechero, Dirsa, Afimilk, DairyComp o planillas de entrega y ración.
            </p>
            <ul className="space-y-2 text-sm text-foreground/90">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>Piloto con tus propios datos en 2 a 3 semanas</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>Tablero accesible desde celular y PC + alertas semanales</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>También aplicable a agricultura (suelos, NDVI, márgenes por lote)</span>
              </li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-6 glass-strong rounded-2xl p-6 md:p-8 space-y-4 border border-glow/25">
            <div className="flex items-center gap-2 text-primary dark:text-glow">
              <FlaskConical className="h-4 w-4" />
              <span className="label-tag text-primary dark:text-glow">
                Para ingenieros agrónomos y asesores
              </span>
            </div>
            <h3 className="font-display text-2xl">Automatizá los informes de tus clientes</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Si asesorás múltiples tambos o campos y perdés horas todos los meses pasando planillas a mano para armar informes de gestión, podemos automatizar tu flujo completo con tu marca y criterio técnico.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                <MessageCircle className="h-4 w-4" />
                Hablar con Lucas por WhatsApp
              </a>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-sm hover:bg-accent/40 transition"
              >
                Enviar consulta <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono-data font-medium text-primary dark:text-glow">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#077a6e] dark:accent-[#00ccba] cursor-pointer"
      />
    </div>
  );
}
