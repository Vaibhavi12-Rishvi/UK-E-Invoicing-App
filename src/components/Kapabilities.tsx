import {
  BarChart3,
  FileCheck,
  Network,
  Plug,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";
import type { Capabilities } from "../models/home.model";
import { useReveal } from "../hooks/useReveal";

const capabilities: Capabilities[] = [
  {
    id: 1,
    title: "e-Invoicing Readiness Assessment",
    description:
      "Evaluate how prepared your organisation is for electronic invoicing with a detailed analysis of existing accounting systems, workflows, and compliance requirements.",
    icon: FileCheck,
  },
  {
    id: 2,
    title: "System Integration",
    description:
      "Connect accounting platforms, ERP systems, and business applications to enable seamless digital invoice data exchange and automated financial workflows.",
    icon: Plug,
  },
  {
    id: 3,
    title: "Invoice Data Automation",
    description:
      "Reduce manual processing by automating invoice creation, validation, and data transfer between financial systems to improve efficiency and reduce operational errors.",
    icon: RefreshCcw,
  },
  {
    id: 4,
    title: "Compliance Preparation",
    description:
      "Prepare your organisation for evolving electronic invoicing regulations with guidance on standards, processes, and system readiness for upcoming regulatory changes.",
    icon: ShieldCheck,
  },
  {
    id: 5,
    title: "Workflow Optimisation",
    description:
      "Improve efficiency by redesigning invoicing workflows to reduce manual tasks, minimise errors, and accelerate processing times across your financial operations.",
    icon: Network,
  },
  {
    id: 6,
    title: "Reporting & Insights",
    description:
      "Gain better visibility into invoicing operations with improved financial data management and reporting capabilities for smarter business decisions.",
    icon: BarChart3,
  },
];

function CapabilityCard({
  item,
  index,
}: {
  item: Capabilities;
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = item.icon;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-royal-500/40 hover:shadow-2xl hover:shadow-royal-600/10">
        {/* animated gradient top edge */}
        <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-royal-600 to-violet-500 transition-transform duration-500 group-hover:scale-x-100" />
        {/* soft corner glow */}
        <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-royal-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

        <div className="flex items-start justify-between">
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-royal-50 text-royal-600 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-royal-600 group-hover:to-violet-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-royal-600/30">
            <Icon className="h-7 w-7" strokeWidth={1.8} />
          </span>
          <span className="text-4xl font-extrabold text-slate-100 transition-colors duration-300 group-hover:text-royal-100">
            {String(item.id).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-6 text-lg font-bold text-navy-900 transition-colors group-hover:text-royal-600">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {item.description}
        </p>
      </article>
    </div>
  );
}

function Kapabilities() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="capabilities-heading"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-royal-500/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`mx-auto max-w-5xl text-center transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-royal-100 bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            What we do
          </span>
          <h2
            id="capabilities-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl xl:text-[2.75rem] lg:whitespace-nowrap"
          >
            Key Capabilities for{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Modern <span className="whitespace-nowrap">e-Invoicing</span>
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Our solutions help businesses modernise invoicing processes by
            integrating systems, automating workflows, and preparing
            organisations for the future of electronic invoicing in the UK.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <CapabilityCard key={c.id} item={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Kapabilities;
