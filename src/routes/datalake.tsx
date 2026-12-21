import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Layers } from "lucide-react";
import { Header } from "@/components/tl/Header";
import { Footer } from "@/components/tl/Footer";
import { EngineStatus } from "@/components/datalake/EngineStatus";
import { OfferSection } from "@/components/datalake/OfferSection";
import { Sandbox } from "@/components/datalake/Sandbox";
import { useEngine } from "@/components/datalake/useEngine";

export const Route = createFileRoute("/datalake")({
  head: () => ({
    meta: [
      { title: "Data Lake & Lakehouse en vivo · Subí un Excel sucio · TensorLabs" },
      {
        name: "description",
        content:
          "Subí un Excel sucio y mirá en segundos un Data Lakehouse real trabajando sobre tus datos: Bronze → Silver → Gold, DuckDB, anomalías con ML y un Copiloto IA. Para Agro, Logística, Industria y PyMEs.",
      },
      { property: "og:title", content: "Data Lake en vivo · TensorLabs" },
      {
        property: "og:description",
        content:
          "Del Excel sucio a un Lakehouse con gráficos, anomalías y Copiloto IA. Probalo con tu archivo o con una muestra.",
      },
    ],
  }),
  component: DataLakePage,
});

function DataLakePage() {
  const engine = useEngine();

  return (
    <div className="min-h-screen bg-atmosphere">
      <Header />

      {/* Hero */}
      <section className="border-b border-border/70 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full glass-strong text-xs font-mono-data mb-5">
            <span className="pulse-dot" />
            <span className="text-primary dark:text-glow font-semibold">
              DATA LAKEHOUSE · BRONZE → SILVER → GOLD + ML + IA
            </span>
          </div>

          <div className="grid grid-cols-12 gap-8 items-end">
            <div className="col-span-12 lg:col-span-8">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.06] font-bold">
                Subí un Excel sucio.{" "}
                <span className="italic font-bold text-glow-green">
                  En segundos ves un Data Lakehouse real trabajando sobre tus datos.
                </span>
              </h1>
              <p className="mt-4 text-[15px] md:text-base text-muted-foreground max-w-3xl leading-relaxed">
                Construimos <strong className="text-foreground">Data Lakes a medida</strong> para
                Agro, Logística, Industria y PyMEs: juntamos planillas, ERP y sensores en un solo
                lugar, los limpiamos, detectamos anomalías con ML y dejamos un Copiloto IA que
                responde en español sobre tus números. Esta demo corre el mismo motor, en vivo.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-wrap gap-2.5 lg:justify-end">
              <a
                href="#sandbox"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                <Layers className="h-4 w-4" />
                Probar con mi archivo
              </a>
              <Link
                to="/contacto"
                hash="consulta"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-primary/40 glass text-sm font-medium text-primary dark:text-glow hover:bg-accent/50 transition"
              >
                Quiero uno para mi empresa <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <EngineStatus {...engine} />
          </div>
        </div>
      </section>

      <Sandbox engine={engine} />
      <OfferSection />

      <Footer />
    </div>
  );
}
