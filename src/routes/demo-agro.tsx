import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Bug,
  CheckCircle2,
  DollarSign,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  Layers,
  MapPin,
  MessageCircle,
  SlidersHorizontal,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { Header } from "@/components/tl/Header";
import { Footer } from "@/components/tl/Footer";

export const Route = createFileRoute("/demo-agro")({
  head: () => ({
    meta: [
      { title: "Demo Interactivo de Agricultura de Precisión · TensorLabs" },
      {
        name: "description",
        content:
          "Portal demostrativo para productores agrícolas e ingenieros agrónomos: márgenes brutos y matriz de sensibilidad, fertilización variable por ambiente (Mitscherlich), NDVI y alertas MIP.",
      },
      { property: "og:title", content: "Demo Agricultura de Precisión · TensorLabs" },
      {
        property: "og:description",
        content:
          "Simulador de campaña (Soja, Maíz, Trigo/Soja 2ª, Maní), dosis óptima de nitrógeno por zona y monitoreo de lotes.",
      },
    ],
  }),
  component: DemoAgro,
});

type CropKey = "soja1" | "maiz" | "trigo_soja2" | "mani";
type ZoneKey = "loma" | "media" | "bajo";

const CROPS: Record<
  CropKey,
  {
    name: string;
    defaultRinde: number; // qq/ha
    minRinde: number;
    maxRinde: number;
    defaultPrecio: number; // USD/tn
    minPrecio: number;
    maxPrecio: number;
    defaultCostoDir: number; // USD/ha
    minCosto: number;
    maxCosto: number;
    defaultArrendQq: number;
    gastoComPct: number;
    costsBreakdown: { rubro: string; plan: number; real: number }[];
  }
> = {
  soja1: {
    name: "Soja 1ª",
    defaultRinde: 36,
    minRinde: 18,
    maxRinde: 55,
    defaultPrecio: 305,
    minPrecio: 220,
    maxPrecio: 420,
    defaultCostoDir: 410,
    minCosto: 250,
    maxCosto: 650,
    defaultArrendQq: 11,
    gastoComPct: 0.14,
    costsBreakdown: [
      { rubro: "Semilla + Curasemilla", plan: 78, real: 82 },
      { rubro: "Fitosanitarios (Herb/Ins/Fung)", plan: 135, real: 158 },
      { rubro: "Fertilizantes (P / S)", plan: 62, real: 60 },
      { rubro: "Labores (Siembra + Pulveriz.)", plan: 75, real: 79 },
      { rubro: "Cosecha + Seguro", plan: 60, real: 63 },
    ],
  },
  maiz: {
    name: "Maíz",
    defaultRinde: 88,
    minRinde: 45,
    maxRinde: 135,
    defaultPrecio: 185,
    minPrecio: 130,
    maxPrecio: 260,
    defaultCostoDir: 690,
    minCosto: 450,
    maxCosto: 980,
    defaultArrendQq: 12,
    gastoComPct: 0.17,
    costsBreakdown: [
      { rubro: "Semilla híbrida", plan: 195, real: 198 },
      { rubro: "Fertilizantes (Urea + PDA)", plan: 225, real: 248 },
      { rubro: "Fitosanitarios", plan: 110, real: 118 },
      { rubro: "Labores + Siembra", plan: 85, real: 88 },
      { rubro: "Cosecha + Secada", plan: 75, real: 84 },
    ],
  },
  trigo_soja2: {
    name: "Trigo / Soja 2ª",
    defaultRinde: 58,
    minRinde: 30,
    maxRinde: 88,
    defaultPrecio: 255,
    minPrecio: 180,
    maxPrecio: 350,
    defaultCostoDir: 640,
    minCosto: 420,
    maxCosto: 920,
    defaultArrendQq: 12,
    gastoComPct: 0.15,
    costsBreakdown: [
      { rubro: "Semillas (Trigo + Soja 2ª)", plan: 130, real: 134 },
      { rubro: "Fertilizantes (N + P)", plan: 175, real: 192 },
      { rubro: "Fitosanitarios doble cultivo", plan: 155, real: 171 },
      { rubro: "Labores + Pulverizaciones", plan: 100, real: 105 },
      { rubro: "Cosechas + Seguros", plan: 80, real: 85 },
    ],
  },
  mani: {
    name: "Maní (Sur Cba)",
    defaultRinde: 38,
    minRinde: 20,
    maxRinde: 58,
    defaultPrecio: 620,
    minPrecio: 450,
    maxPrecio: 820,
    defaultCostoDir: 1180,
    minCosto: 800,
    maxCosto: 1650,
    defaultArrendQq: 14,
    gastoComPct: 0.12,
    costsBreakdown: [
      { rubro: "Semilla + Inoculación", plan: 245, real: 252 },
      { rubro: "Fungicidas (Viruela / Carbón)", plan: 340, real: 385 },
      { rubro: "Herbicidas + Insecticidas", plan: 185, real: 194 },
      { rubro: "Labores + Arrancado", plan: 210, real: 224 },
      { rubro: "Cosecha + Acarreo", plan: 200, real: 212 },
    ],
  },
};

