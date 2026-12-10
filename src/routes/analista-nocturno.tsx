import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Eye,
  Factory,
  FileCheck2,
  HeartPulse,
  Lock,
  MessageCircle,
  MessageSquare,
  Moon,
  Server,
  ShieldCheck,
  Sprout,
  ThumbsDown,
  ThumbsUp,
  Truck,
} from "lucide-react";
import { Header } from "@/components/tl/Header";
import { Footer } from "@/components/tl/Footer";

export const Route = createFileRoute("/analista-nocturno")({
  head: () => ({
    meta: [
      { title: "Analista Nocturno & IA Privada · Demo Interactivo · TensorLabs" },
      {
        name: "description",
        content:
          "Tu base SQL o ERP auditada cada noche, con informe verificado a las 7 AM y chat Text-to-SQL de día. Probá el modelo interactivo en 4 industrias: salud, distribuidora, planta y agro. Infraestructura privada, sin APIs públicas.",
      },
      {
        property: "og:title",
        content: "Analista Nocturno & IA Privada · Demo Interactivo · TensorLabs",
      },
      {
        property: "og:description",
        content:
          "Informe verificado cifra por cifra cada mañana y chat privado sobre tu base de datos. Recorré el modelo interactivo para tu industria.",
      },
    ],
  }),
  component: AnalistaNocturno,
});

/* ───────────────────────── Tipos y datos ───────────────────────── */

type IndustryKey = "salud" | "distribuidora" | "industria" | "agro";
type Severity = "Crítico" | "Atención" | "Oportunidad";
type TabKey = "informe" | "chat" | "corrida";

type Kpi = { label: string; value: string; sub: string };
type Finding = {
  severity: Severity;
  title: string;
  figure: string;
  explain: string;
  compare: string;
  sql: string;
  verifier: string;
};
type ChatItem = {
  q: string;
  a: string;
  headers: string[];
  rows: string[][];
  sql: string;
};
type Industry = {
  label: string;
  scope: string;
  icon: typeof HeartPulse;
  kpis: Kpi[];
  chartTitle: string;
  unit: string;
  months: string[];
  hist: number[];
  forecast: number[];
  mae: number;
  backtest: string;
  findings: Finding[];
  chat: ChatItem[];
};

const VERIFIER_DIRECT = "Dato directo en tabla limpia · Reproducido por 2da consulta independiente";
const VERIFIER_CALC = "Cálculo mostrado en código · Reproducido por 2da consulta independiente";

const MONTHS = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct*",
  "Nov*",
  "Dic*",
];

