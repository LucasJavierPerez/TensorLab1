import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Camera,
  CheckCircle2,
  Database,
  Droplets,
  Lock,
  ShieldCheck,
  Moon,
  Server,
  Cpu,
  FileCheck2,
  AlertTriangle,
  Wrench,
  FlaskConical,
  GraduationCap,
  LineChart,
  MapPin,
  MessageCircle,
  Sparkles,
  Sprout,
  UserCheck,
  Code2,
} from "lucide-react";
import { Header } from "@/components/tl/Header";
import { Footer } from "@/components/tl/Footer";

import heroBg from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const TECH_STACK = [
  "PYTHON",
  "PANDAS & POLARS",
  "SCIKIT-LEARN",
  "XGBOOST",
  "PROPHET",
  "PYTORCH",
  "YOLO COMPUTER VISION",
  "SQL & DUCKDB",
  "POWER BI & LOOKER",
  "JUPYTER",
  "LLMs & RAG",
  "LOCAL LLMs",
  "EVALS & TESTING",
  "CLOUD & EDGE",
];

const CORE_SERVICES = [
  {
    id: "analitica",
    code: "01",
    badge: "Puerta de entrada",
    icon: BarChart3,
    title: "Analítica de Datos & BI",
    description:
      "Ordenamos planillas, ERP y bases dispersas en KPIs únicos y tableros ejecutivos claros, con los números que realmente mueven tu negocio.",
    deliverable: "Dashboards interactivos + modelo de métricas",
  },
  {
    id: "asistentes-ai",
    code: "02",
    badge: "En producción · Destacado",
    icon: Moon,
    title: "Analista Nocturno & Chat Privado con IA",
    description:
      "Asistente Text-to-SQL de día y auditoría nocturna automatizada: calcula las cifras en código, verifica cada número y deja a primera hora un informe listo para decidir. Aplicable a cualquier base operativa o ERP, sobre infraestructura privada sin APIs públicas.",
    deliverable: "Asistente privado + Turno Noche + suite de evaluación",
    featured: true,
  },
  {
    id: "ingenieria",
    code: "03",
    badge: "Base confiable",
    icon: Database,
    title: "Ingeniería de Datos & Automatización",
    description:
      "Pipelines ETL/ELT, calidad de datos, consolidación de ERP y Excel, y alertas automáticas que eliminan horas de reportes manuales cada semana.",
    deliverable: "Pipelines automatizados + base consolidada",
  },
];

const COMPLEMENTARY_SERVICES = [
  {
    id: "predictivo",
    code: "04",
    icon: LineChart,
    title: "Modelado Predictivo & Optimización",
    description:
      "Pronósticos de ventas, demanda, stock o producción; detección de anomalías, segmentación y optimización de costos.",
    deliverable: "Modelos validados + reportes o API productiva",
  },
  {
    id: "vision",
    code: "05",
    badge: "Demo arriba",
    icon: Camera,
    title: "Computer Vision & Sensores",
    description:
      "Detección, conteo e inspección automática con cámaras, drones o streams de video, en la nube o en dispositivos locales.",
    deliverable: "Modelo visual entrenado + inferencia en tiempo real",
  },
  {
    id: "capacitacion",
    code: "06",
    icon: GraduationCap,
    title: "Capacitación & Mentoría Aplicada",
    description:
      "Talleres prácticos y acompañamiento técnico en datos, BI, Python e IA aplicada, adaptados a los casos reales de tu equipo.",
    deliverable: "Workshops a medida + materiales reproducibles",
  },
];

const CASE_PIPELINE = [
  { icon: Database, title: "Base operativa", detail: "Solo lectura" },
  { icon: Code2, title: "Tablas limpias & Python", detail: "Cálculo" },
  { icon: Cpu, title: "LLM local", detail: "Redacción + revisión" },
  { icon: ShieldCheck, title: "Verificador determinista", detail: "De cifras" },
  { icon: FileCheck2, title: "Informe 7 AM + Chat interno", detail: "Listo para decidir" },
];

