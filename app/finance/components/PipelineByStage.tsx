"use client";

import { useEffect, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { CHART } from "@/lib/finance/chartTokens";
import type { computePipelineByStage } from "@/lib/finance/notion/aggregate";

type Stages = ReturnType<typeof computePipelineByStage>;

function StageTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{ background: CHART.tooltipBg, border: `1px solid ${CHART.tooltipBorder}` }}
      className="rounded-lg px-3 py-2"
    >
      <p className="font-pixel text-[8px] tracking-[0.1em] text-muted uppercase mb-1">{label}</p>
      <p className="font-sans text-[12px] text-white">{payload[0].value}</p>
    </div>
  );
}

// Six stage names at 12 px do not fit side by side on a phone: below 640 px they are set
// at an angle (the desktop chart is unchanged apart from the larger type).
function useIsPhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639.98px)");
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return phone;
}

export function PipelineByStage({ stages }: { stages: Stages }) {
  const phone = useIsPhone();
  if (stages.length === 0) {
    return <p className="font-sans text-[13px] text-muted">No pipeline entries yet.</p>;
  }
  return (
    <div className="bg-card border border-line rounded-xl p-3 sm:p-5">
      <ResponsiveContainer width="100%" height={phone ? 236 : 220}>
        <BarChart data={stages} margin={{ left: phone ? 24 : 0, right: 8, top: 8 }}>
          <CartesianGrid stroke={CHART.grid} vertical={false} />
          <XAxis
            dataKey="stage"
            tick={{ fill: CHART.text, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            interval={0}
            {...(phone ? { angle: -40, textAnchor: "end" as const, height: 64 } : {})}
          />
          <YAxis hide allowDecimals={false} />
          <Tooltip content={<StageTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="count" fill={CHART.accent} radius={[4, 4, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
