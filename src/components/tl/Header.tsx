import { Link } from "@tanstack/react-router";
import { Moon, Sun, ArrowUpRight, Menu } from "lucide-react";
import { Logo } from "./Logo";
import { useTheme } from "../theme-provider";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

type NavItem = {
  to:
    | "/"
    | "/servicios"
    | "/analista-nocturno"
    | "/demo-tambo"
    | "/demo-agro"
    | "/datalake"
    | "/laboratorio"
    | "/contacto";
  label: string;
  exact?: boolean;
  highlight?: boolean;
};

const navLinks: NavItem[] = [
  { to: "/", label: "Inicio", exact: true },
  { to: "/servicios", label: "Servicios" },
  { to: "/analista-nocturno", label: "Analista Nocturno", highlight: true },
  { to: "/demo-tambo", label: "Demo Tambo", highlight: true },
  { to: "/demo-agro", label: "Demo Agro", highlight: true },
  { to: "/datalake", label: "Data Lake", highlight: true },
  { to: "/laboratorio", label: "Laboratorio" },
  { to: "/contacto", label: "Contacto" },
];

export function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50">
      <div className="glass-strong border-b border-border/70">
        <div className="mx-auto flex h-15 max-w-[1400px] items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4 lg:gap-5 xl:gap-7">
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button
                    aria-label="Abrir menú"
                    className="h-9 w-9 grid place-items-center rounded-md border border-border hover:bg-accent/50 transition"
                  >
                    <Menu className="h-4 w-4" />
                  </button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="p-0 w-[290px] bg-background border-r-border/70"
                >
                  <div className="flex flex-col h-full">
                    <div className="h-15 border-b border-border/70 flex items-center px-6">
                      <Logo />
                    </div>
                    <nav className="flex-1 p-5 flex flex-col gap-1.5">
                      {navLinks.map((link) => (
                        <SheetClose asChild key={link.label}>
                          <Link
                            to={link.to}
                            activeOptions={link.exact ? { exact: true } : undefined}
                            className="flex items-center justify-between h-10 px-3 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/40 transition text-sm font-medium"
                            activeProps={{
                              className: "text-foreground bg-accent/60 font-semibold",
                            }}
                          >
                            <span>{link.label}</span>
                            {link.highlight && (
                              <span className="text-[10px] font-mono-data px-1.5 py-0.5 rounded bg-glow/15 text-primary dark:text-glow">
                                INTERACTIVO
                              </span>
                            )}
                          </Link>
                        </SheetClose>
                      ))}
                      <div className="pt-4 mt-4 border-t border-border/70">
                        <SheetClose asChild>
                          <Link
                            to="/contacto"
                            className="flex items-center justify-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
                          >
                            Evaluar proyecto <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </SheetClose>
                      </div>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <Link to="/" aria-label="TensorLabs Inicio">
              <Logo />
            </Link>

            <nav className="hidden lg:flex items-center gap-0 xl:gap-1 text-[13px] xl:text-sm whitespace-nowrap">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  activeOptions={link.exact ? { exact: true } : undefined}
                  className={[
                    "px-1.5 min-[1100px]:px-2 xl:px-3 py-1.5 rounded-md transition font-medium",
                    link.highlight
                      ? "text-primary dark:text-glow hover:bg-accent/50"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  ].join(" ")}
                  activeProps={{
                    className:
                      "px-1.5 min-[1100px]:px-2 xl:px-3 py-1.5 rounded-md text-foreground bg-accent/70 font-semibold",
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Cambiar tema claro u oscuro"
              className="h-9 w-9 grid place-items-center rounded-md border border-border hover:bg-accent/50 transition"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              to="/contacto"
              className="hidden sm:inline-flex lg:hidden xl:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md bg-foreground text-background text-[13px] font-medium hover:opacity-90 transition"
            >
              Evaluar proyecto <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
