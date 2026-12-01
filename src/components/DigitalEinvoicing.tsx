import { Link } from "react-router-dom";
import { Layers, ShieldCheck, Workflow, Zap } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import type { DigitalInvoice } from "../models/home.model";

const digital: DigitalInvoice[] = [
  {
    title: "Automated Invoice Workflows",
    description:
      "Reduce manual processing by automating invoice creation, validation, and data transfer between systems.",
    icon: Workflow,
  },
  {
    title: "Digital Compliance Readiness",
    description:
      "Prepare financial systems for evolving electronic invoicing frameworks and digital tax requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Scalable Digital Infrastructure",
    description:
      "Build invoicing processes that can adapt to future regulatory changes and digital transformation initiatives.",
    icon: Layers,
  },
];

function Globe() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      {/* glow */}
      <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-royal-500/30 via-sky-300/20 to-violet-500/20 blur-3xl" aria-hidden="true" />

      {/* rotating orbit rings, each carrying a small node */}
      <div className="absolute inset-[2%] animate-orbit rounded-full border border-dashed border-royal-500/40" aria-hidden="true">
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal-600 shadow-lg shadow-royal-600/50" />
      </div>
      <div className="absolute -inset-[3%] animate-orbit-slow rounded-full border border-dashed border-violet-500/30" aria-hidden="true">
        <span className="absolute bottom-[14%] right-[6%] h-2.5 w-2.5 rounded-full bg-violet-500 shadow-lg shadow-violet-500/50" />
      </div>

      {/* globe */}
      <img
        src="/images/Earth-02-1.webp"
        alt="Globe illustrating businesses connected through digital invoicing"
        className="absolute inset-[6%] h-[88%] w-[88%] animate-float-slow object-contain drop-shadow-2xl"
        loading="lazy"
      />

      {/* floating chips */}
      <div className="absolute -left-1 top-[18%] flex animate-float items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-xl shadow-royal-600/15 sm:-left-4">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-royal-50 text-royal-600">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <span className="text-xs font-semibold text-navy-900">Secure data exchange</span>
      </div>
      <div className="absolute -right-1 bottom-[16%] flex animate-float-slow items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-xl shadow-royal-600/15 sm:-right-4">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-50 text-violet-600">
          <Zap className="h-4 w-4" />
        </span>
        <span className="text-xs font-semibold text-navy-900">Real-time validation</span>
      </div>
    </div>
  );
}

function DigitalEinvoicing() {
  const visual = useReveal<HTMLDivElement>();
  const content = useReveal<HTMLDivElement>();
  const cta = useReveal<HTMLDivElement>();

  return (
    <section
      id="digital-invoicing"
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="digital-heading"
    >
      <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div
          ref={visual.ref}
          className={`transition-all duration-1000 ease-out ${visual.visible ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
        >
          <Globe />
        </div>

        <div
          ref={content.ref}
          className={`transition-all duration-700 ease-out ${content.visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            Connected invoicing
          </span>
          <h2 id="digital-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
            Connecting Businesses Through{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Digital Invoicing
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Modern electronic invoicing enables businesses to exchange structured invoice data
            securely between accounting systems. Through integration, automation, and digital
            workflows, organisations can streamline invoicing operations and prepare for the future
            of electronic invoicing requirements.
          </p>

          {/* connected feature steps */}
          <ol className="relative mt-8">
            <span className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-royal-600 via-violet-500 to-royal-100" aria-hidden="true" />
            {digital.map((item, i) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  style={{ transitionDelay: `${200 + i * 150}ms` }}
                  className={`group relative flex gap-5 pb-7 transition-all duration-700 ease-out last:pb-0 ${content.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                >
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-royal-600 to-violet-500 text-white shadow-lg shadow-royal-600/30 ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <div className="-mt-0.5 flex-1 rounded-2xl border border-transparent p-3 transition-all duration-300 group-hover:border-royal-500/30 group-hover:bg-royal-50/60">
                    <h3 className="text-base font-bold text-navy-900 transition-colors group-hover:text-royal-600 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* call to action */}
        <div
          ref={cta.ref}
          className={`relative col-span-full mt-4 overflow-hidden rounded-3xl bg-gradient-to-r from-royal-700 via-royal-600 to-violet-500 px-6 py-10 shadow-2xl shadow-royal-600/25 transition-all duration-700 ease-out sm:px-10 sm:py-12 lg:mt-8 lg:px-14 lg:py-14 ${cta.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 animate-float-slow rounded-full bg-white/15 blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 animate-float rounded-full bg-sky-300/20 blur-3xl" aria-hidden="true" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                Start Preparing Your Business for UK E-Invoicing Today
              </h2>
              <p className="mt-4 text-base leading-relaxed text-blue-100 sm:text-lg">
                Get expert guidance to modernise your invoicing systems and prepare for upcoming UK
                electronic invoicing requirements.
              </p>
            </div>

            <Link to="/contact" className="btn-light group relative w-full shrink-0 overflow-hidden sm:w-auto">
              <span className="absolute inset-y-0 left-0 w-1/4 animate-shine bg-royal-500/10" aria-hidden="true" />
              <span className="relative">Book a Consultation</span>
              <svg viewBox="0 0 20 20" className="relative h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 10h12m0 0-4-4m4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DigitalEinvoicing;
