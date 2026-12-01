import { useState } from "react";
import { Plus } from "lucide-react";
import type { Fqs as FaqItem } from "../models/home.model";
import { useReveal } from "../hooks/useReveal";

const fqs: FaqItem[] = [
  {
    question: "What is electronic invoicing?",
    answer:
      "Electronic invoicing (e-invoicing) is the automated exchange of invoice data between business systems using structured digital formats. Unlike PDF invoices sent by email, e-invoices allow systems to process, validate, and record invoice data automatically.",
    icon: Plus,
  },
  {
    question: "Is e-invoicing mandatory in the UK?",
    answer:
      "The UK government is moving toward mandatory electronic invoicing as part of its digital tax transformation strategy. Mandatory structured e-invoicing for VAT transactions is expected to be introduced from 1 April 2029, requiring businesses to exchange invoices through compliant digital systems.",
    icon: Plus,
  },
  {
    question: "What is the difference between a PDF invoice and an e-invoice?",
    answer:
      "A PDF invoice is a visual document that must be manually processed by accounting teams. An e-invoice contains structured data that accounting systems can automatically read, validate, and process without manual entry.",
    icon: Plus,
  },
  {
    question: "Do small businesses need to adopt e-invoicing?",
    answer:
      "Yes. Once the mandate is implemented, most VAT-registered businesses will need systems capable of sending and receiving structured electronic invoices. Preparing early helps businesses avoid last-minute system changes.",
    icon: Plus,
  },
  {
    question: "Can e-invoicing work with my existing accounting software?",
    answer:
      "Yes. Most electronic invoicing solutions can integrate with popular accounting platforms and ERP systems. Integration allows businesses to generate and exchange invoices digitally without replacing their current financial systems.",
    icon: Plus,
  },
  {
    question: "What are the benefits of electronic invoicing?",
    answer:
      "Electronic invoicing helps businesses improve efficiency and reduce operational costs by:",
    points: [
      "Reducing manual invoice processing",
      "Minimising errors in financial data",
      "Accelerating invoice approvals and payments",
      "Improving financial visibility and reporting",
    ],
    icon: Plus,
  },
  {
    question: "How can businesses prepare for UK e-invoicing?",
    answer:
      "Businesses should begin by reviewing their current invoicing processes and financial systems. Preparation may include upgrading accounting software, automating invoice workflows, and integrating systems that support structured invoice exchange.",
    icon: Plus,
  },
  {
    question: "How can Rishvi help businesses prepare for e-invoicing?",
    answer:
      "Rishvi helps organisations prepare for the transition to electronic invoicing through readiness assessments, system integration, workflow automation, and compliance advisory services designed to support future UK digital invoicing requirements.",
    icon: Plus,
  },
];

function FaqRow({ item, index, open, onToggle }: Readonly<{ item: FaqItem; index: number; open: boolean; onToggle: () => void }>) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.1);
  const Icon = item.icon;
  const id = `faq-${index}`;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
    >
      <div
        className={`relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
          open
            ? "border-royal-500/40 shadow-xl shadow-royal-600/10"
            : "border-slate-200 hover:border-royal-500/30 hover:shadow-md"
        }`}
      >
        {/* active accent bar */}
        <span
          className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-royal-600 to-violet-500 transition-transform duration-300 ${
            open ? "scale-y-100" : "scale-y-0"
          }`}
          aria-hidden="true"
        />
        <h3>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={id}
            className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
          >
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-300 ${
                open ? "bg-gradient-to-br from-royal-600 to-violet-500 text-white" : "bg-royal-50 text-royal-600"
              }`}
            >
              {index + 1}
            </span>
            <span className={`flex-1 text-base font-semibold transition-colors sm:text-lg ${open ? "text-royal-600" : "text-navy-900"}`}>
              {item.question}
            </span>
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                open ? "rotate-45 border-royal-500 bg-royal-50 text-royal-600" : "border-slate-200 text-slate-500"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </button>
        </h3>

        <div
          id={id}
          role="region"
          className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-6 pl-5 sm:pl-[4.75rem] sm:pr-6">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{item.answer}</p>
              {item.points && (
                <ul className="mt-3 space-y-2">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-royal-600 to-violet-500" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Fqs() {
  const intro = useReveal<HTMLDivElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-royal-50 via-royal-50/60 to-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          ref={intro.ref}
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ease-out ${intro.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            FAQs
          </span>
          <h2 id="faq-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:whitespace-nowrap lg:text-5xl">
            Frequently Asked{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Find answers to common questions about UK e-invoicing, upcoming regulations, and how
            businesses can prepare for the transition to electronic invoicing.
          </p>
        </div>

        <div className="mt-12 space-y-4 lg:mt-16">
          {fqs.map((item, i) => (
            <FaqRow
              key={item.question}
              item={item}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Fqs;
