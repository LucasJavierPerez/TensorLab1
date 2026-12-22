import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BellRing,
  BrainCircuit,
  Cable,
  Check,
  Database,
  Factory,
  MessageCircle,
  Sprout,
  Store,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SectionTitle } from "./shared";

const WHATSAPP_URL =
  "https://wa.me/5493584241371?text=" +
  encodeURIComponent(
    "Hola Lucas, probé el Data Lake de TensorLabs y quiero charlar sobre armar uno para mi empresa.",
  );

const IN_DEMO = [
  "Carga manual de un Excel o CSV",
  "Detección de errores y limpieza automática",
  "Indicadores, gráficos y detección de anomalías",
  "Consultas en español sobre la tabla limpia",
];

const CUSTOM = [
  "Conexión con tus sistemas: ERP, Drive, SQL, GPS o sensores",
  "Actualización programada, sin subir archivos a mano",
  "Alertas por WhatsApp y tableros propios",
  "Pronósticos y asistente con IA generativa",
];

const LAYERS = [
  {
    n: "CAPA 1",
    icon: Cable,
    title: "Conexión con tus fuentes",
    text: "Para dejar de depender del Excel que alguien manda por mail. Desarrollamos la conexión con las fuentes que ya usás, empezando por la que más valor te da.",
    chips: ["Excel", "Drive", "ERP", "SQL", "GPS", "IoT"],
  },
  {
    n: "CAPA 2",
    icon: Database,
    title: "Data Lakehouse propio",
    text: "Bronze guarda lo crudo, Silver lo limpia y tipa en Parquet, Gold deja tablas listas para decidir. Lo instalamos donde te convenga y los datos son tuyos.",
    chips: ["Cloudflare R2", "Cloud", "On-Prem", "DuckDB", "Parquet"],
  },
  {
    n: "CAPA 3",
    icon: BrainCircuit,
    title: "Modelos, alertas y asistente",
    text: "Según lo que necesites: detección de anomalías, pronósticos si hay historia suficiente, alertas por WhatsApp y un asistente con IA sobre tus propios datos.",
    chips: ["ML", "Alertas WhatsApp", "Asistente IA", "Tableros"],
  },
];

const AUDIENCES = [
  { icon: Sprout, label: "Agro", text: "Lotes, campañas, monitoreo y márgenes" },
  { icon: Truck, label: "Logística", text: "Flota, rutas, consumo y mantenimiento" },
  { icon: Factory, label: "Industria", text: "Producción, calidad y paradas" },
  { icon: Store, label: "PyMEs", text: "Ventas, stock y caja en un solo lugar" },
];

function ScopeList({
  title,
  items,
  icon: Icon,
}: {
  title: string;
  items: string[];
  icon: LucideIcon;
}) {
  return (
    <div className="glass-strong rounded-xl p-6">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
            <Icon className="h-4 w-4 shrink-0 mt-0.5 text-primary dark:text-glow" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OfferSection() {
  return (
    <>
      <section className="py-12 md:py-16 border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-6">
          <SectionTitle
            tag="— Módulo 2 · De la demo a tu empresa"
            title="Qué ves en la demo y qué desarrollamos a medida"
          >
            La demo es un ejemplo chico del flujo completo. El resto se desarrolla para cada
            empresa, según sus fuentes y sus indicadores.
          </SectionTitle>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <ScopeList title="En esta demo" items={IN_DEMO} icon={Check} />
            <ScopeList title="A medida para tu empresa" items={CUSTOM} icon={Wrench} />
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {LAYERS.map((l) => (
              <div key={l.n} className="glass-strong rounded-xl p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-data text-xs text-primary dark:text-glow font-semibold">
                    {l.n}
                  </span>
                  <span className="h-9 w-9 rounded-lg border border-glow/40 bg-glow/10 grid place-items-center text-primary dark:text-glow">
                    <l.icon className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold">{l.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{l.text}</p>
                <div className="mt-auto pt-1 flex flex-wrap gap-1.5">
                  {l.chips.map((c) => (
                    <span
                      key={c}
                      className="text-[10.5px] font-mono-data px-1.5 py-0.5 rounded border border-border/70 bg-muted/60 text-foreground"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {AUDIENCES.map((a) => (
              <div key={a.label} className="glass rounded-xl p-4 flex items-start gap-3">
                <span className="h-8 w-8 shrink-0 rounded-lg bg-accent/70 border border-border/70 grid place-items-center text-primary dark:text-glow">
                  <a.icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-display text-[15px] font-semibold">{a.label}</div>
                  <div className="text-[12px] text-muted-foreground leading-snug">{a.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="glass-strong rounded-2xl p-6 md:p-8 border border-glow/35 bg-glow/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="label-tag mb-1 text-primary dark:text-glow">
                <BellRing className="inline h-3 w-3 mr-1 -mt-0.5" />
                ¿Querés esto con tus datos?
              </div>
              <div className="font-display text-2xl font-semibold">
                Te armamos el diagnóstico inicial y te decimos qué conviene conectar primero
              </div>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Hablás directo con Lucas Pérez y el equipo, sin intermediarios. Vemos tus planillas
                o sistemas, definimos un primer caso de uso y lo ponemos a andar. Cero humo.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to="/contacto"
                hash="consulta"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                Solicitar diagnóstico <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-md border border-border glass text-sm font-medium hover:bg-accent/40 transition"
              >
                <MessageCircle className="h-4 w-4 text-primary dark:text-glow" />
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
