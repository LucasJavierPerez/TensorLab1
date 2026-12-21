import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BellRing,
  BrainCircuit,
  Cable,
  Database,
  Factory,
  MessageCircle,
  Sprout,
  Store,
  Truck,
} from "lucide-react";
import { SectionTitle } from "./shared";

const WHATSAPP_URL =
  "https://wa.me/5493584241371?text=" +
  encodeURIComponent(
    "Hola Lucas, probé el Data Lake de TensorLabs y quiero charlar sobre armar uno para mi empresa.",
  );

const LAYERS = [
  {
    n: "CAPA 1",
    icon: Cable,
    title: "Conectores automáticos",
    text: "Dejamos de depender del Excel que alguien manda por mail. Leemos planillas, Google Drive, tu ERP, bases SQL, GPS de flota y sensores IoT, y todo entra solo, todos los días.",
    chips: ["Excel", "Drive", "ERP", "SQL", "GPS", "IoT"],
  },
  {
    n: "CAPA 2",
    icon: Database,
    title: "Data Lakehouse propio",
    text: "Bronze guarda lo crudo, Silver lo limpia y tipa en Parquet, Gold deja tablas listas para decidir. Lo desplegamos donde te convenga y los datos son tuyos.",
    chips: ["Cloudflare R2", "Cloud", "On-Prem", "DuckDB", "Parquet"],
  },
  {
    n: "CAPA 3",
    icon: BrainCircuit,
    title: "Ciencia de datos, alertas y Copiloto",
    text: "Modelos de ML que detectan anomalías y proyectan, alertas por WhatsApp cuando algo se sale de rango y un Copiloto IA que responde en español sobre tus propios datos.",
    chips: ["ML", "Alertas WhatsApp", "Copiloto IA", "Tableros"],
  },
];

const AUDIENCES = [
  { icon: Sprout, label: "Agro", text: "Lotes, campañas, monitoreo y márgenes" },
  { icon: Truck, label: "Logística", text: "Flota, rutas, consumo y mantenimiento" },
  { icon: Factory, label: "Industria", text: "Producción, calidad y paradas" },
  { icon: Store, label: "PyMEs", text: "Ventas, stock y caja en un solo lugar" },
];

export function OfferSection() {
  return (
    <>
      <section className="py-12 md:py-16 border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-6">
          <SectionTitle
            tag="— Módulo 2 · Cómo lo llevamos a producción"
            title="El mismo motor, funcionando 24/7 para tu empresa"
          >
            Lo que viste es la demo. En un cliente real armamos el mismo flujo con tus fuentes, tu
            infraestructura y tus indicadores.
          </SectionTitle>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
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