const CASE_BLOCKS = [
  {
    icon: AlertTriangle,
    label: "El problema",
    text: "Base operativa compleja, con criterios implícitos y meses de carga incompleta. Reportes manuales lentos y una restricción legal y comercial: los datos sensibles no pueden subirse a nubes públicas.",
  },
  {
    icon: Wrench,
    label: "Qué construimos",
    text: "Una capa de datos limpios, un asistente conversacional Text-to-SQL y un Turno Noche automatizado que cada madrugada compara la jornada contra las últimas 6–8 semanas, detecta desvíos, ausentismo y huecos de carga, y proyecta el cierre mensual con bandas de error (backtesting).",
  },
  {
    icon: ShieldCheck,
    label: "Garantías anti-alucinación",
    text: "El código calcula el 100 % de las cifras y ningún dato nominado ni nombre personal llega al modelo. Un segundo modelo audita contradicciones y un verificador determinista valida cada número. Cada cambio pasa una compuerta con 64 preguntas reales y más de 500 tests automatizados.",
  },
  {
    icon: Server,
    label: "Despliegue y resultado",
    text: "Corre en infraestructura privada dedicada (acceso VPN cifrado + firewall), con consultas en segundos, informe diario listo a primera hora y costo variable de tokens = USD 0.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Auditoría de Datos & Hoja de Ruta",
    time: "Charla de 30 min sin cargo · luego 1 a 2 semanas",
    description:
      "Arrancamos con un diagnóstico inicial sin cargo. Si hay match, una auditoría de alcance cerrado: mapa de fuentes, errores detectados, criterios de negocio y roadmap priorizado por ROI.",
  },
  {
    step: "02",
    title: "Piloto productivo",
    time: "2 a 4 semanas",
    description:
      "Construimos un primer tablero, automatización o Analista Nocturno sobre tus datos reales, con métricas claras para validar impacto antes de escalar.",
  },
  {
    step: "03",
    title: "Producción & Evaluación",
    time: "A medida",
    description:
      "Llevamos la solución a producción integrada con tus herramientas, con compuerta de calidad, tests anti-regresión y métricas de seguimiento.",
  },
  {
    step: "04",
    title: "Data Lead Fraccional",
    time: "Abono mensual · Sin lock-in",
    description:
      "Entregamos código, documentación y capacitación. Si querés continuidad, seguimos como tu área externa de datos: mantenimiento, métricas nuevas y acompañamiento a dirección.",
  },
];

