import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { ArrowUpRight, MessageCircle, MapPin } from "lucide-react";

const serviceLinks = [
  { label: "Analítica de Datos & BI", hash: "analitica" },
  { label: "Analista Nocturno & IA Privada", hash: "asistentes-ai" },
  { label: "Ingeniería de Datos & ETL", hash: "ingenieria" },
  { label: "Modelado Predictivo & ML", hash: "predictivo" },
  { label: "Computer Vision & Sensores", hash: "vision" },
  { label: "Capacitación & Mentoría", hash: "capacitacion" },
];

const exploreLinks: {
  label: string;
  to:
    | "/"
    | "/servicios"
    | "/analista-nocturno"
    | "/demo-tambo"
    | "/demo-agro"
    | "/datalake"
    | "/laboratorio"
    | "/contacto";
  hash?: string;
}[] = [
  { label: "Inicio", to: "/" },
  { label: "Servicios y aplicaciones", to: "/servicios" },
  { label: "Analista Nocturno · Demo", to: "/analista-nocturno" },
  { label: "Caso real en producción", to: "/", hash: "caso-real" },
  { label: "Demo Interactivo · Tambo", to: "/demo-tambo" },
  { label: "Demo Interactivo · Agro", to: "/demo-agro" },
  { label: "Data Lake · Sandbox en vivo", to: "/datalake" },
  { label: "Laboratorio Python & AI", to: "/laboratorio" },
  { label: "Contacto", to: "/contacto" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border/70 mt-20">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-4 space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Estudio independiente de Ciencia de Datos e IA aplicada. Transformamos datos
              operativos en tableros, automatizaciones y modelos predictivos a medida.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-mono-data">
              <span className="pulse-dot" />
              <span className="text-muted-foreground">RÍO CUARTO · CBA</span>
              <span className="text-foreground">REMOTO LATAM</span>
            </div>
          </div>

          <div className="col-span-6 md:col-span-3 space-y-3">
            <div className="label-tag">Servicios</div>
            <ul className="space-y-2 text-sm">
              {serviceLinks.map((it) => (
                <li key={it.hash}>
                  <Link
                    to="/servicios"
                    hash={it.hash}
                    className="text-foreground/85 hover:text-primary dark:hover:text-glow transition inline-flex items-center gap-1"
                  >
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2 space-y-3">
            <div className="label-tag">Explorar</div>
            <ul className="space-y-2 text-sm">
              {exploreLinks.map((it) => (
                <li key={`${it.to}${it.hash ?? ""}`}>
                  <Link
                    to={it.to}
                    hash={it.hash}
                    className="text-foreground/85 hover:text-primary dark:hover:text-glow transition inline-flex items-center gap-1"
                  >
                    {it.label} <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3 space-y-3">
            <div className="label-tag">Contacto directo</div>
            <div className="space-y-2.5 text-sm">
              <div className="text-foreground font-semibold">Lucas Pérez</div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Fundador & Data Scientist. Trato directo sin intermediarios para proyectos en
                Argentina y LATAM.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href="https://wa.me/5493584241371"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-data text-foreground/90 hover:text-primary dark:hover:text-glow transition"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-primary dark:text-glow" />
                  WhatsApp directo <ArrowUpRight className="h-3 w-3" />
                </a>
                <Link
                  to="/contacto"
                  hash="consulta"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-data text-foreground/90 hover:text-primary dark:hover:text-glow transition"
                >
                  <MapPin className="h-3.5 w-3.5 text-primary dark:text-glow" />
                  Solicitar diagnóstico inicial <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono-data text-muted-foreground">
          <div>© 2026 TENSORLABS · CIENCIA DE DATOS & IA APLICADA</div>
          <div className="flex flex-wrap gap-6">
            <span>LUCAS PÉREZ · ESTUDIO INDEPENDIENTE</span>
            <span>RÍO CUARTO · CÓRDOBA · ARGENTINA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