const INDUSTRIES: Record<IndustryKey, Industry> = {
  salud: {
    label: "Salud & Clínicas",
    scope: "Agenda, asistencias, ausentismo, obras sociales",
    icon: HeartPulse,
    kpis: [
      {
        label: "Actividad del día",
        value: "412 sesiones",
        sub: "+3,8 % vs. prom. 8 semanas (397)",
      },
      {
        label: "Proyección cierre de mes",
        value: "9.480 sesiones",
        sub: "Rango ±1 MAE: 9.091 – 9.869",
      },
      { label: "Alertas priorizadas", value: "3", sub: "1 crítica · 1 atención · 1 oportunidad" },
      { label: "Cifras verificadas", value: "47 / 47", sub: "100 % con respaldo en SQL" },
    ],
    chartTitle: "Sesiones atendidas por mes y proyección de cierre",
    unit: "sesiones",
    months: MONTHS,
    hist: [8820, 9010, 9240, 9120, 9390, 9050, 9310, 9220, 9410],
    forecast: [9480, 9560, 9390],
    mae: 389,
    backtest:
      "Backtest: el valor real cayó dentro de la banda ±1 MAE en 7 de 8 meses · Error mediano: 4,1 %",
    findings: [
      {
        severity: "Crítico",
        title: "El ausentismo en Kinesiología subió a 14,2 %",
        figure: "14,2 % de ausencias (61 de 430 turnos)",
        explain:
          "Las ausencias sin aviso se concentran en la franja de 8 a 10 h, sobre todo los lunes. Hay turnos vacíos mientras la lista de espera sigue creciendo.",
        compare: "Prom. últimas 6 semanas: 9,1 %",
        sql: `SELECT date_trunc('week', fecha) AS semana,
       ROUND(100.0 * SUM(CASE WHEN estado = 'ausente' THEN 1 ELSE 0 END)
             / COUNT(*), 1) AS pct_ausentismo
FROM   turnos
WHERE  area = 'kinesiologia'
  AND  fecha >= CURRENT_DATE - INTERVAL '8 weeks'
GROUP  BY 1
ORDER  BY 1;`,
        verifier: VERIFIER_DIRECT,
      },
      {
        severity: "Atención",
        title: "Prestaciones observadas en facturación a una obra social",
        figure: "17 prestaciones con código faltante",
        explain:
          "Quedaron prestaciones cargadas sin código de práctica completo. Si no se corrigen antes del cierre, la presentación sale con rechazos evitables.",
        compare: "Prom. últimas 8 semanas: 6 por semana",
        sql: `SELECT cobertura, COUNT(*) AS prestaciones_observadas
FROM   prestaciones
WHERE  codigo_practica IS NULL
  AND  periodo = date_trunc('month', CURRENT_DATE)
GROUP  BY cobertura
ORDER  BY prestaciones_observadas DESC;`,
        verifier: VERIFIER_DIRECT,
      },
      {
        severity: "Oportunidad",
        title: "Horas de agenda sin cubrir los miércoles",
        figure: "11 h libres por semana",
        explain:
          "Hay profesionales con agenda abierta los miércoles mientras Rehabilitación acumula lista de espera. Reasignar esas horas absorbe parte de la demanda sin sumar personal.",
        compare: "Lista de espera: 23 personas vs. 15 hace 6 semanas",
        sql: `SELECT dia_semana, SUM(horas_libres) AS horas_libres
FROM   agenda_disponibilidad
WHERE  semana = date_trunc('week', CURRENT_DATE)
GROUP  BY dia_semana
ORDER  BY horas_libres DESC;`,
        verifier: VERIFIER_CALC,
      },
    ],
    chat: [
      {
        q: "¿Qué área tuvo más ausentismo la última semana?",
        a: "Kinesiología tuvo 14,2 % de ausencias (61 de 430 turnos), seguida por Fonoaudiología con 9,8 %.",
        headers: ["Área", "Turnos", "Ausentes", "% ausentismo"],
        rows: [
          ["Kinesiología", "430", "61", "14,2 %"],
          ["Fonoaudiología", "214", "21", "9,8 %"],
          ["Terapia Ocupacional", "198", "15", "7,6 %"],
          ["Psicología", "160", "10", "6,3 %"],
        ],
        sql: `SELECT area,
       COUNT(*) AS turnos,
       SUM(CASE WHEN estado = 'ausente' THEN 1 ELSE 0 END) AS ausentes
FROM   turnos
WHERE  fecha >= date_trunc('week', CURRENT_DATE - INTERVAL '7 days')
  AND  fecha <  date_trunc('week', CURRENT_DATE)
GROUP  BY area
ORDER  BY ausentes DESC;`,
      },
      {
        q: "¿Cuántos pacientes nuevos ingresaron este mes, por cobertura?",
        a: "Ingresaron 84 pacientes nuevos; el 61 % llegó por las dos coberturas principales.",
        headers: ["Cobertura", "Ingresos", "% del total"],
        rows: [
          ["Obra social A", "33", "39,3 %"],
          ["Obra social B", "18", "21,4 %"],
          ["Obra social C", "21", "25,0 %"],
          ["Particular", "12", "14,3 %"],
        ],
        sql: `SELECT cobertura, COUNT(*) AS ingresos
FROM   pacientes
WHERE  fecha_alta >= date_trunc('month', CURRENT_DATE)
GROUP  BY cobertura
ORDER  BY ingresos DESC;`,
      },
      {
        q: "¿Qué días tienen horas libres esta semana?",
        a: "Hay 27 horas libres en agenda; 11 están concentradas los miércoles.",
        headers: ["Día", "Horas libres", "Profesionales con hueco"],
        rows: [
          ["Lunes", "4", "2"],
          ["Martes", "5", "3"],
          ["Miércoles", "11", "4"],
          ["Jueves", "7", "3"],
        ],
        sql: `SELECT dia_semana,
       SUM(horas_libres)               AS horas_libres,
       COUNT(DISTINCT profesional_id)  AS profesionales_con_hueco
FROM   agenda_disponibilidad
WHERE  semana = date_trunc('week', CURRENT_DATE)
GROUP  BY dia_semana
ORDER  BY dia_semana;`,
      },
    ],
  },

  distribuidora: {
    label: "Distribuidora & Comercio",
    scope: "Ventas, quiebres de stock, cuentas corrientes, margen por ruta",
    icon: Truck,
    kpis: [
      {
        label: "Actividad del día",
        value: "1.286 bultos",
        sub: "−2,4 % vs. prom. 8 semanas (1.318)",
      },
      {
        label: "Proyección cierre de mes",
        value: "69.100 bultos",
        sub: "Rango ±1 MAE: 66.270 – 71.930",
      },
      { label: "Alertas priorizadas", value: "3", sub: "1 crítica · 1 atención · 1 oportunidad" },
      { label: "Cifras verificadas", value: "52 / 52", sub: "100 % con respaldo en SQL" },
    ],
    chartTitle: "Bultos despachados por mes y proyección de cierre",
    unit: "bultos",
    months: MONTHS,
    hist: [61200, 63400, 62100, 65800, 64900, 67300, 66100, 68400, 67000],
    forecast: [69100, 70300, 68800],
    mae: 2830,
    backtest:
      "Backtest: el valor real cayó dentro de la banda ±1 MAE en 7 de 8 meses · Error mediano: 4,1 %",
    findings: [
      {
        severity: "Crítico",
        title: "14 productos de alta rotación en quiebre de stock",
        figure: "14 SKU con stock en cero",
        explain:
          "Esos productos representaron el 22 % de las líneas de pedido de las últimas 4 semanas. Los pedidos se están reasignando a sustitutos o quedan sin entregar.",
        compare: "Prom. últimas 6 semanas: 5 quiebres simultáneos",
        sql: `SELECT p.codigo, p.descripcion, s.stock_disponible
FROM   stock s
JOIN   productos p ON p.id = s.producto_id
WHERE  s.stock_disponible = 0
  AND  p.rotacion_clase = 'A'
ORDER  BY p.descripcion;`,
        verifier: VERIFIER_DIRECT,
      },
      {
        severity: "Atención",
        title: "Clientes que superaron su plazo habitual de pago",
        figure: "9 clientes con atraso sobre su propio histórico",
        explain:
          "Son clientes que pagan en un plazo estable y hoy se desviaron. Conviene contactarlos antes de aprobar nuevos pedidos a cuenta corriente.",
        compare: "Prom. últimas 8 semanas: 4 clientes",
        sql: `SELECT cliente_id,
       plazo_habitual_dias,
       dias_atraso_actual,
       dias_atraso_actual - plazo_habitual_dias AS desvio_dias
FROM   cuentas_corrientes_resumen
WHERE  dias_atraso_actual > plazo_habitual_dias + 10
ORDER  BY desvio_dias DESC;`,
        verifier: VERIFIER_CALC,
      },
      {
        severity: "Oportunidad",
        title: "La ruta Norte-3 tiene margen +2,8 puntos sobre la media",
        figure: "21,2 % de margen vs. 18,4 % de la media",
        explain:
          "El mix de la ruta tiene más líneas de mayor margen y menos descuentos. Es replicable en rutas con perfil de clientes parecido.",
        compare: "Media de las 6 rutas, últimas 6 semanas: 18,4 %",
        sql: `SELECT ruta,
       ROUND(100.0 * SUM(margen) / SUM(venta_neta), 1) AS margen_pct
FROM   ventas_detalle
WHERE  fecha >= CURRENT_DATE - INTERVAL '6 weeks'
GROUP  BY ruta
ORDER  BY margen_pct DESC;`,
        verifier: VERIFIER_CALC,
      },
    ],
    chat: [
      {
        q: "¿Qué productos tienen menos de 3 días de stock?",
        a: "14 productos tienen menos de 3 días de cobertura; los 3 más críticos ya están en cero.",
        headers: ["Producto", "Stock", "Cobertura"],
        rows: [
          ["Aceite 900 ml", "0", "0 días"],
          ["Yerba 1 kg", "0", "0 días"],
          ["Arroz 1 kg", "0", "0 días"],
          ["Harina 000 1 kg", "38", "1,4 días"],
        ],
        sql: `SELECT p.descripcion,
       s.stock_disponible,
       ROUND(s.stock_disponible / NULLIF(v.venta_diaria_prom, 0), 1) AS dias_cobertura
FROM   stock s
JOIN   productos p ON p.id = s.producto_id
JOIN   venta_diaria_promedio v ON v.producto_id = s.producto_id
WHERE  s.stock_disponible / NULLIF(v.venta_diaria_prom, 0) < 3
ORDER  BY dias_cobertura ASC;`,
      },
      {
        q: "¿Qué clientes están más atrasados en su cuenta corriente?",
        a: "9 clientes superan su plazo habitual; los 3 con mayor desvío están entre +14 y +21 días sobre su propio promedio.",
        headers: ["Cliente", "Plazo habitual", "Atraso actual", "Desvío"],
        rows: [
          ["0412", "30 días", "51 días", "+21 días"],
          ["0187", "15 días", "33 días", "+18 días"],
          ["0933", "30 días", "44 días", "+14 días"],
        ],
        sql: `SELECT cliente_id, plazo_habitual_dias, dias_atraso_actual,
       dias_atraso_actual - plazo_habitual_dias AS desvio_dias
FROM   cuentas_corrientes_resumen
WHERE  dias_atraso_actual > plazo_habitual_dias + 10
ORDER  BY desvio_dias DESC
LIMIT  3;`,
      },
      {
        q: "¿Cómo viene el margen por ruta este mes?",
        a: "La ruta Norte-3 lidera con 21,2 %; la media de las 6 rutas es 18,4 %. Se muestran 4 de 6 rutas.",
        headers: ["Ruta", "Margen", "vs. media"],
        rows: [
          ["Norte-3", "21,2 %", "+2,8 pts"],
          ["Sur-1", "19,0 %", "+0,6 pts"],
          ["Centro-2", "17,6 %", "−0,8 pts"],
          ["Este-4", "15,9 %", "−2,5 pts"],
        ],
        sql: `SELECT ruta,
       ROUND(100.0 * SUM(margen) / SUM(venta_neta), 1) AS margen_pct
FROM   ventas_detalle
WHERE  fecha >= date_trunc('month', CURRENT_DATE)
GROUP  BY ruta
ORDER  BY margen_pct DESC;`,
      },
    ],
  },

  industria: {
    label: "Industria & Planta",
    scope: "Turnos, paradas de línea, scrap/defectuosos, mantenimiento",
    icon: Factory,
    kpis: [
      {
        label: "Actividad del día",
        value: "1.742 unidades",
        sub: "+1,9 % vs. prom. 8 semanas (1.710)",
      },
      {
        label: "Proyección cierre de mes",
        value: "52.300 unidades",
        sub: "Rango ±1 MAE: 50.160 – 54.440",
      },
      { label: "Alertas priorizadas", value: "3", sub: "1 crítica · 1 atención · 1 oportunidad" },
      { label: "Cifras verificadas", value: "49 / 49", sub: "100 % con respaldo en SQL" },
    ],
    chartTitle: "Unidades buenas producidas por mes y proyección de cierre",
    unit: "unidades",
    months: MONTHS,
    hist: [48200, 49100, 47800, 50300, 49600, 51200, 50100, 50900, 51400],
    forecast: [52300, 52900, 51800],
    mae: 2140,
    backtest:
      "Backtest: el valor real cayó dentro de la banda ±1 MAE en 7 de 8 meses · Error mediano: 4,1 %",
    findings: [
      {
        severity: "Crítico",
        title: "Línea 3: paradas no planificadas +47 % sobre lo habitual",
        figure: "6 h 40 min de parada en la semana",
        explain:
          "El 56 % del tiempo parado se explica por fallas de sellado. Si sigue el ritmo, la línea no llega al volumen comprometido para el cierre.",
        compare: "Prom. últimas 6 semanas: 4 h 32 min por semana",
        sql: `SELECT causa,
       SUM(minutos_parada) AS minutos
FROM   paradas_linea
WHERE  linea = 3
  AND  planificada = FALSE
  AND  fecha >= date_trunc('week', CURRENT_DATE)
GROUP  BY causa
ORDER  BY minutos DESC;`,
        verifier: VERIFIER_DIRECT,
      },
      {
        severity: "Atención",
        title: "Scrap del turno noche por encima de los otros turnos",
        figure: "3,8 % de piezas defectuosas",
        explain:
          "El desvío se concentra en un solo producto, a partir de un cambio de lote de materia prima. Mañana y tarde no muestran el problema.",
        compare: "Prom. últimas 8 semanas del turno noche: 2,1 %",
        sql: `SELECT turno,
       ROUND(100.0 * SUM(piezas_defectuosas) / SUM(piezas_producidas), 1) AS scrap_pct
FROM   produccion_turno
WHERE  fecha >= date_trunc('month', CURRENT_DATE)
GROUP  BY turno
ORDER  BY scrap_pct DESC;`,
        verifier: VERIFIER_CALC,
      },
      {
        severity: "Oportunidad",
        title: "Cambios de formato más rápidos en el turno mañana",
        figure: "−18 min por cambio de formato",
        explain:
          "El turno mañana hace el cambio de formato en menos tiempo que los otros dos. Estandarizar su procedimiento libera horas productivas por semana.",
        compare: "Mañana: 29 min · Tarde y noche: 47 min (prom. 6 semanas)",
        sql: `SELECT turno,
       ROUND(AVG(minutos_cambio_formato), 0) AS min_promedio
FROM   cambios_formato
WHERE  fecha >= CURRENT_DATE - INTERVAL '6 weeks'
GROUP  BY turno
ORDER  BY min_promedio;`,
        verifier: VERIFIER_CALC,
      },
    ],
    chat: [
      {
        q: "¿Cuánto paró la Línea 3 esta semana y por qué?",
        a: "La Línea 3 acumuló 6 h 40 min de paradas no planificadas; el 56 % fue por falla de sellado.",
        headers: ["Causa", "Minutos", "% del total"],
        rows: [
          ["Falla de sellado", "224", "56 %"],
          ["Falta de materia prima", "96", "24 %"],
          ["Cambio de formato fuera de plan", "48", "12 %"],
          ["Otras", "32", "8 %"],
        ],
        sql: `SELECT causa, SUM(minutos_parada) AS minutos
FROM   paradas_linea
WHERE  linea = 3
  AND  planificada = FALSE
  AND  fecha >= date_trunc('week', CURRENT_DATE)
GROUP  BY causa
ORDER  BY minutos DESC;`,
      },
      {
        q: "¿Qué turno tiene más scrap este mes?",
        a: "El turno noche: 3,8 % de piezas defectuosas, casi el doble que mañana y tarde (2,0 % y 2,2 %).",
        headers: ["Turno", "Piezas", "Defectuosas", "% scrap"],
        rows: [
          ["Mañana", "15.400", "310", "2,0 %"],
          ["Tarde", "14.900", "328", "2,2 %"],
          ["Noche", "13.800", "524", "3,8 %"],
        ],
        sql: `SELECT turno,
       SUM(piezas_producidas)  AS piezas,
       SUM(piezas_defectuosas) AS defectuosas
FROM   produccion_turno
WHERE  fecha >= date_trunc('month', CURRENT_DATE)
GROUP  BY turno
ORDER  BY defectuosas DESC;`,
      },
      {
        q: "¿Qué equipos tienen el mantenimiento preventivo vencido?",
        a: "3 equipos tienen el preventivo vencido; la Prensa 2 lleva 9 días de atraso.",
        headers: ["Equipo", "Plan", "Atraso"],
        rows: [
          ["Prensa 2", "Cada 250 h", "9 días"],
          ["Selladora L3", "Cada 500 h", "5 días"],
          ["Compresor 1", "Mensual", "2 días"],
        ],
        sql: `SELECT e.nombre, m.plan, CURRENT_DATE - m.fecha_vencimiento AS dias_atraso
FROM   mantenimiento_preventivo m
JOIN   equipos e ON e.id = m.equipo_id
WHERE  m.fecha_vencimiento < CURRENT_DATE
  AND  m.realizado = FALSE
ORDER  BY dias_atraso DESC;`,
      },
    ],
  },

  agro: {
    label: "Agro & Acopio",
    scope: "Entregas, humedad/merma, stock de insumos, avance de campaña",
    icon: Sprout,
    kpis: [
      {
        label: "Actividad del día",
        value: "318 t recibidas",
        sub: "+6,1 % vs. prom. 8 semanas (300 t)",
      },
      { label: "Proyección cierre de mes", value: "3.300 t", sub: "Rango ±1 MAE: 3.165 – 3.435" },
      { label: "Alertas priorizadas", value: "3", sub: "1 crítica · 1 atención · 1 oportunidad" },
      { label: "Cifras verificadas", value: "44 / 44", sub: "100 % con respaldo en SQL" },
    ],
    chartTitle: "Toneladas recibidas por mes y proyección de cierre",
    unit: "t",
    months: MONTHS,
    hist: [3100, 2800, 3300, 4900, 7600, 11800, 9400, 6200, 4100],
    forecast: [3300, 2900, 2600],
    mae: 135,
    backtest:
      "Backtest: el valor real cayó dentro de la banda ±1 MAE en 7 de 8 meses · Error mediano: 4,1 %",
    findings: [
      {
        severity: "Crítico",
        title: "Humedad de recibo sobre la base en casi un tercio de las entregas",
        figure: "31 % de los camiones con humedad fuera de base",
        explain:
          "La merma por secado va a ser mayor a la prevista y la planta de secado trabaja al límite. Hay riesgo de demoras en la descarga.",
        compare: "Prom. últimas 6 semanas: 12 %",
        sql: `SELECT ROUND(100.0 * SUM(CASE WHEN humedad > humedad_base THEN 1 ELSE 0 END)
             / COUNT(*), 1) AS pct_fuera_de_base
FROM   recibos_camiones
WHERE  fecha >= date_trunc('week', CURRENT_DATE);`,
        verifier: VERIFIER_DIRECT,
      },
      {
        severity: "Atención",
        title: "Fungicida por debajo del stock mínimo en dos depósitos",
        figure: "2 depósitos bajo mínimo",
        explain:
          "A ritmo de las últimas 3 semanas, la cobertura es de 6 a 9 días. Con los plazos habituales de reposición, conviene pedir ahora.",
        compare: "Cobertura habitual: 24 días",
        sql: `SELECT deposito, stock_litros, stock_minimo_litros,
       ROUND(stock_litros / NULLIF(consumo_diario_prom, 0), 0) AS dias_cobertura
FROM   stock_insumos
WHERE  insumo = 'fungicida'
  AND  stock_litros < stock_minimo_litros;`,
        verifier: VERIFIER_CALC,
      },
      {
        severity: "Oportunidad",
        title: "La cosecha va adelantada respecto de campañas anteriores",
        figure: "62 % cosechado vs. 50 % de promedio",
        explain:
          "Hay una ventana para reprogramar entregas y adelantar la liquidación de lotes antes de que se junte el pico de recepción.",
        compare: "Promedio de las últimas 5 campañas a la misma fecha: 50 %",
        sql: `SELECT campania,
       ROUND(100.0 * SUM(ha_cosechadas) / SUM(ha_sembradas), 0) AS avance_pct
FROM   avance_campania
WHERE  fecha_corte <= CURRENT_DATE
  AND  campania IN (SELECT campania FROM campanias_ultimas WHERE n <= 5)
GROUP  BY campania;`,
        verifier: VERIFIER_CALC,
      },
    ],
    chat: [
      {
        q: "¿Cuántas toneladas recibimos esta semana y con qué humedad?",
        a: "Se recibieron 318 t con una humedad promedio ponderada de 13,8 %.",
        headers: ["Cultivo", "Toneladas", "Humedad prom."],
        rows: [
          ["Soja", "142", "13,1 %"],
          ["Maíz", "121", "16,4 %"],
          ["Girasol", "55", "9,8 %"],
        ],
        sql: `SELECT cultivo,
       SUM(kg_netos) / 1000.0                      AS toneladas,
       ROUND(SUM(humedad * kg_netos) / SUM(kg_netos), 1) AS humedad_prom
FROM   recibos_camiones
WHERE  fecha >= date_trunc('week', CURRENT_DATE)
GROUP  BY cultivo
ORDER  BY toneladas DESC;`,
      },
      {
        q: "¿Qué insumos están por debajo del stock mínimo?",
        a: "El fungicida está bajo mínimo en 2 depósitos; el más urgente tiene 6 días de cobertura.",
        headers: ["Insumo", "Depósito", "Stock / Mínimo", "Cobertura"],
        rows: [
          ["Fungicida", "Depósito 4", "150 L / 400 L", "6 días"],
          ["Fungicida", "Depósito 2", "380 L / 600 L", "9 días"],
          ["Coadyuvante", "Depósito 1", "220 L / 200 L", "21 días (ok)"],
        ],
        sql: `SELECT insumo, deposito, stock_litros, stock_minimo_litros,
       ROUND(stock_litros / NULLIF(consumo_diario_prom, 0), 0) AS dias_cobertura
FROM   stock_insumos
ORDER  BY dias_cobertura ASC
LIMIT  3;`,
      },
      {
        q: "¿Cómo viene el avance de cosecha por zona?",
        a: "El avance general es 62 %, 12 puntos sobre el promedio de las últimas 5 campañas a esta fecha.",
        headers: ["Zona", "Avance", "Prom. 5 campañas"],
        rows: [
          ["Zona Norte", "71 %", "58 %"],
          ["Zona Centro", "63 %", "49 %"],
          ["Zona Sur", "52 %", "43 %"],
        ],
        sql: `SELECT zona,
       ROUND(100.0 * SUM(ha_cosechadas) / SUM(ha_sembradas), 0) AS avance_pct
FROM   avance_campania
WHERE  campania = (SELECT MAX(campania) FROM avance_campania)
GROUP  BY zona
ORDER  BY avance_pct DESC;`,
      },
    ],
  },
};

