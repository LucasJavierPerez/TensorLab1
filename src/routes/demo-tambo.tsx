import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  DollarSign,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sprout,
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
          "Portal demostrativo de analítica lechera: simulador de margen libre de alimentación (IOFC), curva de lactancia Wood, eficiencia por lote, alertas tempranas y calidad de leche.",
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

type LoteKey = "todos" | "alta" | "media" | "vaquillonas" | "transicion";
type SeverityFilter = "todas" | "critico" | "atencion";
type CurveCategory = "rodeo" | "multiparas" | "vaquillonas";
type ImprovementScenario = "conservador" | "moderado" | "optimo";

const IMPROVEMENT_SCENARIOS: Record<
  ImprovementScenario,
  { label: string; extraL: number; feedSavePct: number; desc: string }
> = {
  conservador: {
    label: "Conservador",
    extraL: 1.0,
    feedSavePct: 0.03,
    desc: "+1.0 L/VO/día y -3% desperdicio de ración",
  },
  moderado: {
    label: "Realista",
    extraL: 1.5,
    feedSavePct: 0.05,
    desc: "+1.5 L/VO/día y -5% desvíos de alimentación",
  },
  optimo: {
    label: "Optimizado",
    extraL: 2.2,
    feedSavePct: 0.07,
    desc: "+2.2 L/VO/día y -7% merma / reformulación",
  },
};

const DEL_POINTS = [15, 30, 45, 60, 90, 120, 150, 180, 210, 240, 270, 300];

const CURVE_DATA: Record<
  CurveCategory,
  {
    label: string;
    expected: number[];
    actual: number[];
    peakDel: number;
    peakExpected: number;
    persistence: string;
    proj305: number;
    gapLiters: number;
    diagnosis: string;
  }
> = {
  rodeo: {
    label: "Rodeo completo",
    expected: [26.5, 33.2, 36.4, 36.8, 34.5, 31.6, 28.9, 26.4, 24.1, 21.9, 19.8, 17.9],
    actual: [26.1, 32.6, 34.9, 34.3, 31.7, 29.3, 27.4, 25.0, 22.8, 20.6, 18.7, 17.0],
    peakDel: 54,
    peakExpected: 36.8,
    persistence: "91.8% / mes",
    proj305: 8420,
    gapLiters: 1.8,
    diagnosis:
      "La mayor caída ocurre entre DEL 60 y DEL 120 (post-pico). Suele indicar desbalance energético o demora en pasar vacas al lote correcto.",
  },
  multiparas: {
    label: "Vacas multíparas",
    expected: [29.4, 36.8, 40.2, 40.6, 37.9, 34.4, 31.2, 28.2, 25.4, 22.8, 20.5, 18.4],
    actual: [28.6, 35.4, 37.9, 37.2, 34.6, 31.8, 29.4, 26.8, 24.2, 21.8, 19.6, 17.5],
    peakDel: 51,
    peakExpected: 40.6,
    persistence: "90.6% / mes",
    proj305: 9280,
    gapLiters: 2.3,
    diagnosis:
      "Pico 2.7 L por debajo del potencial genético. Revisar transición preparto, balance de fibra efectiva (FDN) y estrés calórico en corral.",
  },
  vaquillonas: {
    label: "Vaquillonas 1er parto",
    expected: [21.8, 26.9, 29.1, 29.6, 28.7, 27.4, 26.1, 24.7, 23.3, 21.9, 20.6, 19.3],
    actual: [21.5, 26.4, 28.2, 28.4, 27.1, 26.0, 25.0, 23.8, 22.5, 21.2, 20.0, 18.8],
    peakDel: 63,
    peakExpected: 29.6,
    persistence: "94.3% / mes",
    proj305: 7490,
    gapLiters: 1.1,
    diagnosis:
      "Buena persistencia general, con leve caída entre DEL 45 y 90 atribuible a competencia de comedero si comparten lote con adultas.",
  },
};

