import { Check } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

interface Corner {
  n: number;
  title: string;
  items: string[];
  authority?: boolean;
}

const corners: Record<number, Corner> = {
  1: { n: 1, title: "Seller / Supplier", items: ["Creates Invoice", "Sends Invoice Data", "ERP / Accounting System"] },
  2: { n: 2, title: "Seller Access Point", items: ["Validates Invoice", "Structured Format Conversion", "Secure Invoice Transmission"] },
  3: { n: 3, title: "Buyer Access Point", items: ["Receives Invoice", "Validates Data", "Routes to Buyer System"] },
  4: { n: 4, title: "Buyer / Customer", items: ["Receives Invoice", "Accept / Reject", "ERP / Accounting System"] },
  5: { n: 5, title: "HMRC Reporting", items: ["Tax Reporting", "Digital Record Keeping", "VAT Compliance"], authority: true },
};

/* ---------- building blocks ---------- */

function CornerCard({ corner, order, visible, className = "" }: Readonly<{ corner: Corner; order: number; visible: boolean; className?: string }>) {
  return (
    <article
      style={{ transitionDelay: `${order * 150}ms` }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-700 ease-out hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-2xl hover:shadow-royal-600/10 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      <header
        className={`px-5 py-4 text-white ${
          corner.authority
            ? "bg-gradient-to-r from-navy-900 to-royal-700"
            : "bg-gradient-to-r from-royal-600 to-violet-500"
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-widest text-white/70">Corner {corner.n}</p>
        <h3 className="mt-0.5 text-lg font-bold leading-tight">{corner.title}</h3>
      </header>
      <ul className="flex flex-1 flex-col justify-center gap-3 p-5">
        {corner.items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-royal-50 text-royal-600 transition-colors group-hover:bg-royal-600 group-hover:text-white">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Arrow({ dir }: Readonly<{ dir: "right" | "left" | "up" | "down" }>) {
  const rotate = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg width="9" height="11" viewBox="0 0 9 11" className="shrink-0" style={{ transform: `rotate(${rotate}deg)` }} aria-hidden="true">
      <path d="M0 0 9 5.5 0 11z" fill="#3b6cf5" />
    </svg>
  );
}

/** Horizontal animated connector with a label above the line. */
function HConnector({ label, both = false }: Readonly<{ label?: string; both?: boolean }>) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 px-2">
      {label && <span className="text-center text-xs font-bold leading-tight text-navy-900">{label}</span>}
      <div className="flex w-full items-center">
        {both && <Arrow dir="left" />}
        <svg className="h-3 flex-1" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="6" x2="100%" y2="6" stroke="#3b6cf5" strokeWidth="2" strokeDasharray="5 5" className="animate-flow" />
        </svg>
        <Arrow dir="right" />
      </div>
    </div>
  );
}

/** Vertical animated connector (used on desktop between rows and on mobile between cards). */
function VConnector({ label, both = false, down = true }: Readonly<{ label?: string; both?: boolean; down?: boolean }>) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 py-1">
      {(both || !down) && <Arrow dir="up" />}
      <svg className="min-h-8 w-3 flex-1" preserveAspectRatio="none" aria-hidden="true">
        <line x1="6" y1="0" x2="6" y2="100%" stroke="#3b6cf5" strokeWidth="2" strokeDasharray="5 5" className="animate-flow" />
      </svg>
      {(both || down) && <Arrow dir="down" />}
      {label && <span className="mt-1 rounded-full bg-royal-50 px-3 py-1 text-xs font-bold text-royal-600">{label}</span>}
    </div>
  );
}

/* ---------- section ---------- */

function HowWorks() {
  const intro = useReveal<HTMLDivElement>();
  const flow = useReveal<HTMLDivElement>(0.1);
  const v = flow.visible;

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28" aria-labelledby="how-heading">
      <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-24 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={intro.ref}
          className={`mx-auto max-w-4xl text-center transition-all duration-700 ease-out ${intro.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            The 5-corner model
          </span>
          <h2 id="how-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:whitespace-nowrap lg:text-5xl">
            How UK{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              <span className="whitespace-nowrap">e-Invoicing</span> Works
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Electronic invoicing allows businesses to exchange structured invoice data digitally between
            accounting systems. Instead of sending PDFs by email, invoices are generated, transmitted,
            validated, and received automatically through compliant digital platforms.
          </p>
        </div>

        <div ref={flow.ref} className="mt-12 lg:mt-16">
          {/* Desktop: the five corners laid out as the flow diagram */}
          <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_130px_minmax(0,1fr)_130px_minmax(0,1fr)] lg:grid-rows-[auto_72px_auto]">
            <div className="col-start-1 row-start-1"><CornerCard corner={corners[1]} order={0} visible={v} className="h-full" /></div>
            <div className="col-start-2 row-start-1"><HConnector label="Invoice Data" /></div>
            <div className="col-start-3 row-start-1"><CornerCard corner={corners[2]} order={1} visible={v} className="h-full" /></div>
            <div className="col-start-4 row-start-1"><HConnector label="Validated e-Invoice" /></div>

            <div className="col-start-1 row-start-2"><VConnector both /></div>
            <div className="col-start-3 row-start-2"><VConnector both /></div>

            <div className="col-start-1 row-start-3"><CornerCard corner={corners[4]} order={3} visible={v} className="h-full" /></div>
            <div className="col-start-2 row-start-3"><HConnector label="Validated e-Invoice" both /></div>
            <div className="col-start-3 row-start-3"><CornerCard corner={corners[3]} order={2} visible={v} className="h-full" /></div>
            <div className="col-start-4 row-start-3"><HConnector label="Reporting Data" /></div>

            {/* HMRC spans all rows so both reporting flows point into it */}
            <div className="col-start-5 row-span-3 row-start-1">
              <CornerCard corner={corners[5]} order={4} visible={v} className="h-full" />
            </div>
          </div>

          {/* Mobile / tablet: vertical flow */}
          <div className="mx-auto flex max-w-md flex-col lg:hidden">
            <CornerCard corner={corners[1]} order={0} visible={v} />
            <VConnector label="Invoice Data" />
            <CornerCard corner={corners[2]} order={1} visible={v} />
            <VConnector label="Validated e-Invoice" />
            <CornerCard corner={corners[3]} order={2} visible={v} />
            <VConnector label="Validated e-Invoice" both />
            <CornerCard corner={corners[4]} order={3} visible={v} />
            <p className="my-6 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">Tax reporting</p>
            <CornerCard corner={corners[5]} order={4} visible={v} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowWorks;