const INDUSTRY_ORDER: IndustryKey[] = ["salud", "distribuidora", "industria", "agro"];

const PIPELINE: {
  time: string;
  title: string;
  icon: typeof Database;
  summary: string;
  bullets: string[];
}[] = [
  {
    time: "00:30",
    title: "Snapshot / lectura segura",
    icon: Database,
    summary:
      "Se toma una copia de solo lectura de las tablas necesarias. La base de producción no se toca ni se bloquea.",
    bullets: [
      "Usuario de base con permisos únicamente de lectura (SELECT)",
      "Snapshot versionado de la jornada, para poder reproducir cualquier cifra",
      "Si la lectura falla, la corrida se aborta y avisa; no se inventa nada",
    ],
  },
  {
    time: "00:35",
    title: "Cálculo determinista en Python",
    icon: Cpu,
    summary:
      "KPIs, comparativas contra las últimas 6–8 semanas y backtesting de la proyección se calculan en código: mismos datos de entrada, mismas cifras de salida.",
    bullets: [
      "Proyección de cierre de mes con banda ±1 MAE y backtest publicado",
      "Comparativas contra el promedio reciente, no contra impresiones",
      "0 nombres personales llegan al LLM: solo bloques agregados",
    ],
  },
  {
    time: "00:50",
    title: "Redacción con LLM local",
    icon: Bot,
    summary:
      "Un modelo de lenguaje local interpreta solamente bloques de cifras agregadas y las redacta en lenguaje operativo.",
    bullets: [
      "Corre dentro de la infraestructura privada, sin API pública",
      "No recibe tablas crudas ni datos nominados",
      "Explica lo que el código ya calculó; no calcula por su cuenta",
    ],
  },
  {
    time: "01:35",
    title: "Revisor adversario",
    icon: Eye,
    summary:
      "Un segundo modelo lee el borrador buscando contradicciones, causas inventadas y errores lógicos.",
    bullets: [
      "Cuestiona conclusiones que las cifras no sostienen",
      "Marca frases ambiguas o exageradas",
      "El redactor corrige antes de pasar a la siguiente etapa",
    ],
  },
  {
    time: "02:05",
    title: "Verificador automático de cifras",
    icon: ShieldCheck,
    summary:
      "Un verificador determinista, sin LLM, clasifica cada número del texto según de dónde sale.",
    bullets: [
      "Cada número se busca en las tablas limpias o en el cálculo mostrado",
      "Un número sin respaldo bloquea la publicación del informe",
    ],
  },
  {
    time: "02:14",
    title: "Publicación HTML + compuerta",
    icon: FileCheck2,
    summary:
      "Si todo pasa la compuerta, se publica el informe HTML y queda el registro de auditoría. Listo para las 7 AM.",
    bullets: [
      "Registro de auditoría por corrida: qué se calculó y qué se verificó",
      "Compuerta anti-regresión antes de cada actualización del sistema",
      "Si algo falla, no se publica un informe dudoso: se avisa",
    ],
  },
];