const SOIL_ZONES: Record<
  ZoneKey,
  {
    name: string;
    areaShare: number;
    mo: number;
    pBray: number;
    ph: number;
    nNativo: number;
    ymax: number; // kg/ha
    cCoef: number;
    optDoseN: number;
    uniformDoseN: number;
    extraMarginUsdHa: number;
    recommendation: string;
  }
> = {
  loma: {
    name: "Zona A · Loma (Potencial bajo)",
    areaShare: 0.25,
    mo: 2.1,
    pBray: 11.4,
    ph: 6.8,
    nNativo: 28,
    ymax: 7400,
    cCoef: 0.014,
    optDoseN: 72,
    uniformDoseN: 120,
    extraMarginUsdHa: 41,
    recommendation:
      "Evitar sobre-fertilización: reducir N de 120 a 72 kg/ha y bajar densidad de siembra ahorra insumos sin perder rinde.",
  },
  media: {
    name: "Zona B · Media Loma (Estable)",
    areaShare: 0.45,
    mo: 3.2,
    pBray: 16.8,
    ph: 6.3,
    nNativo: 44,
    ymax: 10200,
    cCoef: 0.015,
    optDoseN: 118,
    uniformDoseN: 120,
    extraMarginUsdHa: 18,
    recommendation:
      "Ambiente equilibrado: ajustar dosis de N cerca del óptimo económico (118 kg/ha) y sostener reposición de fósforo.",
  },
  bajo: {
    name: "Zona C · Bajo Dulce (Alto potencial)",
    areaShare: 0.3,
    mo: 4.1,
    pBray: 22.5,
    ph: 6.1,
    nNativo: 52,
    ymax: 12400,
    cCoef: 0.016,
    optDoseN: 158,
    uniformDoseN: 120,
    extraMarginUsdHa: 64,
    recommendation:
      "Capturar techo de rinde: subir N a 158 kg/ha y aumentar densidad de plantas genera el mayor retorno marginal por dólar invertido.",
  },
};

const FIELD_LOTS = [
  {
    id: "Lote 01 · El Molino",
    has: 185,
    cultivo: "Maíz Tardío",
    ndvi: 0.81,
    ndviHist: 0.78,
    gda: 642,
    plaga: "Gusano cogollero",
    infestacion: 14,
    ua: 20,
    nde: 28,
    estado: "ok" as const,
    accion: "Vigor superior al promedio histórico (+3.8%). Mantener monitoreo semanal.",
  },
  {
    id: "Lote 02 · La Esquina",
    has: 140,
    cultivo: "Soja 1ª",
    ndvi: 0.68,
    ndviHist: 0.76,
    gda: 590,
    plaga: "Oruga medidora + Chinche",
    infestacion: 23,
    ua: 20,
    nde: 28,
    estado: "critico" as const,
    accion: "Superó Umbral de Acción (23% > 20%) + caída de NDVI en sector norte. Aplicar selectivo en 52 ha.",
  },
  {
    id: "Lote 03 · Bajo Sur",
    has: 210,
    cultivo: "Maní",
    ndvi: 0.73,
    ndviHist: 0.75,
    gda: 715,
    plaga: "Riesgo Viruela (humedad foliar)",
    infestacion: 17,
    ua: 18,
    nde: 25,
    estado: "atencion" as const,
    accion: "Próximo a umbral sanitario por ventana húmeda. Programar fungicida preventivo en 48–72 h.",
  },
  {
    id: "Lote 04 · Ruta 35",
    has: 165,
    cultivo: "Maíz",
    ndvi: 0.61,
    ndviHist: 0.71,
    gda: 628,
    plaga: "Estrés hídrico localizado",
    infestacion: 8,
    ua: 20,
    nde: 28,
    estado: "atencion" as const,
    accion: "Anomalía NDVI -14% en loma arenosa. Descartar plaga; ajustar proyección de rinde del lote.",
  },
  {
    id: "Lote 05 · Monte Viejo",
    has: 120,
    cultivo: "Soja 1ª",
    ndvi: 0.84,
    ndviHist: 0.8,
    gda: 605,
    plaga: "Trips / Chinche",
    infestacion: 6,
    ua: 20,
    nde: 28,
    estado: "ok" as const,
    accion: "Excelente cobertura y sanidad. Sin intervención requerida.",
  },
];

