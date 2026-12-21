import { useId, useState } from "react";
import type { GoldChart } from "@/lib/datalake/types";
import { formatNumber } from "@/lib/datalake/format";

const W = 640;
const H = 280;
const PAD = { top: 16, right: 16, bottom: 44, left: 56 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

function niceMax(max: number): number {
  if (max <= 0) return 1;
  const exp = Math.pow(10, Math.floor(Math.log10(max)));
  const f = max / exp;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return nice * exp;
}

function compact(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return `${formatNumber(n / 1_000_000)} M`;
  if (abs >= 10_000) return `${formatNumber(n / 1_000)} k`;
  return formatNumber(n);
}

function clip(label: string, max: number): string {
  return label.length > max ? `${label.slice(0, max - 1)}…` : label;
}

/**
 * Dependency-free, theme-aware SVG chart (bar / line / area). Uses a fixed viewBox that
 * scales with its container, so there is no measurement step and no hydration mismatch.
 */
export function SvgChart({ chart }: { chart: GoldChart }) {
  const gradId = useId().replace(/:/g, "");
  const [active, setActive] = useState<number | null>(null);
  const data = chart.data;
  const n = data.length;

  if (n === 0) {
    return (
      <div className="h-[220px] grid place-items-center text-sm text-muted-foreground">
        Sin datos para graficar.
      </div>
    );
  }

  const values = data.map((d) => d.y);
  const yMax = niceMax(Math.max(...values, 0));
  const yMin = Math.min(...values, 0) < 0 ? -niceMax(Math.abs(Math.min(...values))) : 0;
  const range = yMax - yMin || 1;
  const isBar = chart.type === "bar";

  const xAt = (i: number) =>
    isBar
      ? PAD.left + (PLOT_W / n) * (i + 0.5)
      : PAD.left + (n === 1 ? PLOT_W / 2 : (PLOT_W / (n - 1)) * i);
  const yAt = (v: number) => PAD.top + PLOT_H - ((v - yMin) / range) * PLOT_H;
  const baseY = yAt(Math.max(yMin, 0));

  const ticks = Array.from({ length: 5 }, (_, i) => yMin + (range / 4) * i);
  const labelEvery = Math.max(1, Math.ceil(n / 8));
  const barW = Math.min(46, (PLOT_W / n) * 0.62);

  const linePath = data.map((d, i) => `${i === 0 ? "M" : "L"}${xAt(i)},${yAt(d.y)}`).join(" ");
  const areaPath = `${linePath} L${xAt(n - 1)},${baseY} L${xAt(0)},${baseY} Z`;

  const handleMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0) return;
    const px = ((e.clientX - rect.left) / rect.width) * W;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < n; i++) {
      const d = Math.abs(xAt(i) - px);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    setActive(best);
  };

  const activePoint = active !== null ? data[active] : null;
  const tipLeft = active !== null ? (xAt(active) / W) * 100 : 0;
  const tipTop = activePoint ? (yAt(activePoint.y) / H) * 100 : 0;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto touch-pan-y select-none"
        role="img"
        aria-label={`${chart.title}. ${n} puntos de datos.`}
        onPointerMove={handleMove}
        onPointerDown={handleMove}
        onPointerLeave={() => setActive(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Grid + Y axis */}
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yAt(t)}
              y2={yAt(t)}
              stroke="var(--border)"
              strokeDasharray={t === 0 ? undefined : "3 4"}
              strokeWidth={1}
            />
            <text
              x={PAD.left - 8}
              y={yAt(t) + 3.5}
              textAnchor="end"
              fontSize={10}
              fill="var(--muted-foreground)"
              fontFamily="var(--font-mono)"
            >
              {compact(t)}
            </text>
          </g>
        ))}

        {/* Series */}
        {isBar &&
          data.map((d, i) => {
            const y = yAt(d.y);
            const top = Math.min(y, baseY);
            return (
              <rect
                key={i}
                x={xAt(i) - barW / 2}
                y={top}
                width={barW}
                height={Math.max(1, Math.abs(baseY - y))}
                rx={3}
                fill="var(--primary)"
                opacity={active === null || active === i ? 0.95 : 0.4}
                className="transition-opacity"
              />
            );
          })}

        {chart.type === "area" && <path d={areaPath} fill={`url(#${gradId})`} />}
        {!isBar && (
          <path
            d={linePath}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={2.25}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}
        {!isBar &&
          n <= 40 &&
          data.map((d, i) => (
            <circle
              key={i}
              cx={xAt(i)}
              cy={yAt(d.y)}
              r={active === i ? 5 : 2.75}
              fill="var(--card)"
              stroke="var(--primary)"
              strokeWidth={2}
            />
          ))}

        {/* Hover guide */}
        {active !== null && (
          <line
            x1={xAt(active)}
            x2={xAt(active)}
            y1={PAD.top}
            y2={PAD.top + PLOT_H}
            stroke="var(--primary)"
            strokeOpacity={0.4}
            strokeDasharray="4 4"
          />
        )}

        {/* X labels */}
        {data.map((d, i) =>
          i % labelEvery === 0 ? (
            <text
              key={i}
              x={xAt(i)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize={10}
              fill="var(--muted-foreground)"
              fontFamily="var(--font-mono)"
            >
              {clip(d.x, n > 8 ? 7 : 12)}
            </text>
          ) : null,
        )}
      </svg>

      {activePoint && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md border border-border bg-popover px-2.5 py-1.5 shadow-lg"
          style={{
            left: `${Math.min(88, Math.max(12, tipLeft))}%`,
            top: `calc(${tipTop}% - 10px)`,
          }}
        >
          <div className="text-[10px] font-mono-data text-muted-foreground whitespace-nowrap">
            {activePoint.x}
          </div>
          <div className="text-[13px] font-display font-semibold text-foreground whitespace-nowrap">
            {formatNumber(activePoint.y)}{" "}
            <span className="text-[10px] font-mono-data font-normal text-muted-foreground">
              {chart.y_label}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