const LOT_EFFICIENCY = [
  {
    lote: "Lote Alta Producción",
    vacasPct: 0.34,
    litros: 34.8,
    cms: 23.4,
    costoVo: 5.85,
    estado: "Óptimo" as const,
    nota: "Buena conversión (1.49 L/kg MS)",
  },
  {
    lote: "Lote Media Producción",
    vacasPct: 0.32,
    litros: 25.4,
    cms: 20.8,
    costoVo: 4.95,
    estado: "Revisar" as const,
    nota: "Costo alto para 25.4 L · revisar concentrado",
  },
  {
    lote: "Vaquillonas 1er Parto",
    vacasPct: 0.22,
    litros: 24.6,
    cms: 18.6,
    costoVo: 4.55,
    estado: "Óptimo" as const,
    nota: "Excelente eficiencia (1.32 L/kg MS)",
  },
  {
    lote: "Lote Baja / Cola de Lactancia",
    vacasPct: 0.12,
    litros: 15.2,
    cms: 16.5,
    costoVo: 3.9,
    estado: "Ajustar" as const,
    nota: "Evaluar secado anticipado en <13 L",
  },
];

const DIET_COMPOSITION = [
  { name: "Silaje de maíz", pct: 42, em: "2.45 Mcal/kg", color: "bg-primary dark:bg-glow" },
  { name: "Pastura / Heno alfalfa", pct: 24, em: "2.55 Mcal/kg", color: "bg-emerald-500" },
  { name: "Grano de maíz molido", pct: 18, em: "3.20 Mcal/kg", color: "bg-amber-500" },
  { name: "Expeller de soja / Burlanda", pct: 13, em: "2.85 Mcal/kg", color: "bg-sky-500" },
  { name: "Núcleo mineral + sales", pct: 3, em: "Aditivos", color: "bg-slate-400" },
];

const COW_ALERTS: {
  id: string;
  lote: Exclude<LoteKey, "todos">;
  loteLabel: string;
  del: number;
  esperado: number;
  real: number;
  rcs: number;
  estado: "critico" | "atencion" | "ok";
  causa: string;
  accion: string;
}[] = [
  {
    id: "#418",
    lote: "alta",
    loteLabel: "Lote Alta",
    del: 64,
    esperado: 36.4,
    real: 29.8,
    rcs: 480,
    estado: "critico",
    causa: "Caída -18.1% en 72 h + RCS elevado (480 mil/ml)",
    accion: "Apartar para test CMT / mastitis subclínica y revisar temperatura",
  },
  {
    id: "#109",
    lote: "transicion",
    loteLabel: "Transición (Frescas)",
    del: 19,
    esperado: 31.0,
    real: 24.7,
    rcs: 210,
    estado: "critico",
    causa: "Despegue lento (-20.3%) + caída de rumia",
    accion: "Chequear cetosis subclínica / metritis y consumo de fibra larga",
  },
  {
    id: "#612",
    lote: "vaquillonas",
    loteLabel: "Vaquillonas",
    del: 92,
    esperado: 26.8,
    real: 22.9,
    rcs: 195,
    estado: "critico",
    causa: "Caída brusca -14.6% respecto a su tendencia",
    accion: "Revisar rengueras/pezuñas y acceso real a comedero",
  },
  {
    id: "#205",
    lote: "alta",
    loteLabel: "Lote Alta",
    del: 48,
    esperado: 38.0,
    real: 33.4,
    rcs: 290,
    estado: "atencion",
    causa: "Desvío -12.1% previo al pico de lactancia",
    accion: "Evaluar condición corporal y calidad del silaje del frente",
  },
  {
    id: "#319",
    lote: "media",
    loteLabel: "Lote Media",
    del: 155,
    esperado: 27.2,
    real: 24.5,
    rcs: 240,
    estado: "atencion",
    causa: "Persistencia mensual por debajo de curva Wood (-9.9%)",
    accion: "Revisar balance proteico o reasignación de lote",
  },
  {
    id: "#482",
    lote: "media",
    loteLabel: "Lote Media",
    del: 184,
    esperado: 25.1,
    real: 22.4,
    rcs: 360,
    estado: "atencion",
    causa: "Tendencia descendente 2 controles seguidos + RCS 360k",
    accion: "Control de rutina en ordenadora y estado de pezoneras",
  },
  {
    id: "#104",
    lote: "alta",
    loteLabel: "Lote Alta",
    del: 71,
    esperado: 35.9,
    real: 37.2,
    rcs: 110,
    estado: "ok",
    causa: "Por encima de curva esperada (+3.6%) · RCS bajo",
    accion: "Sin desvíos · referencia de eficiencia del lote",
  },
  {
    id: "#527",
    lote: "vaquillonas",
    loteLabel: "Vaquillonas",
    del: 58,
    esperado: 28.4,
    real: 29.3,
    rcs: 95,
    estado: "ok",
    causa: "Pico estable (+3.2%) · excelente conversión",
    accion: "Mantener protocolo nutricional actual",
  },
];