const VERIFIER_CLASSES = [
  "Dato directo",
  "Cálculo mostrado",
  "Predicción",
  "Redondeo",
  "Sin respaldo",
];

const SEVERITY_STYLE: Record<Severity, string> = {
  Crítico: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/35",
  Atención: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/35",
  Oportunidad: "bg-glow/15 text-primary dark:text-glow border-glow/40",
};

const GUARANTEES = [
  {
    icon: Cpu,
    title: "El código calcula, el modelo redacta",
    text: "Todas las cifras salen de consultas y cálculos deterministas. El LLM solo pone en palabras lo que el código ya resolvió, y un verificador revisa cada número antes de publicar.",
  },
  {
    icon: Lock,
    title: "Cero datos nominados al LLM",
    text: "Al modelo solo llegan bloques de cifras agregadas. Nombres, documentos y datos personales se quedan en tu base, nunca viajan al modelo.",
  },
  {
    icon: ShieldCheck,
    title: "Compuerta anti-regresión",
    text: "Antes de cada actualización corre una batería de 64 preguntas reales y más de 500 tests. Si algo empeora, la versión nueva no entra.",
  },
  {
    icon: Server,
    title: "Infraestructura privada flexible",
    text: "Servidor privado dedicado administrado por TensorLabs con acceso VPN cifrado, o desplegado en el propio servidor/equipo de tu empresa si lo preferís. Sin APIs públicas, sin nubes abiertas y sin costo variable por token.",
  },
];

