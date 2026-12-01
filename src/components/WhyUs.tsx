import { Check } from "lucide-react";
import type { WhyUs as WhyUsItem } from "../models/home.model";
import { useReveal } from "../hooks/useReveal";

const whyus: WhyUsItem[] = [
  {
    title: "UK e-Invoicing Expertise",
    description:
      "Understanding of UK digital tax initiatives and evolving electronic invoicing requirements.",
    icon: Check,
  },
  {
    title: "SME-Focused Approach",
    description:
      "Solutions designed for small and medium-sized businesses without complex infrastructure.",
    icon: Check,
  },
  {
    title: "Reliable Integrations",
    description:
      "Experience integrating ERP and accounting platforms with modern digital workflows.",
    icon: Check,
  },
  {
    title: "Future-Ready Strategy",
    description:
      "Helping businesses prepare early for upcoming electronic invoicing requirements.",
    icon: Check,
  },
];

function WhyUs() {
  const visual = useReveal<HTMLDivElement>();
  const content = useReveal<HTMLDivElement>();

  return (
    <section
      id="why-us"
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="why-us-heading"
    >
      <div className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* visual */}
        <div
          ref={visual.ref}
          className={`order-2 transition-all duration-700 ease-out lg:order-1 ${visual.visible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
        >
          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-royal-500/15 via-violet-500/10 to-transparent blur-2xl" aria-hidden="true" />
            <div className="relative animate-float-slow rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-royal-50 p-6 shadow-2xl shadow-royal-600/10 sm:p-10">
              <img
                src="/images/Chart-01-01 (1).webp"
                alt="Rishvi connects accounting, ERP, invoicing and workflow systems"
                className="h-auto w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* content */}
        <div
          ref={content.ref}
          className={`order-1 transition-all duration-700 ease-out lg:order-2 ${content.visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            Why us
          </span>
          <h2 id="why-us-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
            Why Choose{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Rishvi
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            We combine regulatory knowledge and integration expertise to help UK businesses prepare
            for electronic invoicing efficiently and confidently.
          </p>

          <ul className="mt-8 space-y-4">
            {whyus.map((item, i) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  style={{ transitionDelay: `${200 + i * 120}ms` }}
                  className={`group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-xl hover:shadow-royal-600/10 ${content.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-royal-50 text-royal-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-royal-600 group-hover:to-violet-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-royal-600/30">
                    <Icon className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-navy-900 transition-colors group-hover:text-royal-600 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
