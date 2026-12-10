import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  MessageSquare,
  Loader2,
  MessageCircle,
  CheckCircle2,
  FlaskConical,
  UserCheck,
} from "lucide-react";
import { Header } from "@/components/tl/Header";
import { Footer } from "@/components/tl/Footer";
import { sendContactEmail } from "@/lib/contact.server";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto · TensorLabs" },
      {
        name: "description",
        content:
          "Escribime para evaluar tu proyecto de Ciencia de Datos, BI, automatización, Machine Learning o Asistentes AI.",
      },
      { property: "og:title", content: "Contacto · TensorLabs" },
      {
        property: "og:description",
        content: "Diagnóstico inicial sin cargo. Trato directo con Lucas Pérez.",
      },
    ],
  }),
  component: Contacto,
});

const channels = [
  {
    icon: Mail,
    label: "Formulario directo",
    value: "Enviar consulta",
    note: "Respuesta en < 24 h hábiles",
    link: "#consulta",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Mensaje directo",
    note: "Ideal para coordinar llamada rápida",
    link: "https://wa.me/5493584241371",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Río Cuarto · Córdoba",
    note: "Trabajo remoto para Argentina y LATAM",
    link: null,
  },
];

const nextSteps = [
  {
    step: "01",
    title: "Leo tu caso personalmente",
    desc: "Sin bots de ventas ni respuestas enlatadas. Reviso tu contexto y el tipo de datos con los que contás.",
  },
  {
    step: "02",
    title: "Charla inicial sin cargo (30 min)",
    desc: "Alineamos objetivos, validamos viabilidad técnica y detectamos qué conviene atacar primero.",
  },
  {
    step: "03",
    title: "Propuesta concreta en 48 h",
    desc: "Recibís alcance claro, entregables, plazo y presupuesto — empezando por un piloto si hace falta.",
  },
];

