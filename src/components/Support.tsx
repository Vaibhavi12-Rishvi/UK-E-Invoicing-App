import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";

const paragraphs = [
  "As the UK moves toward digital tax systems and structured electronic invoicing, businesses will need to modernise how invoices are created, exchanged, and processed.",
  "We support organisations in preparing for this transition by helping them evaluate their current systems, improve invoicing workflows, and implement technologies that enable automated and compliant invoice processing.",
  "Our approach focuses on practical implementation — connecting accounting systems, ERP platforms, and business applications so that companies can move away from manual invoicing and adopt efficient digital processes.",
];

function IntegrationDiagram() {
  return (
    <div className="group relative">
      <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-royal-500/15 via-violet-500/10 to-transparent blur-2xl" aria-hidden="true" />
      <div className="relative animate-float-slow rounded-3xl border border-white/70 bg-white p-4 shadow-2xl shadow-royal-600/10 transition-shadow duration-300 hover:shadow-royal-600/20 sm:p-8">
        <img
          src="/images/support-diagram.webp"
          alt="Rishvi connects Tally, Xero, Shopify, Odoo, IRIS, QuickBooks and Sage to VAT Validation, Invoice Processing, Document Archiving and Data Synchronization"
          className="h-auto w-full"
          loading="lazy"
        />
      </div>
    </div>
  );
}

function Support() {
  const text = useReveal<HTMLDivElement>();
  const visual = useReveal<HTMLDivElement>();

  return (
    <section
      id="integration"
      className="relative overflow-hidden bg-gradient-to-b from-royal-50 via-royal-50/60 to-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="support-heading"
    >
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div
          ref={text.ref}
          className={`transition-all duration-700 ease-out ${text.visible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            Your transition partner
          </span>
          <h2 id="support-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
            Supporting Businesses in the{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Transition to UK <span className="whitespace-nowrap">e-Invoicing</span>
            </span>
          </h2>

          <div>
            <img></img>
          </div>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <Link to="/contact" className="btn-primary group relative mt-8 w-full overflow-hidden sm:w-auto">
            <span className="absolute inset-y-0 left-0 w-1/4 animate-shine bg-white/25" aria-hidden="true" />
            <span className="relative">Contact Us</span>
            <svg viewBox="0 0 20 20" className="relative h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10h12m0 0-4-4m4 4-4 4" />
            </svg>
          </Link>
        </div>

        <div
          ref={visual.ref}
          className={`transition-all delay-150 duration-700 ease-out ${visual.visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
        >
          <IntegrationDiagram />
        </div>
      </div>
    </section>
  );
}

export default Support;
