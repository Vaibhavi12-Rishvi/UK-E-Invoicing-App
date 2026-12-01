import { BadgeCheck, Blocks, Handshake, Headset, Rocket, Workflow } from "lucide-react";
import type { OurServices as OurServiceItem } from "../models/home.model";
import { useReveal } from "../hooks/useReveal";

const ourServices: OurServiceItem[] = [
  {
    title: "UK e-Invoicing Consultation",
    description:
      "Expert guidance to help businesses understand upcoming UK e-invoicing regulations and prepare for compliance.",
    icon: Handshake,
  },
  {
    title: "ERP & Accounting Integration",
    description:
      "Integration support for systems like Xero, QuickBooks, Sage, and Odoo to enable structured electronic invoicing.",
    icon: Blocks,
  },
  {
    title: "E-Invoicing Implementation",
    description:
      "End-to-end assistance to implement electronic invoicing workflows within existing accounting and ERP systems.",
    icon: Rocket,
  },
  {
    title: "Compliance Readiness Assessment",
    description:
      "Evaluate your current invoicing process and identify the changes required to meet future UK digital invoicing standards.",
    icon: BadgeCheck,
  },
  {
    title: "Workflow Automation",
    description:
      "Automate invoice creation, validation, and exchange processes to reduce manual work and improve efficiency.",
    icon: Workflow,
  },
  {
    title: "Advisory & Support",
    description:
      "Ongoing support to help businesses adapt to evolving digital tax requirements and invoicing standards.",
    icon: Headset,
  },
];

function ServiceCard({ item, index }: Readonly<{ item: OurServiceItem; index: number }>) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = item.icon;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
    >
      <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-royal-500/40 hover:shadow-2xl hover:shadow-royal-600/10">
        {/* gradient bottom edge */}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-royal-600 to-violet-500 transition-transform duration-500 group-hover:scale-x-100" />

        <div className="flex items-start justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-royal-50 text-royal-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-royal-600 group-hover:to-violet-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-royal-600/30">
            <Icon className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <svg viewBox="0 0 20 20" className="h-5 w-5 -translate-x-2 text-royal-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 15 15 5m0 0H7m8 0v8" />
          </svg>
        </div>

        <h3 className="mt-5 text-lg font-bold text-navy-900 transition-colors group-hover:text-royal-600">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
      </article>
    </div>
  );
}

function OurServices() {
  const intro = useReveal<HTMLDivElement>();

  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-royal-50 via-royal-50/60 to-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={intro.ref}
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ease-out ${intro.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            What we offer
          </span>
          <h2 id="services-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
            Our{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Comprehensive solutions designed to help UK businesses prepare for electronic invoicing
            and future digital tax requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {ourServices.map((s, i) => (
            <ServiceCard key={s.title} item={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurServices;