function Contacto() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      sector: formData.get("sector") as string,
      kind: formData.get("kind") as string,
      message: formData.get("message") as string,
    };

    try {
      await sendContactEmail({ data });
      setSent(true);
    } catch {
      setError(
        "No se pudo enviar el formulario en este momento. Podés escribirme directo por WhatsApp y te respondo a la brevedad.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-atmosphere">
      <Header />

      <section className="border-b border-border/60">
        <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-14 md:pt-24 md:pb-20">
          <div className="grid grid-cols-12 gap-6 mb-10 items-end">
            <div className="col-span-12 lg:col-span-7">
              <div className="label-tag mb-4">— Diagnóstico inicial sin cargo</div>
              <h1 className="font-display text-[40px] sm:text-5xl md:text-[72px] leading-[0.98] tracking-tight font-medium">
                Contame sobre tu{" "}
                <span className="italic font-medium text-glow-green">desafío de datos</span>.
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:pl-6 lg:border-l border-border/60">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ya sea ordenar planillas y armar tableros, automatizar reportes, entrenar un modelo
                predictivo o montar un asistente de IA interno, podemos evaluar juntos la mejor
                forma de arrancar.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3">
            {channels.map((c) => (
              <div key={c.label} className="col-span-12 md:col-span-4">
                {c.link ? (
                  <a
                    href={c.link}
                    target={c.link.startsWith("http") ? "_blank" : "_self"}
                    rel={c.link.startsWith("http") ? "noreferrer" : undefined}
                    className="block glass-strong rounded-xl p-5 hover:border-glow/40 transition group h-full"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <c.icon className="h-4 w-4 text-primary dark:text-glow" />
                      <span className="data-tick">{c.label.toUpperCase()}</span>
                    </div>
                    <div className="font-display text-xl group-hover:text-primary dark:group-hover:text-glow transition flex items-center gap-2">
                      {c.value}
                      <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 transition" />
                    </div>
                    <div className="font-mono-data text-[11px] text-muted-foreground mt-2">
                      {c.note}
                    </div>
                  </a>
                ) : (
                  <div className="glass-strong rounded-xl p-5 h-full">
                    <div className="flex items-center justify-between mb-4">
                      <c.icon className="h-4 w-4 text-primary dark:text-glow" />
                      <span className="data-tick">{c.label.toUpperCase()}</span>
                    </div>
                    <div className="font-display text-xl">{c.value}</div>
                    <div className="font-mono-data text-[11px] text-muted-foreground mt-2">
                      {c.note}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border/60 py-16">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-7">
            <div id="consulta" className="scroll-mt-20 glass rounded-xl p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="label-tag mb-1">Formulario · Nueva consulta</div>
                  <h2 className="font-display text-2xl">Iniciar conversación</h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border text-[10px] font-mono-data">
                  <span className="pulse-dot" /> DISPONIBLE
                </span>
              </div>

              {sent ? (
                <div className="border border-glow/40 rounded-lg p-6 text-center space-y-2">
                  <CheckCircle2 className="h-7 w-7 text-primary dark:text-glow mx-auto" />
                  <div className="font-display text-xl">Consulta enviada con éxito.</div>
                  <p className="text-sm text-muted-foreground">
                    Gracias por escribir. Te respondo personalmente en menos de 24 horas hábiles.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Nombre" name="name" placeholder="Tu nombre" required />
                    <Field
                      label="Empresa / Organización"
                      name="company"
                      placeholder="Nombre de tu empresa"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field
                      label="Correo electrónico"
                      name="email"
                      type="email"
                      placeholder="nombre@empresa.com"
                      required
                    />
                    <SelectField
                      label="Sector"
                      name="sector"
                      options={[
                        "Agroindustria / Ganadería",
                        "Comercio / Retail",
                        "Industria / Manufactura",
                        "Logística / Transporte",
                        "Finanzas / Administración",
                        "Salud / Servicios",
                        "Tecnología",
                        "Otro",
                      ]}
                    />
                  </div>
                  <SelectField
                    label="Servicio de interés"
                    name="kind"
                    options={[
                      "Charla / Diagnóstico inicial (todavía no estoy seguro)",
                      "Auditoría de Datos & Preparación para IA (1-2 semanas)",
                      "Analista Nocturno & Chat Privado con IA",
                      "Analítica de Datos & BI (Dashboards)",
                      "Ingeniería de Datos & Automatización",
                      "Data Lead Fraccional (Abono mensual)",
                      "Modelado Predictivo & Optimización",
                      "Computer Vision & Sensores",
                      "Capacitación / Mentoría",
                    ]}
                  />
                  <div>
                    <label className="label-tag block mb-1.5">Contame brevemente tu contexto</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      className="w-full rounded-md border border-border bg-card/40 px-3 py-2 text-sm outline-none focus:border-glow transition resize-none"
                      placeholder="¿Qué problema querés resolver, qué datos tienen hoy (Excel, ERP, bases, sensores) y qué objetivo buscan?"
                    />
                  </div>

                  {error && (
                    <div className="text-xs text-red-500 font-mono-data bg-red-500/10 p-3 rounded border border-red-500/20">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    <span className="font-mono-data text-[10px] text-muted-foreground">
                      Confidencialidad garantizada · NDA disponible si lo requerís
                    </span>
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          Enviando <Loader2 className="h-4 w-4 animate-spin" />
                        </>
                      ) : (
                        <>
                          Enviar consulta <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 space-y-4">
            <div className="glass-strong rounded-xl p-6">
              <div className="flex items-center gap-2 text-primary dark:text-glow mb-3">
                <MessageSquare className="h-4 w-4" />
                <span className="label-tag text-primary dark:text-glow">Qué pasa después</span>
              </div>
              <div className="space-y-4">
                {nextSteps.map((s) => (
                  <div key={s.step} className="flex items-start gap-3">
                    <span className="font-mono-data text-xs text-primary dark:text-glow font-semibold mt-0.5">
                      {s.step}
                    </span>
                    <div>
                      <div className="font-display text-base font-medium">{s.title}</div>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-glow">
                <UserCheck className="h-4 w-4" />
                <span className="label-tag text-primary dark:text-glow">Sobre TensorLabs</span>
              </div>
              <div className="font-display text-lg">Lucas Pérez · Ciencia de Datos & IA</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Estudio independiente basado en Río Cuarto, Córdoba. Trato directo de principio a
                fin: analizamos tu operación, definimos un alcance realista y construimos soluciones
                que queden funcionando en tu empresa.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/laboratorio"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-data text-primary dark:text-glow hover:underline"
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  Ver demos en Laboratorio <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="label-tag block mb-1.5">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full h-10 rounded-md border border-border bg-card/40 px-3 text-sm outline-none focus:border-glow transition placeholder:text-muted-foreground/50"
      />
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label className="label-tag block mb-1.5">{label}</label>
      <select
        name={name}
        className="w-full h-10 rounded-md border border-border bg-card/40 px-3 text-sm outline-none focus:border-glow transition"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