function DemoAgro() {
  const [cropKey, setCropKey] = useState<CropKey>("soja1");
  const crop = CROPS[cropKey];

  const [hectareas, setHectareas] = useState(600);
  const [rinde, setRinde] = useState(crop.defaultRinde);
  const [precio, setPrecio] = useState(crop.defaultPrecio);
  const [costoDir, setCostoDir] = useState(crop.defaultCostoDir);
  const [esAlquilado, setEsAlquilado] = useState(true);
  const [arrendQq, setArrendQq] = useState(crop.defaultArrendQq);

  // Zona de suelo activa
  const [activeZone, setActiveZone] = useState<ZoneKey>("bajo");
  // Lote NDVI/MIP activo
  const [activeLotIdx, setActiveLotIdx] = useState(1);

  const handleCropChange = (next: CropKey) => {
    const c = CROPS[next];
    setCropKey(next);
    setRinde(c.defaultRinde);
    setPrecio(c.defaultPrecio);
    setCostoDir(c.defaultCostoDir);
    setArrendQq(c.defaultArrendQq);
  };

  // Cálculos económicos (1 tn = 10 qq)
  const ingresoBrutoHa = (rinde / 10) * precio;
  const gastoComHa = ingresoBrutoHa * crop.gastoComPct;
  const ingresoNetoHa = ingresoBrutoHa - gastoComHa;
  const costoArrendHa = esAlquilado ? (arrendQq / 10) * CROPS.soja1.defaultPrecio : 0;
  const costoTotalHa = costoDir + costoArrendHa;
  const margenBrutoHa = ingresoNetoHa - costoTotalHa;
  const margenTotalUsd = margenBrutoHa * hectareas;
  const precioNetoQq = (precio * (1 - crop.gastoComPct)) / 10;
  const rindeIndiferencia = precioNetoQq > 0 ? costoTotalHa / precioNetoQq : 0;
  const retornoSobreCosto = costoTotalHa > 0 ? (margenBrutoHa / costoTotalHa) * 100 : 0;

  // Matriz sensibilidad
  const yieldShocks = [-0.15, -0.08, 0, 0.08, 0.15];
  const priceShocks = [-0.15, -0.08, 0, 0.08, 0.15];

  // Mitscherlich curve for active zone
  const zone = SOIL_ZONES[activeZone];
  const doses = Array.from({ length: 21 }, (_, i) => i * 10); // 0 to 200 kg N/ha
  const yieldAt = (d: number) => zone.ymax * (1 - Math.exp(-zone.cCoef * (d + zone.nNativo)));
  const svgW = 500;
  const svgH = 190;
  const xM = (d: number) => 30 + (d / 200) * (svgW - 46);
  const yM = (y: number) => svgH - 24 - ((y - 2500) / 10500) * (svgH - 40);
  const curvePath = doses.map((d, i) => `${i === 0 ? "M" : "L"}${xM(d)},${yM(yieldAt(d))}`).join(" ");

  const weightedGainPerHa =
    SOIL_ZONES.loma.areaShare * SOIL_ZONES.loma.extraMarginUsdHa +
    SOIL_ZONES.media.areaShare * SOIL_ZONES.media.extraMarginUsdHa +
    SOIL_ZONES.bajo.areaShare * SOIL_ZONES.bajo.extraMarginUsdHa;
  const variableRateTotalGain = weightedGainPerHa * hectareas;

  const activeLot = FIELD_LOTS[activeLotIdx];
  const totalPlanCost = crop.costsBreakdown.reduce((acc, r) => acc + r.plan, 0);
  const totalRealCost = crop.costsBreakdown.reduce((acc, r) => acc + r.real, 0);
  const driftCostHa = totalRealCost - totalPlanCost;

  const whatsappText = encodeURIComponent(
    `Hola Lucas, probé el Demo de Agro en TensorLabs (${crop.name}, ${hectareas} ha) y quiero charlar sobre analítica para nuestra campaña / clientes.`
  );
  const whatsappUrl = `https://wa.me/5493584241371?text=${whatsappText}`;

  return (
    <div className="min-h-screen bg-atmosphere">
      <Header />

      {/* Hero */}
      <section className="border-b border-border/70 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-strong text-xs font-mono-data">
              <span className="pulse-dot" />
              <span className="text-primary dark:text-glow font-semibold">DEMO INTERACTIVO · AGRICULTURA</span>
              <span className="text-muted-foreground">· PRODUCTORES & AGRÓNOMOS</span>
            </div>
            <Link
              to="/demo-tambo"
              className="inline-flex items-center gap-1.5 text-xs font-mono-data text-primary dark:text-glow hover:underline"
            >
              <Droplets className="h-3.5 w-3.5" />
              ¿Trabajás con tambos / lechería? Ver Demo Tambo <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-12 gap-8 items-end">
            <div className="col-span-12 lg:col-span-8">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.06] font-bold">
                Inteligencia agrícola por lote:{" "}
                <span className="italic text-glow-green">
                  márgenes, dosis variable y alertas sanitarias
                </span>
                .
              </h1>
              <p className="mt-4 text-[15px] md:text-base text-muted-foreground max-w-2xl leading-relaxed">
                Ejemplo interactivo completo de cómo integramos planillas de campaña, análisis de suelo, mapas de rinde e imágenes satelitales para tomar decisiones rentables en <strong>Soja, Maíz, Trigo/Soja 2ª y Maní</strong>.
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
                Probar con mis lotes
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

      {/* Módulo 1: Margen Bruto y Matriz de Sensibilidad */}
      <section className="py-12 md:py-16 border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="label-tag mb-1">— Módulo 1 · Economía de campaña</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                Simulador de Margen Bruto y Sensibilidad (Precio × Rinde)
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(CROPS) as CropKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleCropChange(k)}
                  className={[
                    "px-3.5 py-1.5 rounded-md text-xs font-semibold border transition",
                    cropKey === k
                      ? "bg-foreground text-background border-foreground"
                      : "glass border-border/70 text-muted-foreground hover:text-foreground",
                  ].join(" ")}
                >
                  {CROPS[k].name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 items-stretch">
            {/* Controles */}
            <div className="col-span-12 lg:col-span-5 glass-strong rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between text-xs font-mono-data text-muted-foreground pb-2 border-b border-border/60">
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-primary dark:text-glow" />
                  PARÁMETROS DE {crop.name.toUpperCase()}
                </span>
                <span>Gastos com.: {(crop.gastoComPct * 100).toFixed(0)}%</span>
              </div>

              <SliderControl
                label="Superficie sembrada"
                value={hectareas}
                min={100}
                max={4000}
                step={50}
                display={`${hectareas.toLocaleString("es-AR")} ha`}
                onChange={setHectareas}
              />
              <SliderControl
                label="Rinde esperado"
                value={rinde}
                min={crop.minRinde}
                max={crop.maxRinde}
                step={1}
                display={`${rinde} qq/ha`}
                onChange={setRinde}
              />
              <SliderControl
                label="Precio pizarra / referencia"
                value={precio}
                min={crop.minPrecio}
                max={crop.maxPrecio}
                step={5}
                display={`USD ${precio} / tn`}
                onChange={setPrecio}
              />
              <SliderControl
                label="Costos directos totales"
                value={costoDir}
                min={crop.minCosto}
                max={crop.maxCosto}
                step={10}
                display={`USD ${costoDir} / ha`}
                onChange={setCostoDir}
              />

              <div className="pt-2 border-t border-border/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground font-medium">Tenencia de tierra</span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setEsAlquilado(false)}
                      className={[
                        "px-2.5 py-1 rounded text-xs font-medium border transition",
                        !esAlquilado
                          ? "bg-foreground text-background border-foreground"
                          : "border-border/70 text-muted-foreground",
                      ].join(" ")}
                    >
                      Campo propio
                    </button>
                    <button
                      type="button"
                      onClick={() => setEsAlquilado(true)}
                      className={[
                        "px-2.5 py-1 rounded text-xs font-medium border transition",
                        esAlquilado
                          ? "bg-foreground text-background border-foreground"
                          : "border-border/70 text-muted-foreground",
                      ].join(" ")}
                    >
                      Alquilado
                    </button>
                  </div>
                </div>
                {esAlquilado && (
                  <SliderControl
                    label="Arrendamiento (equiv. soja)"
                    value={arrendQq}
                    min={6}
                    max={20}
                    step={0.5}
                    display={`${arrendQq} qq/ha (USD ${Math.round(costoArrendHa)}/ha)`}
                    onChange={setArrendQq}
                  />
                )}
              </div>
            </div>

            {/* KPIs + Matriz de sensibilidad */}
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="glass rounded-xl p-4">
                  <div className="label-tag mb-1">Margen bruto / ha</div>
                  <div
                    className={[
                      "font-display text-2xl font-bold",
                      margenBrutoHa >= 0 ? "text-primary dark:text-glow" : "text-red-600 dark:text-red-400",
                    ].join(" ")}
                  >
                    USD {Math.round(margenBrutoHa)}
                  </div>
                  <div className="font-mono-data text-xs text-muted-foreground mt-0.5">
                    Ing. neto USD {Math.round(ingresoNetoHa)}
                  </div>
                </div>

                <div className="glass rounded-xl p-4">
                  <div className="label-tag mb-1">Resultado campaña</div>
                  <div
                    className={[
                      "font-display text-2xl font-bold",
                      margenTotalUsd >= 0 ? "text-foreground" : "text-red-600 dark:text-red-400",
                    ].join(" ")}
                  >
                    USD {Math.round(margenTotalUsd / 1000).toLocaleString("es-AR")}K
                  </div>
                  <div className="font-mono-data text-xs text-muted-foreground mt-0.5">
                    en {hectareas.toLocaleString("es-AR")} ha
                  </div>
                </div>

                <div className="glass rounded-xl p-4">
                  <div className="label-tag mb-1">Rinde indiferencia</div>
                  <div className="font-display text-2xl font-bold">{rindeIndiferencia.toFixed(1)} qq</div>
                  <div className="font-mono-data text-xs text-muted-foreground mt-0.5">
                    para cubrir costos
                  </div>
                </div>

                <div className="glass rounded-xl p-4">
                  <div className="label-tag mb-1">Retorno / costo</div>
                  <div className="font-display text-2xl font-bold">{retornoSobreCosto.toFixed(1)}%</div>
                  <div className="font-mono-data text-xs text-muted-foreground mt-0.5">
                    Costo: USD {Math.round(costoTotalHa)}/ha
                  </div>
                </div>
              </div>

              {/* Matriz de sensibilidad */}
              <div className="glass-strong rounded-2xl p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="label-tag">Matriz de riesgo · Margen Bruto (USD/ha)</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      Filas: variación de rinde · Columnas: variación de precio
                    </div>
                  </div>
                  <span className="text-xs font-mono-data text-muted-foreground">
                    Centro = escenario actual
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-center border-collapse font-mono-data text-xs">
                    <thead>
                      <tr className="text-muted-foreground">
                        <th className="py-2 px-2 text-left">Rinde \ Precio</th>
                        {priceShocks.map((ps) => (
                          <th key={ps} className="py-2 px-2">
                            USD {Math.round(precio * (1 + ps))}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {yieldShocks.map((ys) => {
                        const rVal = rinde * (1 + ys);
                        return (
                          <tr key={ys}>
                            <td className="py-2 px-2 text-left font-medium text-muted-foreground">
                              {rVal.toFixed(1)} qq
                            </td>
                            {priceShocks.map((ps) => {
                              const pVal = precio * (1 + ps);
                              const mb = (rVal / 10) * pVal * (1 - crop.gastoComPct) - costoTotalHa;
                              const isBase = ys === 0 && ps === 0;
                              const cellTone =
                                mb < 0
                                  ? "bg-red-500/15 text-red-700 dark:text-red-400"
                                  : mb < 120
                                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                                    : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400";
                              return (
                                <td key={ps} className="p-1">
                                  <div
                                    className={[
                                      "rounded py-1.5 px-2 font-semibold",
                                      cellTone,
                                      isBase ? "ring-2 ring-foreground" : "",
                                    ].join(" ")}
                                  >
                                    {Math.round(mb)}
                                  </div>
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Módulo 2: Zonificación de ambientes & Mitscherlich */}
      <section className="py-12 md:py-16 border-b border-border/70 bg-card/25">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 lg:col-span-7 glass-strong rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="label-tag mb-1">— Módulo 2 · Prescripción por ambiente</div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  Curva de Mitscherlich & Dosis Óptima de Nitrógeno
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(SOIL_ZONES) as ZoneKey[]).map((zk) => (
                  <button
                    key={zk}
                    type="button"
                    onClick={() => setActiveZone(zk)}
                    className={[
                      "px-3 py-1 rounded-md text-xs font-medium border transition",
                      activeZone === zk
                        ? "bg-foreground text-background border-foreground"
                        : "border-border/70 text-muted-foreground hover:text-foreground",
                    ].join(" ")}
                  >
                    {zk === "loma" ? "Zona A (Loma)" : zk === "media" ? "Zona B (Media)" : "Zona C (Bajo)"}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border/70 bg-background/85 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-data mb-3">
                <span className="text-muted-foreground">{zone.name.toUpperCase()}</span>
                <div className="flex items-center gap-4">
                  <span className="text-primary dark:text-glow font-semibold">
                    Óptimo económico: {zone.optDoseN} kg N/ha
                  </span>
                  <span className="text-muted-foreground">Uniforme fija: {zone.uniformDoseN} kg</span>
                </div>
              </div>

              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-48" preserveAspectRatio="none">
                {[5000, 8000, 11000].map((yVal) => (
                  <g key={yVal}>
                    <line
                      x1={28}
                      x2={svgW - 14}
                      y1={yM(yVal)}
                      y2={yM(yVal)}
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={2}
                      y={yM(yVal) + 3}
                      fill="var(--muted-foreground)"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      {yVal / 1000}t
                    </text>
                  </g>
                ))}
                {/* Línea dosis uniforme */}
                <line
                  x1={xM(zone.uniformDoseN)}
                  x2={xM(zone.uniformDoseN)}
                  y1={14}
                  y2={svgH - 24}
                  stroke="var(--muted-foreground)"
                  strokeDasharray="4 4"
                  strokeOpacity="0.6"
                />
                {/* Línea dosis óptima */}
                <line
                  x1={xM(zone.optDoseN)}
                  x2={xM(zone.optDoseN)}
                  y1={14}
                  y2={svgH - 24}
                  stroke="var(--glow)"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
                <path d={curvePath} fill="none" stroke="var(--glow)" strokeWidth="2.6" />
                <circle
                  cx={xM(zone.optDoseN)}
                  cy={yM(yieldAt(zone.optDoseN))}
                  r="4.5"
                  fill="var(--glow)"
                />
              </svg>

              <div className="flex justify-between text-xs font-mono-data text-muted-foreground mt-2 px-5">
                <span>0 kg N/ha</span>
                <span>50 kg</span>
                <span>100 kg</span>
                <span>150 kg</span>
                <span>200 kg N/ha</span>
              </div>
            </div>

            <div className="rounded-xl border border-border/70 bg-card/60 p-4 text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Recomendación agronómica:</strong> {zone.recommendation}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
            <div className="glass rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-glow">
                <Layers className="h-4 w-4" />
                <span className="label-tag text-primary dark:text-glow">Perfil edáfico del ambiente (K-Means)</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border/70 bg-background/80 p-3">
                  <div className="text-xs text-muted-foreground">Materia Orgánica</div>
                  <div className="font-display text-xl font-bold mt-0.5">{zone.mo}%</div>
                </div>
                <div className="rounded-lg border border-border/70 bg-background/80 p-3">
                  <div className="text-xs text-muted-foreground">Fósforo (P Bray)</div>
                  <div className="font-display text-xl font-bold mt-0.5">{zone.pBray} ppm</div>
                </div>
                <div className="rounded-lg border border-border/70 bg-background/80 p-3">
                  <div className="text-xs text-muted-foreground">pH Suelo</div>
                  <div className="font-display text-xl font-bold mt-0.5">{zone.ph}</div>
                </div>
                <div className="rounded-lg border border-border/70 bg-background/80 p-3">
                  <div className="text-xs text-muted-foreground">Superficie del campo</div>
                  <div className="font-display text-xl font-bold mt-0.5">
                    {Math.round(zone.areaShare * 100)}% ({Math.round(hectareas * zone.areaShare)} ha)
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-6 border border-glow/35 bg-glow/5 space-y-2">
              <div className="flex items-center gap-2 text-primary dark:text-glow">
                <TrendingUp className="h-4 w-4" />
                <span className="label-tag text-primary dark:text-glow">
                  Impacto de manejo variable vs. dosis uniforme
                </span>
              </div>
              <div className="font-display text-3xl font-bold">
                + USD {Math.round(variableRateTotalGain).toLocaleString("es-AR")}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Margen adicional estimado sobre tus <strong>{hectareas.toLocaleString("es-AR")} ha</strong> (+USD{" "}
                {weightedGainPerHa.toFixed(0)}/ha promedio ponderado) reasignando fertilizante desde lomas de bajo techo hacia ambientes de alta respuesta.
              </p>
              <Link
                to="/laboratorio"
                className="inline-flex items-center gap-1.5 text-xs font-mono-data text-primary dark:text-glow hover:underline pt-1"
              >
                <FlaskConical className="h-3.5 w-3.5" />
                Ver notebook completo de K-Means + Kriging en Laboratorio <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Módulo 3: Monitoreo Satelital NDVI + Sanidad Vegetal MIP */}
      <section className="py-12 md:py-16 border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 lg:col-span-7 glass-strong rounded-2xl p-6 space-y-4">
            <div>
              <div className="label-tag mb-1">— Módulo 3 · Monitoreo de campaña</div>
              <h2 className="font-display text-2xl font-bold tracking-tight">
                Alertas satelitales (NDVI) y Umbrales de Acción (MIP)
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Seleccioná un lote para ver su estado sanitario, grados-día y recomendación de intervención.
              </p>
            </div>

            <div className="space-y-2.5">
              {FIELD_LOTS.map((lot, idx) => {
                const selected = idx === activeLotIdx;
                const ndviDiff = (((lot.ndvi - lot.ndviHist) / lot.ndviHist) * 100).toFixed(1);
                return (
                  <button
                    key={lot.id}
                    type="button"
                    onClick={() => setActiveLotIdx(idx)}
                    className={[
                      "w-full text-left rounded-xl border p-4 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3",
                      selected
                        ? "border-glow/60 bg-glow/10"
                        : "border-border/70 bg-background/80 hover:bg-muted/40",
                    ].join(" ")}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-primary dark:text-glow" />
                        <span className="font-semibold text-sm text-foreground">{lot.id}</span>
                        <span className="text-xs font-mono-data px-2 py-0.5 rounded bg-muted text-muted-foreground">
                          {lot.cultivo} · {lot.has} ha
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Monitoreo: <strong className="text-foreground">{lot.plaga}</strong> ({lot.infestacion}% vs. UA{" "}
                        {lot.ua}%)
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right font-mono-data text-xs">
                        <div className="text-foreground font-semibold">NDVI {lot.ndvi.toFixed(2)}</div>
                        <div
                          className={
                            Number(ndviDiff) < -4
                              ? "text-amber-600 dark:text-amber-400"
                              : "text-primary dark:text-glow"
                          }
                        >
                          {Number(ndviDiff) > 0 ? `+${ndviDiff}%` : `${ndviDiff}%`} vs hist.
                        </div>
                      </div>
                      {lot.estado === "critico" && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono-data px-2 py-0.5 rounded bg-red-500/15 text-red-700 dark:text-red-400 font-medium">
                          <AlertTriangle className="h-3 w-3" /> Aplicar
                        </span>
                      )}
                      {lot.estado === "atencion" && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono-data px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-400 font-medium">
                          <AlertTriangle className="h-3 w-3" /> Revisar
                        </span>
                      )}
                      {lot.estado === "ok" && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono-data px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-medium">
                          <CheckCircle2 className="h-3 w-3" /> OK
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ficha detalle del lote + Desvíos de costos */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
            <div className="glass-strong rounded-2xl p-6 space-y-4 border border-glow/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary dark:text-glow">
                  <Bug className="h-4 w-4" />
                  <span className="label-tag text-primary dark:text-glow">Detalle del lote seleccionado</span>
                </div>
                <span className="font-mono-data text-xs text-muted-foreground">{activeLot.has} ha</span>
              </div>
              <h3 className="font-display text-xl font-bold">
                {activeLot.id} — {activeLot.cultivo}
              </h3>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono-data">
                  <span className="text-muted-foreground">Nivel actual vs. Umbral de Acción (UA {activeLot.ua}%)</span>
                  <strong className="text-foreground">{activeLot.infestacion}%</strong>
                </div>
                <div className="h-3 w-full rounded-full bg-muted overflow-hidden relative">
                  <div
                    className={[
                      "h-full rounded-full transition-all duration-300",
                      activeLot.infestacion >= activeLot.ua
                        ? "bg-red-500"
                        : activeLot.infestacion >= activeLot.ua * 0.75
                          ? "bg-amber-500"
                          : "bg-primary dark:bg-glow",
                    ].join(" ")}
                    style={{ width: `${Math.min(100, (activeLot.infestacion / activeLot.nde) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono-data text-muted-foreground">
                  <span>0%</span>
                  <span>UA: {activeLot.ua}%</span>
                  <span>Daño Económico (NDE): {activeLot.nde}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-border/70 bg-background/80 p-3">
                  <div className="text-muted-foreground">Grados-Día acum.</div>
                  <div className="font-display text-lg font-bold mt-0.5">{activeLot.gda} °C·d</div>
                </div>
                <div className="rounded-lg border border-border/70 bg-background/80 p-3">
                  <div className="text-muted-foreground">Índice NDVI</div>
                  <div className="font-display text-lg font-bold mt-0.5">{activeLot.ndvi.toFixed(2)}</div>
                </div>
              </div>

              <div className="rounded-lg border border-border/70 bg-card/60 p-3.5 text-sm text-foreground/90 leading-relaxed">
                {activeLot.accion}
              </div>
            </div>

            {/* Control presupuestado vs ejecutado */}
            <div className="glass rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary dark:text-glow">
                  <BarChart3 className="h-4 w-4" />
                  <span className="label-tag text-primary dark:text-glow">Control de costos · {crop.name}</span>
                </div>
                <span className="text-xs font-mono-data text-amber-600 dark:text-amber-400 font-medium">
                  Desvío: +USD {driftCostHa}/ha
                </span>
              </div>
              <div className="space-y-2.5 pt-1">
                {crop.costsBreakdown.map((item) => {
                  const diff = item.real - item.plan;
                  return (
                    <div key={item.rubro} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-foreground">{item.rubro}</span>
                        <span className="font-mono-data text-muted-foreground">
                          Plan ${item.plan} · Real{" "}
                          <strong className={diff > 10 ? "text-amber-600 dark:text-amber-400" : "text-foreground"}>
                            ${item.real}
                          </strong>
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className={diff > 10 ? "h-full bg-amber-500" : "h-full bg-primary dark:bg-glow"}
                          style={{ width: `${Math.min(100, (item.real / Math.max(item.plan * 1.3, 1)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="pt-2 border-t border-border/60 text-xs text-muted-foreground">
                Desvío acumulado en {hectareas.toLocaleString("es-AR")} ha:{" "}
                <strong className="text-foreground">
                  USD {(driftCostHa * hectareas).toLocaleString("es-AR")}
                </strong>{" "}
                detectables a tiempo cruzando órdenes de trabajo y facturas.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cierre para productores y consultoras agronómicas */}
      <section className="py-16">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6 glass rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2 text-primary dark:text-glow">
              <FileSpreadsheet className="h-4 w-4" />
              <span className="label-tag text-primary dark:text-glow">Para productores y administradores</span>
            </div>
            <h3 className="font-display text-2xl font-bold">
              Integrado con tus planillas, monitores y facturación
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Consolidamos datos de Excel, sistemas de gestión (Albor, Finnegans, Agriness), análisis de suelo, mapas de cosecha e imágenes satelitales en un único tablero claro de margen y desvíos por lote.
            </p>
            <ul className="space-y-2 text-sm text-foreground/90">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>Piloto en 2–4 semanas sobre los datos de tu última campaña</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>Reportes automáticos de costos y márgenes sin cargar datos dos veces</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-0.5" />
                <span>Modelos propios de prescripción, rinde y alertas sanitarias</span>
              </li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-6 glass-strong rounded-2xl p-6 md:p-8 space-y-4 border border-glow/30">
            <div className="flex items-center gap-2 text-primary dark:text-glow">
              <Sprout className="h-4 w-4" />
              <span className="label-tag text-primary dark:text-glow">
                Para ingenieros agrónomos y consultoras
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold">
              Escalá tu asesoramiento con tableros automáticos
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Convertimos tus análisis de suelo, recorridas de monitoreo y cierres de campaña en reportes interactivos profesionales para cada uno de tus clientes, ahorrando horas de armado manual.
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
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-sm font-medium hover:bg-accent/40 transition"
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