const QUALITY_METRICS = [
  { label: "Grasa butirosa", value: "3.78%", target: "Obj. ≥ 3.70%", status: "Bonifica +2.4%" },
  { label: "Proteína", value: "3.36%", target: "Obj. ≥ 3.30%", status: "Bonifica +1.8%" },
  { label: "Células somáticas (RCS)", value: "265 mil/ml", target: "Ideal < 200 mil", status: "Oportunidad +USD 0.012/L" },
  { label: "Bacterias (UFC)", value: "32 mil/ml", target: "Obj. < 50 mil", status: "En rango óptimo" },
];

function DemoTambo() {
  // Simulador económico
  const [vacas, setVacas] = useState(250);
  const [litrosPorVaca, setLitrosPorVaca] = useState(26.5);
  const [precioLeche, setPrecioLeche] = useState(0.38);
  const [costoAlim, setCostoAlim] = useState(4.9);
  const [scenario, setScenario] = useState<ImprovementScenario>("moderado");

  // Curva Wood
  const [curveCat, setCurveCat] = useState<CurveCategory>("rodeo");

  // Alertas
  const [loteFilter, setLoteFilter] = useState<LoteKey>("todos");
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("todas");

  const sc = IMPROVEMENT_SCENARIOS[scenario];
  const litrosDia = vacas * litrosPorVaca;
  const litrosMes = litrosDia * 30;
  const ingresoDia = litrosDia * precioLeche;
  const costoAlimDia = vacas * costoAlim;
  const iofcPorVacaDia = litrosPorVaca * precioLeche - costoAlim;
  const iofcMes = iofcPorVacaDia * vacas * 30;
  const pctAlimSobreIngreso = ingresoDia > 0 ? (costoAlimDia / ingresoDia) * 100 : 0;

  const extraLitrosDia = vacas * sc.extraL;
  const gananciaExtraLecheMes = extraLitrosDia * precioLeche * 30;
  const ahorroRacionMes = costoAlimDia * sc.feedSavePct * 30;
  const impactoTotalMes = gananciaExtraLecheMes + ahorroRacionMes;
  const impactoAnual = impactoTotalMes * 12;

  const alimStatus =
    pctAlimSobreIngreso <= 48
      ? { text: "Saludable", cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" }
      : pctAlimSobreIngreso <= 58
        ? { text: "Ajustado", cls: "bg-amber-500/15 text-amber-700 dark:text-amber-400" }
        : { text: "Alerta costo", cls: "bg-red-500/15 text-red-700 dark:text-red-400" };

  const activeCurve = CURVE_DATA[curveCat];

  const filteredAlerts = COW_ALERTS.filter((a) => {
    const matchLote = loteFilter === "todos" || a.lote === loteFilter;
    const matchSev =
      severityFilter === "todas" ||
      (severityFilter === "critico" && a.estado === "critico") ||
      (severityFilter === "atencion" && (a.estado === "critico" || a.estado === "atencion"));
    return matchLote && matchSev;
  });

  const whatsappText = encodeURIComponent(
    `Hola Lucas, probé el Demo de Tambo en TensorLabs (${vacas} VO, ${litrosPorVaca} L/VO) y me gustaría charlar cómo aplicarlo con nuestras planillas.`
  );
  const whatsappUrl = `https://wa.me/5493584241371?text=${whatsappText}`;

  // SVG curva
  const svgW = 540;
  const svgH = 200;
  const maxY = Math.max(...activeCurve.expected) + 3;
  const minY = 14;
  const xPos = (i: number) => 28 + (i / (DEL_POINTS.length - 1)) * (svgW - 44);
  const yPos = (v: number) => svgH - 24 - ((v - minY) / (maxY - minY)) * (svgH - 40);
  const expectedPath = activeCurve.expected.map((v, i) => `${i === 0 ? "M" : "L"}${xPos(i)},${yPos(v)}`).join(" ");
  const actualPath = activeCurve.actual.map((v, i) => `${i === 0 ? "M" : "L"}${xPos(i)},${yPos(v)}`).join(" ");
  const gapArea =
    activeCurve.expected.map((v, i) => `${i === 0 ? "M" : "L"}${xPos(i)},${yPos(v)}`).join(" ") +
    " " +
    [...activeCurve.actual]
      .reverse()
      .map((v, idx) => `L${xPos(activeCurve.actual.length - 1 - idx)},${yPos(v)}`)
      .join(" ") +
    " Z";

  return (
    <div className="min-h-screen bg-atmosphere">
      <Header />

      {/* Hero */}
      <section className="border-b border-border/70 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-strong text-xs font-mono-data">
              <span className="pulse-dot" />
              <span className="text-primary dark:text-glow font-semibold">DEMO INTERACTIVO · LECHERÍA</span>
              <span className="text-muted-foreground">· TAMBOS & ASESORES</span>
            </div>
            <Link
              to="/demo-agro"
              className="inline-flex items-center gap-1.5 text-xs font-mono-data text-primary dark:text-glow hover:underline"
            >
              <Sprout className="h-3.5 w-3.5" />
              ¿Buscás agricultura (Soja, Maíz, Maní)? Ver Demo Agro <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-12 gap-8 items-end">
            <div className="col-span-12 lg:col-span-8">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.06] font-bold">
                Tablero inteligente de tambo:{" "}
                <span className="italic text-glow-green">
                  margen por vaca, curvas y alertas tempranas
                </span>
                .
              </h1>
              <p className="mt-4 text-[15px] md:text-base text-muted-foreground max-w-2xl leading-relaxed">
                Probá este portal interactivo completo para ver cómo transformamos tus planillas actuales (control lechero, Dirsa, Afimilk, DairyComp, Excel de raciones) en control económico <strong>IOFC</strong>, eficiencia por lote y detección temprana de vacas fuera de curva.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-wrap gap-2.5 lg:justify-end">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                <MessageCircle className="h-4 w-4" />
                Probar con mis planillas
              </a>
              <Link
                to="/laboratorio"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-sm font-medium hover:bg-accent/40 transition"
              >
                <FlaskConical className="h-4 w-4 text-primary dark:text-glow" />
                Ver notebooks Python
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Módulo 1: Simulador IOFC */}
      <section className="py-12 md:py-16 border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="label-tag mb-1">— Módulo 1 · Economía del tambo</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                Simulador de Margen Libre de Alimentación (IOFC)
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md glass text-xs font-mono-data text-muted-foreground">
              <SlidersHorizontal className="h-3.5 w-3.5 text-primary dark:text-glow" />
              Ajustá con los números de tu establecimiento
            </span>
          </div>

          <div className="grid grid-cols-12 gap-6 items-stretch">
            {/* Sliders */}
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

              <div className="pt-3 border-t border-border/60 space-y-2">
                <div className="text-xs font-medium text-foreground">Escenario de mejora con monitoreo de datos</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(Object.keys(IMPROVEMENT_SCENARIOS) as ImprovementScenario[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setScenario(k)}
                      className={[
                        "py-1.5 px-2 rounded-md text-xs font-medium border transition",
                        scenario === k
                          ? "bg-foreground text-background border-foreground"
                          : "border-border/70 text-muted-foreground hover:text-foreground",
                      ].join(" ")}
                    >
                      {IMPROVEMENT_SCENARIOS[k].label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">{sc.desc}</p>
              </div>
            </div>

            {/* KPIs + impacto */}
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="glass rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="label-tag">Producción mensual</span>
                    <Droplets className="h-4 w-4 text-primary dark:text-glow" />
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-bold">
                    {Math.round(litrosMes).toLocaleString("es-AR")} L
                  </div>
                  <div className="font-mono-data text-xs text-muted-foreground mt-1">
                    {Math.round(litrosDia).toLocaleString("es-AR")} L / día en tanque
                  </div>
                </div>

                <div className="glass rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="label-tag">IOFC por vaca</span>
                    <DollarSign className="h-4 w-4 text-primary dark:text-glow" />
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-bold">
                    USD {iofcPorVacaDia.toFixed(2)}
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="font-mono-data text-xs text-muted-foreground">
                      Alim.: {pctAlimSobreIngreso.toFixed(1)}%
                    </span>
                    <span className={`text-[10px] font-mono-data px-1.5 py-0.5 rounded font-medium ${alimStatus.cls}`}>
                      {alimStatus.text}
                    </span>
                  </div>
                </div>

                <div className="glass rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="label-tag">Margen libre / mes</span>
                    <BarChart3 className="h-4 w-4 text-primary dark:text-glow" />
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-bold">
                    USD {Math.round(iofcMes).toLocaleString("es-AR")}
                  </div>
                  <div className="font-mono-data text-xs text-muted-foreground mt-1">
                    Ingreso leche − alimentación
                  </div>
                </div>
              </div>

              <div className="glass-strong rounded-2xl p-6 border border-glow/35 bg-glow/5 flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-primary dark:text-glow mb-1.5">
                      <TrendingUp className="h-4 w-4" />
                      <span className="label-tag text-primary dark:text-glow">
                        Impacto estimado · Escenario {sc.label}
                      </span>
                    </div>
                    <div className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                      + USD {Math.round(impactoTotalMes).toLocaleString("es-AR")}{" "}
                      <span className="text-base font-normal text-muted-foreground">/ mes</span>
                    </div>
                  </div>
                  <div className="rounded-lg border border-glow/30 bg-background/80 px-4 py-2 text-left sm:text-right">
                    <div className="text-[11px] font-mono-data text-muted-foreground uppercase">Proyección anual</div>
                    <div className="font-display text-xl font-bold text-primary dark:text-glow">
                      + USD {Math.round(impactoAnual).toLocaleString("es-AR")} / año
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-lg border border-border/70 bg-background/80 p-4">
                    <div className="font-mono-data text-xs text-primary dark:text-glow font-medium">
                      +{sc.extraL.toFixed(1)} L / VO / día recuperados
                    </div>
                    <div className="font-display text-xl font-semibold mt-0.5">
                      + USD {Math.round(gananciaExtraLecheMes).toLocaleString("es-AR")} / mes
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Detección temprana de vacas bajo curva, mastitis subclínica y re-loteo a tiempo.
                    </div>
                  </div>
                  <div className="rounded-lg border border-border/70 bg-background/80 p-4">
                    <div className="font-mono-data text-xs text-primary dark:text-glow font-medium">
                      -{(sc.feedSavePct * 100).toFixed(0)}% en desvíos de ración
                    </div>
                    <div className="font-display text-xl font-semibold mt-0.5">
                      + USD {Math.round(ahorroRacionMes).toLocaleString("es-AR")} / mes
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Control de carga de mixer, lectura de comedero y eficiencia L leche / kg MS.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Módulo 2: Curva de Lactancia Wood por categoría */}
      <section className="py-12 md:py-16 border-b border-border/70 bg-card/25">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 lg:col-span-7 glass-strong rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="label-tag mb-1">— Módulo 2 · Modelado biológico</div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  Curva de lactancia Wood: esperada vs. real
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(CURVE_DATA) as CurveCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCurveCat(cat)}
                    className={[
                      "px-3 py-1 rounded-md text-xs font-medium border transition",
                      curveCat === cat
                        ? "bg-foreground text-background border-foreground"
                        : "border-border/70 text-muted-foreground hover:text-foreground",
                    ].join(" ")}
                  >
                    {CURVE_DATA[cat].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border/70 bg-background/85 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-data mb-3">
                <span className="text-muted-foreground">LITROS / VACA / DÍA SEGÚN DÍAS EN LECHE (DEL)</span>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 bg-primary dark:bg-glow inline-block" /> Curva Wood esperada
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 bg-amber-500 inline-block" /> Real del tambo
                  </span>
                </div>
              </div>

              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-52" preserveAspectRatio="none">
                {[20, 28, 36].map((lvl) => (
                  <g key={lvl}>
                    <line
                      x1={24}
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
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                    >
                      {lvl}
                    </text>
                  </g>
                ))}
                <path d={gapArea} fill="#f59e0b" fillOpacity="0.16" />
                <path d={expectedPath} fill="none" stroke="var(--glow)" strokeWidth="2.4" />
                <path d={actualPath} fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="5 3" />
              </svg>

              <div className="flex justify-between text-xs font-mono-data text-muted-foreground mt-2 px-4">
                <span>DEL 15</span>
                <span>DEL 60 (Pico)</span>
                <span>DEL 150</span>
                <span>DEL 240</span>
                <span>DEL 300</span>
              </div>
            </div>

            <div className="rounded-xl border border-border/70 bg-card/60 p-4 text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Diagnóstico automático ({activeCurve.label}):</strong>{" "}
              {activeCurve.diagnosis}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="glass rounded-xl p-4">
                <div className="label-tag mb-1">Pico esperado</div>
                <div className="font-display text-2xl font-bold">{activeCurve.peakExpected} L/d</div>
                <div className="font-mono-data text-xs text-muted-foreground mt-0.5">
                  en DEL {activeCurve.peakDel}
                </div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="label-tag mb-1">Persistencia</div>
                <div className="font-display text-2xl font-bold">{activeCurve.persistence}</div>
                <div className="font-mono-data text-xs text-muted-foreground mt-0.5">retención post-pico</div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="label-tag mb-1">Proyección 305 días</div>
                <div className="font-display text-2xl font-bold">
                  {activeCurve.proj305.toLocaleString("es-AR")} L
                </div>
                <div className="font-mono-data text-xs text-muted-foreground mt-0.5">por lactancia</div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="label-tag mb-1">Brecha promedio</div>
                <div className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400">
                  -{activeCurve.gapLiters} L/d
                </div>
                <div className="font-mono-data text-xs text-muted-foreground mt-0.5">oportunidad de ajuste</div>
              </div>
            </div>

            {/* Calidad de leche y bonificaciones */}
            <div className="glass-strong rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary dark:text-glow">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="label-tag text-primary dark:text-glow">Calidad de leche & bonificaciones</span>
                </div>
                <span className="text-xs font-mono-data text-muted-foreground">Control tanque</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {QUALITY_METRICS.map((qm) => (
                  <div key={qm.label} className="rounded-lg border border-border/70 bg-background/80 p-3">
                    <div className="text-xs text-muted-foreground">{qm.label}</div>
                    <div className="font-display text-lg font-bold mt-0.5">{qm.value}</div>
                    <div className="flex items-center justify-between gap-2 mt-1 text-[11px] font-mono-data">
                      <span className="text-muted-foreground">{qm.target}</span>
                      <span className="text-primary dark:text-glow">{qm.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Módulo 3: Eficiencia alimenticia por lote + composición de dieta */}
      <section className="py-12 md:py-16 border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 lg:col-span-8 glass-strong rounded-2xl p-6 space-y-4">
            <div>
              <div className="label-tag mb-1">— Módulo 3 · Nutrición y eficiencia</div>
              <h2 className="font-display text-2xl font-bold tracking-tight">
                Eficiencia de conversión e IOFC por lote
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Escalado automáticamente a tus <strong>{vacas} VO</strong> y precio de <strong>USD {precioLeche.toFixed(2)}/L</strong>.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border/70 text-xs font-mono-data text-muted-foreground">
                    <th className="py-2.5 pr-4">Lote</th>
                    <th className="py-2.5 px-3">VO</th>
                    <th className="py-2.5 px-3">L/VO</th>
                    <th className="py-2.5 px-3">CMS (kg)</th>
                    <th className="py-2.5 px-3">Eficiencia</th>
                    <th className="py-2.5 px-3">IOFC/VO</th>
                    <th className="py-2.5 pl-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {LOT_EFFICIENCY.map((row) => {
                    const nVacas = Math.round(vacas * row.vacasPct);
                    const eff = row.litros / row.cms;
                    const lotIofc = row.litros * precioLeche - row.costoVo;
                    return (
                      <tr key={row.lote} className="hover:bg-muted/30 transition">
                        <td className="py-3 pr-4">
                          <div className="font-medium text-foreground">{row.lote}</div>
                          <div className="text-xs text-muted-foreground">{row.nota}</div>
                        </td>
                        <td className="py-3 px-3 font-mono-data">{nVacas}</td>
                        <td className="py-3 px-3 font-mono-data font-medium">{row.litros.toFixed(1)}</td>
                        <td className="py-3 px-3 font-mono-data">{row.cms.toFixed(1)}</td>
                        <td className="py-3 px-3 font-mono-data text-primary dark:text-glow font-medium">
                          {eff.toFixed(2)} L/kg
                        </td>
                        <td className="py-3 px-3 font-mono-data font-medium">USD {lotIofc.toFixed(2)}</td>
                        <td className="py-3 pl-3">
                          <span
                            className={[
                              "text-xs font-mono-data px-2 py-0.5 rounded font-medium",
                              row.estado === "Óptimo"
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                                : row.estado === "Revisar"
                                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                                  : "bg-red-500/15 text-red-700 dark:text-red-400",
                            ].join(" ")}
                          >
                            {row.estado}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 glass-strong rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-glow">
              <Activity className="h-4 w-4" />
              <span className="label-tag text-primary dark:text-glow">Estructura de ración (% MS)</span>
            </div>
            <h3 className="font-display text-xl font-bold">Balance TMR Lote Alta</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Permite cruzar precios de insumos en tiempo real para reformular dietas de mínimo costo sin resignar energía metabolizable ni fibra (FDN).
            </p>

            {/* Barra apilada */}
            <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-muted">
              {DIET_COMPOSITION.map((d) => (
                <div key={d.name} className={d.color} style={{ width: `${d.pct}%` }} title={d.name} />
              ))}
            </div>

            <div className="space-y-2.5 pt-1">
              {DIET_COMPOSITION.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`h-2.5 w-2.5 rounded-sm shrink-0 ${d.color}`} />
                    <span className="text-foreground truncate">{d.name}</span>
                  </div>
                  <div className="font-mono-data text-muted-foreground shrink-0">
                    <strong className="text-foreground">{d.pct}%</strong> · {d.em}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Módulo 4: Alertas tempranas individuales */}
      <section className="py-12 md:py-16 border-b border-border/70 bg-card/25">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="glass-strong rounded-2xl p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="label-tag mb-1">— Módulo 4 · Monitoreo individual</div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  Alertas tempranas por caravana (antes de perder litros en el tanque)
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      ["todos", "Todos"],
                      ["alta", "Alta"],
                      ["transicion", "Transición"],
                      ["media", "Media"],
                      ["vaquillonas", "Vaquillonas"],
                    ] as const
                  ).map(([key, lbl]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setLoteFilter(key)}
                      className={[
                        "px-2.5 py-1 rounded-md text-xs font-medium border transition",
                        loteFilter === key
                          ? "bg-foreground text-background border-foreground"
                          : "border-border/70 text-muted-foreground hover:text-foreground",
                      ].join(" ")}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div className="flex gap-1 pl-2 border-l border-border/70">
                  {(
                    [
                      ["todas", "Todas"],
                      ["atencion", "Solo desvíos"],
                      ["critico", "Críticas"],
                    ] as const
                  ).map(([key, lbl]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSeverityFilter(key)}
                      className={[
                        "px-2.5 py-1 rounded-md text-xs font-mono-data border transition",
                        severityFilter === key
                          ? "border-glow/60 bg-glow/15 text-primary dark:text-glow font-medium"
                          : "border-border/70 text-muted-foreground hover:text-foreground",
                      ].join(" ")}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredAlerts.map((cow) => {
                const diffL = cow.real - cow.esperado;
                const diffPct = ((diffL / cow.esperado) * 100).toFixed(1);
                const lossDayUsd = diffL < 0 ? Math.abs(diffL) * precioLeche : 0;
                return (
                  <div
                    key={cow.id}
                    className="rounded-xl border border-border/70 bg-background/85 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-data text-sm font-semibold text-foreground">
                            Caravana {cow.id}
                          </span>
                          <span className="text-xs font-mono-data px-2 py-0.5 rounded bg-muted text-muted-foreground">
                            {cow.loteLabel} · DEL {cow.del}
                          </span>
                        </div>
                        {cow.estado === "critico" && (
                          <span className="inline-flex items-center gap-1 text-xs font-mono-data px-2 py-0.5 rounded bg-red-500/15 text-red-700 dark:text-red-400 font-medium">
                            <AlertTriangle className="h-3 w-3" /> Crítica
                          </span>
                        )}
                        {cow.estado === "atencion" && (
                          <span className="inline-flex items-center gap-1 text-xs font-mono-data px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-400 font-medium">
                            <AlertTriangle className="h-3 w-3" /> Seguimiento
                          </span>
                        )}
                        {cow.estado === "ok" && (
                          <span className="inline-flex items-center gap-1 text-xs font-mono-data px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-medium">
                            <CheckCircle2 className="h-3 w-3" /> En curva
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-foreground/90 font-medium">{cow.causa}</p>
                      <p className="text-xs text-muted-foreground">Acción sugerida: {cow.accion}</p>
                    </div>

                    <div className="pt-2.5 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 font-mono-data text-xs">
                      <span>
                        Real: <strong className="text-foreground">{cow.real.toFixed(1)} L</strong>{" "}
                        <span className="text-muted-foreground">/ {cow.esperado.toFixed(1)} L esp.</span>
                      </span>
                      <div className="flex items-center gap-3">
                        <span
                          className={
                            diffL < 0
                              ? "text-amber-600 dark:text-amber-400 font-semibold"
                              : "text-primary dark:text-glow font-semibold"
                          }
                        >
                          {diffL > 0 ? `+${diffPct}%` : `${diffPct}%`}
                        </span>
                        {lossDayUsd > 0 && (
                          <span className="text-red-600 dark:text-red-400">
                            -USD {lossDayUsd.toFixed(2)}/día
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bloque cierre: productores y asesores */}
      <section className="py-16">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6 glass rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-glow">
              <FileSpreadsheet className="h-4 w-4" />
              <span className="label-tag text-primary dark:text-glow">Para productores y gerentes de tambo</span>
            </div>
            <h3 className="font-display text-2xl font-bold">Sin cambiar tu software ni instalar hardware</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Nos conectamos directamente a las planillas y exportaciones que ya tenés hoy: control lechero mensual, Dirsa, Afimilk, DairyComp, planillas de mixer/ración y liquidaciones lácteas.
            </p>
            <ul className="space-y-2 text-sm text-foreground/90">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>Piloto con tus propios datos en 2 a 3 semanas</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>Resumen automático semanal por WhatsApp o mail para dirección</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>Asistente AI privado para preguntarle sobre tu rodeo en lenguaje natural</span>
              </li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-6 glass-strong rounded-2xl p-6 md:p-8 space-y-4 border border-glow/30">
            <div className="flex items-center gap-2 text-primary dark:text-glow">
              <FlaskConical className="h-4 w-4" />
              <span className="label-tag text-primary dark:text-glow">Para ingenieros agrónomos, veterinarios y asesores</span>
            </div>
            <h3 className="font-display text-2xl font-bold">Automatizá los informes de todos tus clientes</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Si asesorás múltiples establecimientos y perdés días consolidando Excel para presentar informes mensuales, construimos tu plataforma multi-tambo con tu marca y tus indicadores técnicos.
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
                to="/demo-agro"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-sm font-medium hover:bg-accent/40 transition"
              >
                Ver Demo Agro <ArrowUpRight className="h-4 w-4" />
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
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono-data font-semibold text-primary dark:text-glow">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#066e63] dark:accent-[#00d4c0] cursor-pointer"
      />
    </div>
  );
}