const LAB_DEMOS = [
  {
    title: "Sanidad Vegetal y MIP",
    detail: "Grados-día, NDVI, umbrales de acción y regresión logística.",
    tag: "Agronomía · Estadística",
  },
  {
    title: "Nutrición de Suelos",
    detail: "Zonificación K-Means, curva Mitscherlich y variograma para Kriging.",
    tag: "Geoestadística · Clustering",
  },
  {
    title: "Producción de Leche",
    detail: "Curvas de lactancia Wood, anomalías y forecasting con Prophet.",
    tag: "Series Temporales · ML",
  },
  {
    title: "Nutrición Animal",
    detail: "Optimización de raciones, eficiencia de conversión y SVR / XGBoost.",
    tag: "Optimización · Regresión",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-atmosphere">
      <Header />
      <Hero />
      <InteractiveDemosBanner />
      <ServicesSection />
      <CaseStudySection />
      <ProcessSection />
      <LabShowcase />
      <AboutFounder />
      <CTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt="Fondo técnico TensorLabs"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      <div className="mx-auto max-w-[1400px] px-6 pt-14 pb-20 md:pt-22 md:pb-28">
        {/* Barra superior sobria y real */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-strong text-xs font-mono-data">
            <span className="pulse-dot" />
            <span className="text-muted-foreground uppercase">Estudio de Ciencia de Datos</span>
            <span className="text-foreground font-medium">· ARG & LATAM</span>
          </div>
          <div className="hidden md:flex items-center gap-4 font-mono-data text-xs text-muted-foreground">
            <span>ANALÍTICA & BI</span>
            <span>·</span>
            <span>MACHINE LEARNING</span>
            <span>·</span>
            <span>IA APLICADA</span>
          </div>
        </div>

        {/* Headline Principal */}
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 lg:col-span-8">
            <div className="label-tag mb-4">— Servicios de Ciencia de Datos e IA aplicada</div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-[66px] leading-[1.04] tracking-tight font-bold">
              Transformamos los datos de tu operación en
              <span className="italic font-bold text-glow-green block mt-2">
                decisiones medibles.
              </span>
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:pl-6 lg:border-l border-border/70">
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              Ayudamos a empresas y PyMEs a ordenar sus datos, automatizar reportes, construir
              modelos predictivos y desplegar asistentes de IA a medida — con trato directo y
              entregas rápidas.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                Evaluar mi proyecto <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/analista-nocturno"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border-2 border-glow/70 bg-glow/10 text-sm font-semibold text-primary dark:text-glow hover:bg-glow/20 transition clinical-glow"
              >
                <Moon className="h-4 w-4" />
                Probar Analista Nocturno
              </Link>
              <Link
                to="/demo-tambo"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-sm font-medium hover:bg-accent/50 transition"
              >
                Demo Tambo
              </Link>
              <Link
                to="/demo-agro"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-sm font-medium hover:bg-accent/50 transition"
              >
                Demo Agro
              </Link>
            </div>
          </div>
        </div>

        {/* Bento Showcase real */}
        <div className="mt-12 grid grid-cols-12 gap-4">
          {/* Demo real Computer Vision */}
          <div className="col-span-12 lg:col-span-6 glass-strong rounded-xl overflow-hidden relative min-h-[280px] md:min-h-[360px]">
            <video
              src="/ganado_detectado.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-2.5 py-1 rounded-md glass-strong text-[11px] font-mono-data">
              <span className="pulse-dot" />
              <span>DEMO REAL · COMPUTER VISION</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
              <div className="label-tag mb-1 text-primary dark:text-glow">
                Inferencia óptica en tiempo real
              </div>
              <div className="font-display text-xl md:text-2xl font-semibold leading-tight">
                Detección y conteo automático sobre video
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground font-mono-data">
                YOLO · ejecutable en nube o borde local · adaptable a agro, planta industrial o
                logística
              </p>
            </div>
          </div>

          {/* Tres bloques de propuesta clara */}
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-3">
            <div className="glass-strong rounded-xl p-5 flex-1">
              <div className="label-tag mb-1">Sin proyectos faraónicos</div>
              <div className="font-display text-lg font-semibold mb-1.5">
                Partimos de los datos que ya tenés hoy
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                No necesitás una infraestructura gigante para empezar. Trabajamos sobre tus
                planillas Excel, ERP, bases SQL, sensores o documentos para entregar resultados
                útiles desde las primeras semanas.
              </p>
              <div className="flex gap-2 flex-wrap">
                {["Excel / CSV", "ERP & CRM", "SQL / APIs", "Sensores & Video"].map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded text-xs font-mono-data glass border border-border/70 text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-strong rounded-xl p-5 flex-1">
              <div className="label-tag mb-1">Sectores donde aportamos valor</div>
              <div className="font-display text-lg font-semibold mb-1.5">
                Especialistas en datos, transversales al negocio
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                Metodología validada en agroindustria y aplicable a cualquier operación que necesite
                medir mejor, anticipar escenarios o automatizar análisis.
              </p>
              <div className="flex gap-2 flex-wrap">
                {[
                  "Agroindustria",
                  "Comercio & Ventas",
                  "Industria & Logística",
                  "Finanzas",
                  "Salud & Servicios",
                ].map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md text-xs font-mono-data glass border border-border/70 text-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl p-5 flex-1 border border-border/70 bg-gradient-to-br from-foreground/8 to-foreground/3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="label-tag mb-1">Diagnóstico inicial sin cargo</div>
                <div className="font-display text-lg font-semibold mb-1">
                  ¿No sabés por dónde arrancar con tus datos?
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  En una reunión de 30 minutos evaluamos tu caso y te proponemos un primer paso
                  concreto.
                </p>
              </div>
              <Link
                to="/contacto"
                className="shrink-0 inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                Conversemos <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker de stack tecnológico real */}
      <div className="border-y border-border/70 py-4 overflow-hidden bg-card/40">
        <div className="flex w-max ticker-track gap-10 whitespace-nowrap font-mono-data text-xs text-muted-foreground">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10 px-5">
              {TECH_STACK.map((tech) => (
                <span key={tech} className="tracking-[0.16em]">
                  ◆ {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InteractiveDemosBanner() {
  return (
    <section className="py-16 border-b border-border/70 bg-card/30">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="label-tag mb-2">— Demos interactivos listos para probar</div>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight">
              Probá simuladores reales sin registrarte
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Ejemplos interactivos diseñados para mostrar cómo transformamos planillas operativas en
            alertas, márgenes y decisiones claras.
          </p>
        </div>

        <Link
          to="/analista-nocturno"
          className="group glass-strong rounded-2xl p-6 md:p-8 mb-5 border-2 border-glow/50 hover:border-glow transition clinical-glow grid grid-cols-12 gap-6 items-center"
        >
          <div className="col-span-12 lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-mono-data font-medium text-primary dark:text-glow">
                <Moon className="h-4 w-4" /> SERVICIO ESTRELLA · MULTI-INDUSTRIA
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-data bg-glow/15 text-primary dark:text-glow border border-glow/30">
                Interactivo
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold group-hover:text-primary dark:group-hover:text-glow transition">
              Analista Nocturno & Chat Privado con IA
            </h3>
            <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed max-w-2xl">
              Elegí tu industria (salud, distribuidora, planta o agro) y recorré el informe de las 7
              AM, el chat Text-to-SQL y la corrida nocturna auditada, sobre una base SQL o ERP
              conectada en solo lectura.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Informe 7 AM", "Chat Text-to-SQL", "Verificador de cifras"].map((b) => (
                <span
                  key={b}
                  className="px-2.5 py-1 rounded-md glass text-[11px] font-mono-data text-foreground"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 flex lg:justify-end">
            <span className="inline-flex items-center gap-1.5 h-11 px-5 rounded-md bg-foreground text-background text-sm font-medium group-hover:opacity-90 transition">
              Abrir Demo Analista Nocturno{" "}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link
            to="/demo-tambo"
            className="group glass-strong rounded-2xl p-6 md:p-7 border border-glow/30 hover:border-glow/60 transition flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-mono-data font-medium text-primary dark:text-glow">
                  <Droplets className="h-4 w-4" /> DEMO LECHERÍA & TAMBOS
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-data bg-glow/15 text-primary dark:text-glow">
                  Interactivo
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold group-hover:text-primary dark:group-hover:text-glow transition">
                Tablero de Gestión Lechera & Alertas
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Simulador económico de margen libre de alimentación (IOFC), curva de lactancia Wood
                por categoría, eficiencia de ración por lote y detección temprana de vacas fuera de
                curva.
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border/60 text-sm font-medium text-primary dark:text-glow">
              <span>Abrir Demo Tambo</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>

          <Link
            to="/demo-agro"
            className="group glass-strong rounded-2xl p-6 md:p-7 border border-glow/30 hover:border-glow/60 transition flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-mono-data font-medium text-primary dark:text-glow">
                  <Sprout className="h-4 w-4" /> DEMO AGRICULTURA & AGRÓNOMOS
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-data bg-glow/15 text-primary dark:text-glow">
                  Interactivo
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold group-hover:text-primary dark:group-hover:text-glow transition">
                Márgenes por Lote, Fertilización & NDVI
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Simulador de margen bruto y matriz de sensibilidad (Soja, Maíz, Trigo/Soja 2ª y
                Maní), optimización de dosis de nitrógeno por ambiente (Mitscherlich) y alertas
                satelitales/MIP.
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border/60 text-sm font-medium text-primary dark:text-glow">
              <span>Abrir Demo Agro</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="label-tag mb-3">— Qué hacemos</div>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.08]">
              Servicios de Ciencia de Datos de punta a punta
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
              Desde ordenar tus reportes y tableros hasta desplegar modelos de Machine Learning y
              copilotos de IA sobre tu información interna.
            </p>
          </div>
          <Link
            to="/servicios"
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-border glass text-sm font-medium hover:bg-accent/40 transition w-fit"
          >
            Ver detalle, previews y plazos <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Oferta principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {CORE_SERVICES.map((srv) => (
            <div
              key={srv.id}
              className={[
                "group relative rounded-xl p-7 flex flex-col justify-between transition",
                "featured" in srv && srv.featured
                  ? "glass-strong border border-glow/50 hover:border-glow"
                  : "glass hover:border-glow/50",
              ].join(" ")}
            >
              <Link
                to="/servicios"
                hash={srv.id}
                aria-label={srv.title}
                className="absolute inset-0 z-0 rounded-xl"
              />
              <div className="relative z-10 pointer-events-none">
                <div className="flex items-center justify-between mb-5">
                  <div className="h-11 w-11 rounded-lg bg-accent/70 border border-border/70 grid place-items-center">
                    <srv.icon className="h-5 w-5 text-primary dark:text-glow" />
                  </div>
                  <span className="data-tick">{srv.code}</span>
                </div>
                <span className="inline-block mb-3 px-2.5 py-0.5 rounded-full text-[11px] font-mono-data bg-glow/15 text-primary dark:text-glow border border-glow/30">
                  {srv.badge}
                </span>
                <h3 className="font-display text-2xl font-semibold mb-2 group-hover:text-primary dark:group-hover:text-glow transition flex items-start justify-between gap-2">
                  <span>{srv.title}</span>
                  <ArrowUpRight className="h-4 w-4 mt-2 shrink-0 opacity-40 group-hover:opacity-100 transition" />
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{srv.description}</p>
              </div>

              <div className="relative z-10 pointer-events-none mt-5 pt-4 border-t border-border/60 flex items-center gap-2 text-xs font-mono-data text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary dark:text-glow shrink-0" />
                <span>{srv.deliverable}</span>
              </div>
              {srv.id === "asistentes-ai" && (
                <Link
                  to="/analista-nocturno"
                  className="relative z-10 mt-4 inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-md border border-primary/50 bg-glow/15 text-xs font-medium text-primary dark:text-glow hover:bg-glow/25 transition"
                >
                  Probar demo interactiva <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Capacidades complementarias */}
        <div className="mt-10">
          <div className="label-tag mb-4">— Capacidades especializadas a medida</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COMPLEMENTARY_SERVICES.map((srv) => (
              <Link
                key={srv.id}
                to="/servicios"
                hash={srv.id}
                className="group glass rounded-xl p-5 flex flex-col justify-between hover:border-glow/50 transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="h-8 w-8 rounded-md bg-accent/70 border border-border/70 grid place-items-center">
                      <srv.icon className="h-3.5 w-3.5 text-primary dark:text-glow" />
                    </div>
                    <div className="flex items-center gap-2">
                      {"badge" in srv && srv.badge && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-data bg-glow/15 text-primary dark:text-glow border border-glow/30">
                          {srv.badge}
                        </span>
                      )}
                      <span className="data-tick">{srv.code}</span>
                    </div>
                  </div>
                  <h3 className="font-display text-base font-semibold mb-1.5 group-hover:text-primary dark:group-hover:text-glow transition flex items-center justify-between gap-2">
                    <span>{srv.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-40 group-hover:opacity-100 transition" />
                  </h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">
                    {srv.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/60 flex items-center gap-2 text-[11px] font-mono-data text-muted-foreground">
                  <CheckCircle2 className="h-3 w-3 text-primary dark:text-glow shrink-0" />
                  <span>{srv.deliverable}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudySection() {
  return (
    <section id="caso-real" className="scroll-mt-20 border-t border-border/70 py-20 bg-card/25">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="max-w-3xl mb-10">
          <div className="label-tag mb-3">— Caso real en producción · Anonimizado</div>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-[1.08]">
            Analista Nocturno y Chat Privado sobre base operativa real
          </h2>
          <p className="mt-4 text-[15px] text-muted-foreground leading-relaxed">
            Validamos esta arquitectura en un{" "}
            <strong className="text-foreground">centro de salud y rehabilitación</strong> (2 áreas
            operativas, agenda de profesionales, asistencias y facturación a obras sociales), uno de
            los entornos más exigentes en privacidad. Si aguanta ahí, es{" "}
            <strong className="text-foreground">
              replicable en cualquier empresa con base SQL o ERP
            </strong>
            : distribuidoras, industrias, agro, comercio o servicios.
          </p>
        </div>

        <div className="glass-strong rounded-2xl p-6 md:p-8">
          {/* Pipeline de 5 pasos */}
          <div className="flex flex-col md:flex-row md:items-stretch gap-2 md:gap-1">
            {CASE_PIPELINE.map((st, i) => (
              <div
                key={st.title}
                className="flex flex-col md:flex-row md:items-stretch flex-1 gap-2 md:gap-1"
              >
                <div className="glass rounded-lg p-3.5 flex-1 flex md:flex-col items-center md:items-start gap-3 md:gap-2">
                  <div className="flex items-center gap-2">
                    <st.icon className="h-4 w-4 text-primary dark:text-glow shrink-0" />
                    <span className="data-tick">{i + 1}</span>
                  </div>
                  <div>
                    <div className="font-mono-data text-xs font-medium text-foreground leading-snug">
                      {st.title}
                    </div>
                    <div className="font-mono-data text-[11px] text-muted-foreground mt-0.5">
                      {st.detail}
                    </div>
                  </div>
                </div>
                {i < CASE_PIPELINE.length - 1 && (
                  <div className="grid place-items-center text-primary dark:text-glow shrink-0">
                    <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 4 bloques */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {CASE_BLOCKS.map((b) => (
              <div key={b.label} className="glass rounded-xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <b.icon className="h-4 w-4 text-primary dark:text-glow" />
                  <span className="label-tag text-primary dark:text-glow">{b.label}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-6 pt-5 border-t border-border/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <Lock className="h-4 w-4 text-primary dark:text-glow shrink-0 mt-1" />
              <div className="font-display text-lg font-semibold">
                ¿Querés adaptar esta arquitectura a tu base de datos o ERP?
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/contacto"
                hash="consulta"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                Consultar por mi caso <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/analista-nocturno"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-primary/50 bg-glow/15 text-sm font-medium text-primary dark:text-glow hover:bg-glow/25 transition"
              >
                <Moon className="h-4 w-4" />
                Probar demo interactiva <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/servicios"
                hash="asistentes-ai"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary dark:text-glow hover:underline"
              >
                Ver qué incluye el servicio <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="border-t border-border/70 py-20 bg-card/25">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="max-w-2xl mb-12">
          <div className="label-tag mb-3">— Cómo trabajamos</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            Un proceso iterativo para validar valor rápido y reducir riesgo
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="glass rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-data text-xs text-primary dark:text-glow font-semibold">
                    FASE {item.step}
                  </span>
                  <span className="text-[11px] font-mono-data text-muted-foreground px-2 py-0.5 rounded bg-muted">
                    {item.time}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LabShowcase() {
  return (
    <section className="border-t border-border/70 py-20">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="glass-strong rounded-2xl p-6 md:p-10 grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-primary dark:text-glow mb-3">
              <FlaskConical className="h-4 w-4" />
              <span className="label-tag text-primary dark:text-glow">
                Evidencia técnica en vivo
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
              Explorá notebooks reales y probá nuestro asistente AI
            </h2>
            <p className="text-[15px] text-muted-foreground leading-relaxed mb-3">
              En lugar de prometer con números genéricos, abrimos nuestro{" "}
              <strong>Laboratorio</strong> con notebooks ejecutados en Python (estadística,
              geoestadística, forecasting y optimización) acompañados por <strong>Lab AI</strong>,
              un asistente conectado al contexto técnico de cada análisis.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Los ejemplos publicados muestran nuestra vertical más desarrollada (agroindustria),
              pero aplicamos exactamente los mismos métodos a ventas, stock, logística, industria y
              finanzas.
            </p>
            <Link
              to="/laboratorio"
              className="inline-flex items-center gap-1.5 h-10 px-5 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
            >
              Abrir Laboratorio interactivo <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LAB_DEMOS.map((demo) => (
              <Link
                key={demo.title}
                to="/laboratorio"
                className="glass rounded-xl p-4 hover:border-glow/50 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono-data text-primary dark:text-glow">
                      {demo.tag}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-glow transition" />
                  </div>
                  <div className="font-display text-base font-semibold mb-1">{demo.title}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{demo.detail}</p>
                </div>
              </Link>
            ))}
            <div className="sm:col-span-2 rounded-xl p-4 border border-glow/30 bg-glow/5 flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-primary dark:text-glow shrink-0" />
              <div className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Incluido en el Laboratorio:</strong> chat
                técnico con IA para consultar fórmulas, modelos e interpretación de gráficos en
                tiempo real.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutFounder() {
  const principles = [
    {
      icon: UserCheck,
      title: "Trato directo 1 a 1",
      desc: "Hablás directamente con quien diseña, programa y valida tus modelos. Sin vendedores ni traspasos a perfiles junior.",
    },
    {
      icon: Code2,
      title: "Código y datos 100% tuyos",
      desc: "Entregables documentados, reproducibles y sin ataduras a plataformas cerradas ni licencias ocultas.",
    },
    {
      icon: MapPin,
      title: "Río Cuarto, Córdoba · Remoto LATAM",
      desc: "Presencia local en el corazón productivo de Córdoba y trabajo ágil 100% remoto con empresas de toda la región.",
    },
  ];

  return (
    <section className="border-t border-border/70 py-20 bg-card/25">
      <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-8 items-start">
        <div className="col-span-12 lg:col-span-5">
          <div className="label-tag mb-3">— Quién está detrás</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
            Un estudio independiente, enfocado en resolver problemas reales.
          </h2>
          <p className="text-[15px] text-muted-foreground leading-relaxed mb-4">
            TensorLabs es un estudio de Ciencia de Datos liderado por{" "}
            <strong className="text-foreground">Lucas Pérez</strong>. Combina rigor estadístico,
            ingeniería de software y criterio de negocio para que los proyectos de datos pasen de la
            teoría a herramientas que tu equipo realmente usa.
          </p>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            Ya sea ordenando tus primeros tableros de gestión o desarrollando un modelo predictivo a
            medida, cada proyecto se construye con alcance claro y resultados verificables.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {principles.map((p) => (
            <div key={p.title} className="glass rounded-xl p-5">
              <p.icon className="h-5 w-5 text-primary dark:text-glow mb-4" />
              <div className="font-display text-base font-semibold mb-2">{p.title}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative border-t border-border/70 py-24 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 text-center">
        <div className="label-tag mb-4 mx-auto w-fit">— Próximo paso</div>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08] max-w-4xl mx-auto">
          ¿Tenés datos en tu operación y querés convertirlos en{" "}
          <span className="text-glow-green italic font-bold">resultados concretos</span>?
        </h2>
        <p className="mt-5 text-[15px] md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Contame brevemente tu contexto y agendamos una charla inicial sin cargo para evaluar qué
          solución tiene mayor impacto.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contacto"
            className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
          >
            Solicitar diagnóstico inicial <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href="https://wa.me/5493584241371"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md border border-border glass text-sm font-medium hover:bg-accent/40 transition"
          >
            <MessageCircle className="h-4 w-4 text-primary dark:text-glow" />
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
