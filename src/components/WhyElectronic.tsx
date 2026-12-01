import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useReveal } from "../hooks/useReveal";

// Illustrative comparison scores (0–10). For the first three, lower is better.
const data = [
  { metric: "Processing Time", traditional: 10, electronic: 3 },
  { metric: "Error Rate", traditional: 8, electronic: 2 },
  { metric: "Cost Per Invoice", traditional: 9, electronic: 2 },
  { metric: "Payment Speed", traditional: 5, electronic: 8 },
  { metric: "Compliance Readiness", traditional: 4, electronic: 9 },
];

const TRADITIONAL = "#94a3b8"; // slate-400 – recessive baseline
const ELECTRONIC = "#2450d8"; // royal-600 – brand highlight

type TipProps = {
  active?: boolean;
  label?: string;
  payload?: { dataKey: string; name: string; value: number; color: string }[];
};

function ChartTooltip({ active, payload, label }: TipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-xl shadow-navy-900/10">
      <p className="mb-1.5 font-semibold text-navy-900">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="flex items-center gap-2 text-slate-600">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: p.color }} />
          {p.name}: <span className="font-semibold text-navy-900">{p.value}/10</span>
        </p>
      ))}
    </div>
  );
}

function WhyElectronic() {
  const head = useReveal<HTMLDivElement>();
  const card = useReveal<HTMLDivElement>(0.25);

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-28" aria-labelledby="why-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={head.ref}
          className={`mx-auto max-w-6xl text-center transition-all duration-700 ease-out ${head.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            The business case
          </span>
          <h2 id="why-heading" className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:whitespace-nowrap lg:text-[2rem] xl:text-4xl">
            Why Businesses Are Moving to{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Electronic Invoicing
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Electronic invoicing improves operational efficiency, reduces manual processes, and
            accelerates financial workflows.
          </p>
        </div>

        <div
          ref={card.ref}
          className={`mt-12 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-royal-600/5 transition-all duration-700 ease-out sm:p-8 ${card.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-base font-bold text-navy-900">Traditional vs electronic invoices</h3>
            <p className="text-xs text-slate-500">
              Illustrative score out of 10 · lower is better for time, errors and cost
            </p>
          </div>

          <div className="h-[420px] w-full sm:h-[460px]" role="img" aria-label="Bar chart comparing traditional and electronic invoicing across five measures">
            {card.visible && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ top: 4, right: 36, bottom: 4, left: 0 }} barGap={2} barCategoryGap="26%">
                  <CartesianGrid horizontal={false} stroke="#e2e8f0" strokeDasharray="3 4" />
                  <XAxis type="number" domain={[0, 10]} ticks={[0, 2, 4, 6, 8, 10]} tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="metric" width={112} tick={{ fill: "#0a1a44", fontSize: 13, fontWeight: 600 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: "#f2f6ff" }} />
                  <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: 12, fontSize: 13, color: "#475569" }} />
                  <Bar dataKey="traditional" name="Traditional" fill={TRADITIONAL} radius={[0, 6, 6, 0]} barSize={14} animationDuration={1100}>
                    <LabelList dataKey="traditional" position="right" fill="#475569" fontSize={12} />
                  </Bar>
                  <Bar dataKey="electronic" name="Electronic" fill={ELECTRONIC} radius={[0, 6, 6, 0]} barSize={14} animationDuration={1100} animationBegin={250}>
                    <LabelList dataKey="electronic" position="right" fill="#0a1a44" fontSize={12} fontWeight={700} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyElectronic;