const ROADMAP = [
  {
    step: "01",
    title: "Auditoría",
    time: "1–2 semanas",
    text: "Revisamos tu base SQL o ERP, definimos qué preguntas importan y qué cifras tiene que vigilar el sistema cada noche.",
  },
  {
    step: "02",
    title: "Piloto",
    time: "3–6 semanas",
    text: "Conectamos en solo lectura, armamos el chat Text-to-SQL y la corrida nocturna, y los ajustamos con tu equipo hasta que el informe de las 7 AM sirva de verdad.",
  },
  {
    step: "03",
    title: "Abono mensual",
    time: "Data Lead fraccional",
    text: "Seguimos cuidando el sistema: nuevas preguntas, nuevas tablas, monitoreo de calidad y mejoras sin que tengas que armar un equipo de datos.",
  },
];

const WHATSAPP_URL = `https://wa.me/5493584241371?text=${encodeURIComponent(
  "Hola Lucas, probé el modelo interactivo del Analista Nocturno en TensorLabs y me gustaría evaluarlo en nuestra base de datos.",
)}`;

const fmt = (n: number) => n.toLocaleString("es-AR");

/* ───────────────────────── Componentes ───────────────────────── */

function ForecastChart({ data }: { data: Industry }) {
  const [hover, setHover] = useState<number | null>(null);

  const W = 640;
  const H = 250;
  const padL = 52;
  const padR = 16;
  const padT = 14;
  const padB = 30;
  const nHist = data.hist.length;
  const all = [...data.hist, ...data.forecast];
  const n = all.length;

  const rawMin = Math.min(...data.hist, ...data.forecast.map((v) => v - data.mae));
  const rawMax = Math.max(...data.hist, ...data.forecast.map((v) => v + data.mae));
  const span = rawMax - rawMin;
  const yMin = rawMin - span * 0.06;
  const yMax = rawMax + span * 0.06;

  const x = (i: number) => padL + (i * (W - padL - padR)) / (n - 1);
  const y = (v: number) => padT + (1 - (v - yMin) / (yMax - yMin)) * (H - padT - padB);

  const histPath = data.hist.map((v, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(v)}`).join(" ");
  const fcPath =
    `M${x(nHist - 1)},${y(data.hist[nHist - 1])} ` +
    data.forecast.map((v, j) => `L${x(nHist + j)},${y(v)}`).join(" ");
  const bandPath =
    data.forecast
      .map((v, j) => `${j === 0 ? "M" : "L"}${x(nHist + j)},${y(v + data.mae)}`)
      .join(" ") +
    " " +
    [...data.forecast]
      .map((v, j) => ({ v, j }))
      .reverse()
      .map(({ v, j }) => `L${x(nHist + j)},${y(v - data.mae)}`)
      .join(" ") +
    " Z";

  const ticks = [0, 1, 2, 3].map((k) => yMin + ((yMax - yMin) * k) / 3);

  const idx = hover ?? nHist;
  const isForecast = idx >= nHist;
  const val = all[idx];
  const label = data.months[idx];

  return (
    <div className="rounded-xl border border-border/70 bg-background/85 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div>
          <div className="label-tag">{data.chartTitle}</div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[11px] font-mono-data text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-0.5 w-4 inline-block"
                style={{ background: "var(--foreground)" }}
              />
              Histórico
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-0 w-4 inline-block border-t-2 border-dashed"
                style={{ borderColor: "var(--glow)" }}
              />
              Proyección
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-4 inline-block rounded-sm"
                style={{ background: "var(--glow)", opacity: 0.25 }}
              />
              Banda ±1 MAE
            </span>
          </div>
        </div>
        <div className="text-right font-mono-data text-xs min-w-[150px]">
          <div className="text-muted-foreground">
            {label} · {isForecast ? "proyección" : "real"}
          </div>
          <div className="font-display text-lg font-bold text-foreground">
            {fmt(val)}{" "}
            <span className="text-xs font-normal text-muted-foreground">{data.unit}</span>
          </div>
          {isForecast && (
            <div className="text-[11px] text-primary dark:text-glow">
              {fmt(val - data.mae)} – {fmt(val + data.mae)}
            </div>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        role="img"
        aria-label={`Gráfico de ${data.chartTitle}`}
        onMouseLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={padL}
              x2={W - padR}
              y1={y(t)}
              y2={y(t)}
              stroke="var(--border)"
              strokeDasharray="3 3"
            />
            <text
              x={padL - 6}
              y={y(t) + 3}
              textAnchor="end"
              fill="var(--muted-foreground)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              {fmt(Math.round(t / 10) * 10)}
            </text>
          </g>
        ))}

        <path d={bandPath} fill="var(--glow)" fillOpacity="0.2" />
        <path d={histPath} fill="none" stroke="var(--foreground)" strokeWidth="2" />
        <path d={fcPath} fill="none" stroke="var(--glow)" strokeWidth="2.4" strokeDasharray="6 4" />

        {all.map((v, i) => (
          <circle
            key={i}
            cx={x(i)}
            cy={y(v)}
            r={hover === i || (hover === null && i === nHist) ? 5 : 3}
            fill={i >= nHist ? "var(--glow)" : "var(--foreground)"}
            stroke="var(--background)"
            strokeWidth="1.5"
          />
        ))}

        {hover !== null && (
          <line
            x1={x(hover)}
            x2={x(hover)}
            y1={padT}
            y2={H - padB}
            stroke="var(--muted-foreground)"
            strokeOpacity="0.5"
            strokeDasharray="2 3"
          />
        )}

        {data.months.map((m, i) => (
          <text
            key={m}
            x={x(i)}
            y={H - 10}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            {m}
          </text>
        ))}

        {all.map((_, i) => (
          <rect
            key={`h${i}`}
            x={x(i) - (W - padL - padR) / (n - 1) / 2}
            y={padT}
            width={(W - padL - padR) / (n - 1)}
            height={H - padT - padB}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
            onClick={() => setHover(i)}
          />
        ))}
      </svg>

      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
        <CheckCircle2 className="inline h-3.5 w-3.5 mr-1 -mt-0.5 text-primary dark:text-glow" />
        {data.backtest}
        <span className="block mt-0.5 font-mono-data text-[11px]">
          * Meses proyectados. Pasá el mouse o tocá un punto para ver el valor.
        </span>
      </p>
    </div>
  );
}

function FindingCard({
  finding,
  rank,
  fid,
  sqlOpen,
  onToggleSql,
  feedback,
  onFeedback,
}: {
  finding: Finding;
  rank: number;
  fid: string;
  sqlOpen: boolean;
  onToggleSql: () => void;
  feedback: "si" | "no" | undefined;
  onFeedback: (v: "si" | "no") => void;
}) {
  return (
    <div className="glass rounded-xl p-5">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="data-tick">#{rank}</span>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-mono-data font-semibold border ${SEVERITY_STYLE[finding.severity]}`}
        >
          {finding.severity.toUpperCase()}
        </span>
      </div>
      <h4 className="font-display text-base md:text-lg font-semibold leading-snug">
        {finding.title}
      </h4>
      <div className="mt-1.5 font-mono-data text-sm text-primary dark:text-glow font-medium">
        {finding.figure}
      </div>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{finding.explain}</p>
      <div className="mt-2 text-xs font-mono-data text-muted-foreground">↳ {finding.compare}</div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/60">
        <button
          type="button"
          onClick={onToggleSql}
          aria-expanded={sqlOpen}
          aria-controls={`sql-${fid}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary dark:text-glow hover:underline"
        >
          <Code2 className="h-3.5 w-3.5" />
          Ver SQL y verificación
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${sqlOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">¿Fue útil?</span>
          <button
            type="button"
            onClick={() => onFeedback("si")}
            aria-pressed={feedback === "si"}
            className={[
              "inline-flex items-center gap-1 px-2.5 py-1 rounded-md border transition",
              feedback === "si"
                ? "bg-foreground text-background border-foreground"
                : "border-border/70 text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            <ThumbsUp className="h-3 w-3" /> Sí
          </button>
          <button
            type="button"
            onClick={() => onFeedback("no")}
            aria-pressed={feedback === "no"}
            className={[
              "inline-flex items-center gap-1 px-2.5 py-1 rounded-md border transition",
              feedback === "no"
                ? "bg-foreground text-background border-foreground"
                : "border-border/70 text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            <ThumbsDown className="h-3 w-3" /> No
          </button>
        </div>
      </div>

      {feedback && (
        <div className="mt-2 text-[11px] font-mono-data text-primary dark:text-glow" role="status">
          ✓ Registrado para priorizar próximas corridas
        </div>
      )}

      {sqlOpen && (
        <div id={`sql-${fid}`} className="mt-3 space-y-2">
          <pre className="rounded-lg border border-border/70 bg-background/90 p-3 text-[11.5px] leading-relaxed font-mono-data text-foreground overflow-x-auto">
            <code>{finding.sql}</code>
          </pre>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-data">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-glow/15 text-primary dark:text-glow border border-glow/30">
              <ShieldCheck className="h-3 w-3" /> Verificador determinista
            </span>
            <span className="text-muted-foreground">{finding.verifier}</span>
          </div>
          <div className="text-[11px] font-mono-data text-muted-foreground">
            Consulta de solo lectura · sin escritura sobre producción
          </div>
        </div>
      )}
    </div>
  );
}

function ReportTab({
  industry,
  data,
  openSql,
  toggleSql,
  feedback,
  setFeedback,
}: {
  industry: IndustryKey;
  data: Industry;
  openSql: Record<string, boolean>;
  toggleSql: (k: string) => void;
  feedback: Record<string, "si" | "no">;
  setFeedback: (k: string, v: "si" | "no") => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {data.kpis.map((k) => (
          <div key={k.label} className="glass rounded-xl p-4">
            <div className="label-tag mb-1.5">{k.label}</div>
            <div className="font-display text-xl md:text-2xl font-bold leading-tight">
              {k.value}
            </div>
            <div className="font-mono-data text-[11px] text-muted-foreground mt-1 leading-snug">
              {k.sub}
            </div>
          </div>
        ))}
      </div>

      <ForecastChart key={industry} data={data} />

      <div>
        <div className="label-tag mb-3">— 3 hallazgos priorizados de la mañana</div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {data.findings.map((f, i) => {
            const fid = `${industry}-${i}`;
            return (
              <FindingCard
                key={fid}
                finding={f}
                rank={i + 1}
                fid={fid}
                sqlOpen={!!openSql[fid]}
                onToggleSql={() => toggleSql(fid)}
                feedback={feedback[fid]}
                onFeedback={(v) => setFeedback(fid, v)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ChatTab({ data }: { data: Industry }) {
  const [sel, setSel] = useState<number | null>(null);
  const [showSql, setShowSql] = useState(false);
  const item = sel !== null ? data.chat[sel] : null;

  return (
    <div className="grid grid-cols-12 gap-5">
      <div className="col-span-12 lg:col-span-4 space-y-3">
        <div className="label-tag">— Preguntas de ejemplo</div>
        <p className="text-xs text-muted-foreground">
          Tocá una pregunta: así consulta tu equipo la base en lenguaje natural.
        </p>
        <div className="flex flex-col gap-2">
          {data.chat.map((c, i) => (
            <button
              key={c.q}
              type="button"
              onClick={() => {
                setSel(i);
                setShowSql(false);
              }}
              className={[
                "text-left text-sm rounded-lg border px-3.5 py-3 transition flex items-start gap-2",
                sel === i
                  ? "border-glow/60 bg-glow/10 text-foreground"
                  : "border-border/70 text-muted-foreground hover:text-foreground hover:border-glow/40",
              ].join(" ")}
            >
              <MessageSquare className="h-4 w-4 shrink-0 mt-0.5 text-primary dark:text-glow" />
              <span>{c.q}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="col-span-12 lg:col-span-8 rounded-xl border border-border/70 bg-background/85 p-4 md:p-5 min-h-[320px]">
        {!item ? (
          <div className="h-full min-h-[280px] grid place-items-center text-center text-sm text-muted-foreground">
            <div className="max-w-xs space-y-2">
              <Bot className="h-6 w-6 mx-auto text-primary dark:text-glow" />
              <p>Elegí una pregunta a la izquierda para ver la respuesta verificada.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-end">
              <div className="max-w-[90%] rounded-2xl rounded-br-sm bg-foreground text-background px-4 py-2.5 text-sm">
                {item.q}
              </div>
            </div>

            <div className="flex gap-2.5">
              <div className="h-7 w-7 shrink-0 rounded-full bg-accent/70 border border-border/70 grid place-items-center">
                <Bot className="h-3.5 w-3.5 text-primary dark:text-glow" />
              </div>
              <div className="flex-1 space-y-3 min-w-0">
                <div className="rounded-2xl rounded-tl-sm glass px-4 py-3 text-sm leading-relaxed">
                  {item.a}
                </div>

                <div className="overflow-x-auto rounded-lg border border-border/70">
                  <table className="w-full text-xs">
                    <thead className="bg-muted/60">
                      <tr>
                        {item.headers.map((h) => (
                          <th
                            key={h}
                            className="text-left font-mono-data font-semibold text-muted-foreground px-3 py-2 whitespace-nowrap"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {item.rows.map((r, ri) => (
                        <tr key={ri} className="border-t border-border/60">
                          {r.map((cell, ci) => (
                            <td
                              key={ci}
                              className={[
                                "px-3 py-2 whitespace-nowrap",
                                ci === 0 ? "font-medium" : "font-mono-data text-muted-foreground",
                              ].join(" ")}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-data">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-glow/15 text-primary dark:text-glow border border-glow/30">
                    <CheckCircle2 className="h-3 w-3" /> Cifra verificada en SQL
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-glow/15 text-primary dark:text-glow border border-glow/30">
                    <Lock className="h-3 w-3" /> 0 datos a APIs públicas
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSql((s) => !s)}
                    aria-expanded={showSql}
                    className="inline-flex items-center gap-1 text-xs font-sans font-medium text-primary dark:text-glow hover:underline ml-1"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    SQL de solo lectura
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${showSql ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>

                {showSql && (
                  <pre className="rounded-lg border border-border/70 bg-background/90 p-3 text-[11.5px] leading-relaxed font-mono-data text-foreground overflow-x-auto">
                    <code>{item.sql}</code>
                  </pre>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function NightRunTab() {
  const [step, setStep] = useState(0);
  const cur = PIPELINE[step];

  return (
    <div className="grid grid-cols-12 gap-5">
      <ol className="col-span-12 lg:col-span-5 space-y-2">
        {PIPELINE.map((p, i) => (
          <li key={p.time}>
            <button
              type="button"
              onClick={() => setStep(i)}
              aria-current={step === i ? "step" : undefined}
              className={[
                "w-full text-left rounded-lg border px-3.5 py-3 flex items-center gap-3 transition",
                step === i ? "border-glow/60 bg-glow/10" : "border-border/70 hover:border-glow/40",
              ].join(" ")}
            >
              <span
                className={[
                  "h-8 w-8 shrink-0 rounded-full border grid place-items-center",
                  i <= step
                    ? "border-glow/60 bg-glow/15 text-primary dark:text-glow"
                    : "border-border/70 text-muted-foreground",
                ].join(" ")}
              >
                <p.icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono-data text-xs text-primary dark:text-glow font-semibold">
                  {p.time}
                </span>
                <span className="block text-sm font-medium leading-snug">{p.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="col-span-12 lg:col-span-7 rounded-xl border border-border/70 bg-background/85 p-5 md:p-6">
        <div className="flex items-center gap-2 mb-2">
          <cur.icon className="h-5 w-5 text-primary dark:text-glow" />
          <span className="font-mono-data text-xs text-primary dark:text-glow font-semibold">
            {cur.time} · Etapa {step + 1} de {PIPELINE.length}
          </span>
        </div>
        <h4 className="font-display text-xl font-semibold">{cur.title}</h4>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{cur.summary}</p>

        <ul className="mt-4 space-y-2">
          {cur.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-foreground/90">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-primary dark:text-glow" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {step === 4 && (
          <div className="mt-5 pt-4 border-t border-border/60">
            <div className="label-tag mb-2">Cada número del texto se clasifica como</div>
            <div className="flex flex-wrap gap-2">
              {VERIFIER_CLASSES.map((c) => (
                <span
                  key={c}
                  className={[
                    "px-2.5 py-1 rounded-md text-[11px] font-mono-data border",
                    c === "Sin respaldo"
                      ? "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30"
                      : "bg-glow/10 text-primary dark:text-glow border-glow/30",
                  ].join(" ")}
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Si aparece un número «sin respaldo», el informe no se publica.
            </p>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-border/60">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="h-8 px-3 rounded-md border border-border text-xs font-medium disabled:opacity-40 hover:bg-accent/40 transition"
          >
            ← Anterior
          </button>
          <div className="flex items-center gap-1.5" aria-hidden>
            {PIPELINE.map((p, i) => (
              <span
                key={p.time}
                className={`h-1.5 rounded-full transition-all ${
                  i === step ? "w-5 bg-glow" : i < step ? "w-1.5 bg-glow/60" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(PIPELINE.length - 1, s + 1))}
            disabled={step === PIPELINE.length - 1}
            className="h-8 px-3 rounded-md bg-foreground text-background text-xs font-medium disabled:opacity-40 hover:opacity-90 transition"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Página ───────────────────────── */

const TABS: { key: TabKey; label: string }[] = [
  { key: "informe", label: "Informe 07:00 AM" },
  { key: "chat", label: "Chat de día · Text-to-SQL" },
  { key: "corrida", label: "Corrida nocturna · Auditoría" },
];

function AnalistaNocturno() {
  const [industry, setIndustry] = useState<IndustryKey>("salud");
  const [tab, setTab] = useState<TabKey>("informe");
  const [openSql, setOpenSql] = useState<Record<string, boolean>>({});
  const [feedback, setFeedbackState] = useState<Record<string, "si" | "no">>({});

  const data = INDUSTRIES[industry];

  return (
    <div className="min-h-screen bg-atmosphere">
      <Header />

      {/* Hero */}
      <section className="border-b border-border/70 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full glass-strong text-xs font-mono-data mb-5">
            <span className="pulse-dot" />
            <span className="text-primary dark:text-glow font-semibold">
              SERVICIO ESTRELLA · IA PRIVADA · MULTI-INDUSTRIA
            </span>
          </div>

          <div className="grid grid-cols-12 gap-8 items-end">
            <div className="col-span-12 lg:col-span-8">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.06] font-bold">
                Tu base de datos auditada cada noche,{" "}
                <span className="italic font-bold text-glow-green">
                  con informe verificado a las 7 AM.
                </span>
              </h1>
              <p className="mt-4 text-[15px] md:text-base text-muted-foreground max-w-3xl leading-relaxed">
                Nos conectamos en <strong className="text-foreground">solo lectura</strong> a tu
                base SQL o ERP. De día, tu equipo consulta los datos en lenguaje natural. De noche,
                el sistema audita la jornada, proyecta el cierre mensual y verifica cifra por cifra
                antes de publicar. Todo sobre infraestructura privada dedicada y sin APIs públicas.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-wrap gap-2.5 lg:justify-end">
              <Link
                to="/contacto"
                hash="consulta"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                Evaluar en mi base de datos <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#modelo-vivo"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-primary/40 glass text-sm font-medium text-primary dark:text-glow hover:bg-accent/50 transition"
              >
                <Moon className="h-4 w-4" />
                Probar el modelo interactivo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Módulo 1: Modelo interactivo */}
      <section id="modelo-vivo" className="scroll-mt-20 py-12 md:py-16 border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="max-w-3xl mb-6">
            <div className="label-tag mb-1">— Módulo 1 · Así funciona, en vivo</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              Simulador en vivo: elegí tu industria y recorré el portal
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Es el mismo sistema para cualquier empresa con una base SQL o un ERP. Cambiá de
              industria y mirá cómo se adaptan el informe, el chat y la proyección.
            </p>
          </div>

          {/* Selector de industria */}
          <div
            role="tablist"
            aria-label="Industria"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5"
          >
            {INDUSTRY_ORDER.map((k) => {
              const ind = INDUSTRIES[k];
              const active = industry === k;
              return (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIndustry(k)}
                  className={[
                    "text-left rounded-xl border p-4 transition flex items-start gap-3",
                    active
                      ? "glass-strong border-glow/60 bg-glow/5"
                      : "glass border-border/70 hover:border-glow/40",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "h-9 w-9 shrink-0 rounded-lg border grid place-items-center",
                      active
                        ? "bg-glow/15 border-glow/50 text-primary dark:text-glow"
                        : "bg-accent/70 border-border/70 text-muted-foreground",
                    ].join(" ")}
                  >
                    <ind.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[15px] font-semibold leading-snug">
                      {ind.label}
                    </span>
                    <span className="block mt-0.5 text-[11.5px] text-muted-foreground leading-snug">
                      {ind.scope}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Marco de la app */}
          <div className="glass-strong rounded-2xl overflow-hidden">
            {/* Chrome del navegador */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 border-b border-border/70 bg-muted/40">
              <div className="flex items-center gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-background/80 border border-border/70 text-[11px] font-mono-data text-muted-foreground">
                <Lock className="h-3 w-3 text-primary dark:text-glow" />
                portal-interno.privado
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono-data text-muted-foreground">
                <span>Última corrida: 02:14 AM</span>
                <span>·</span>
                <span>0 errores</span>
                <span>·</span>
                <span>Cifras respaldadas: 100 %</span>
                <span>·</span>
                <span className="text-primary dark:text-glow font-medium">0 PII al modelo</span>
              </div>
            </div>

            {/* Tabs internas */}
            <div
              role="tablist"
              aria-label="Vistas del portal"
              className="flex flex-wrap gap-1 px-3 pt-3 border-b border-border/70"
            >
              {TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.key}
                  onClick={() => setTab(t.key)}
                  className={[
                    "px-3.5 py-2 rounded-t-md text-xs sm:text-sm font-medium whitespace-nowrap border border-b-0 transition",
                    tab === t.key
                      ? "bg-background/90 border-border/70 text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  ].join(" ")}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-4 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2 text-sm">
                  <data.icon className="h-4 w-4 text-primary dark:text-glow" />
                  <span className="font-display font-semibold">{data.label}</span>
                </div>
                <span className="data-tick">DATOS ILUSTRATIVOS · SOLO DEMOSTRACIÓN</span>
              </div>

              {tab === "informe" && (
                <ReportTab
                  industry={industry}
                  data={data}
                  openSql={openSql}
                  toggleSql={(k) => setOpenSql((s) => ({ ...s, [k]: !s[k] }))}
                  feedback={feedback}
                  setFeedback={(k, v) => setFeedbackState((s) => ({ ...s, [k]: v }))}
                />
              )}
              {tab === "chat" && <ChatTab key={industry} data={data} />}
              {tab === "corrida" && <NightRunTab />}
            </div>
          </div>
        </div>
      </section>

      {/* Módulo 2: Garantías */}
      <section className="py-12 md:py-16 border-b border-border/70 bg-card/25">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="max-w-3xl mb-8">
            <div className="label-tag mb-1">— Módulo 2 · Ingeniería y privacidad</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              Por qué podés confiar en el número que aparece a las 7 AM
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {GUARANTEES.map((g) => (
              <div key={g.title} className="glass-strong rounded-xl p-6 flex flex-col gap-3">
                <div className="h-10 w-10 rounded-lg bg-accent/70 border border-border/70 grid place-items-center">
                  <g.icon className="h-5 w-5 text-primary dark:text-glow" />
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug">{g.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Módulo 3: Caso real */}
      <section className="py-12 md:py-16 border-b border-border/70">
        <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-12 gap-6 items-stretch">
          <div className="col-span-12 lg:col-span-7 glass-strong rounded-2xl p-6 md:p-8 space-y-4">
            <div>
              <div className="label-tag mb-1">
                — Módulo 3 · Caso real en producción · Anonimizado
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                Funcionando todos los días en un centro de salud y rehabilitación
              </h2>
            </div>
            <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
              Validamos esta arquitectura en uno de los entornos más exigentes: salud, con datos
              personales sensibles y facturación a obras sociales que no admite errores de cifras.
              Si pasa los requisitos de privacidad y rigor de facturación del sector salud, se
              adapta sin cambios de fondo a cualquier operación con ERP o base SQL: distribuidoras,
              plantas, agro, comercio o servicios.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["En producción", "Datos anonimizados", "Sin nombres ni montos"].map((b) => (
                <span
                  key={b}
                  className="px-2.5 py-1 rounded-md glass text-[11px] font-mono-data text-foreground"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 glass rounded-2xl p-6 md:p-8">
            <div className="label-tag mb-4">Qué hace en esa operación</div>
            <ul className="space-y-3">
              {[
                "Chat interno Text-to-SQL para el equipo administrativo",
                "Corrida nocturna diaria con informe listo a primera hora",
                "Agenda de profesionales, asistencias y facturación a obras sociales",
                "Cero datos nominados hacia el modelo de lenguaje",
                "Infraestructura privada, sin APIs públicas",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-primary dark:text-glow" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Módulo 4: Cómo arrancamos + CTA */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="max-w-3xl mb-8">
            <div className="label-tag mb-1">— Módulo 4 · Cómo arrancamos</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              De la auditoría al informe de las 7 AM, en tres pasos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ROADMAP.map((r) => (
              <div key={r.step} className="glass-strong rounded-xl p-6 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-data text-xs text-primary dark:text-glow font-semibold">
                    PASO {r.step}
                  </span>
                  <span className="text-[11px] font-mono-data text-muted-foreground">{r.time}</span>
                </div>
                <h3 className="font-display text-xl font-semibold">{r.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 glass-strong rounded-2xl p-6 md:p-8 border border-glow/35 bg-glow/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="label-tag mb-1 text-primary dark:text-glow">
                ¿Querés verlo con tus propios datos?
              </div>
              <div className="font-display text-2xl font-semibold">
                Evaluamos tu base SQL o ERP y te decimos qué se puede auditar
              </div>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Infraestructura privada dedicada: servidor administrado por TensorLabs con acceso
                VPN cifrado, o desplegado en tu propio servidor si lo preferís. Sin APIs públicas ni
                costo variable por token.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to="/contacto"
                hash="consulta"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-md bg-foreground text-background text-sm font-medium hover:opacity-90 transition"
              >
                Evaluar en mi base de datos <ArrowUpRight className="h-4 w-4" />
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

      <Footer />
    </div>
  );
}
