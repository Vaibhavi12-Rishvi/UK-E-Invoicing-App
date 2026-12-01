import { SearchCheck, Settings2, Users } from "lucide-react";
import type { TimelineItem } from "../models/home.model";
import { useReveal } from "../hooks/useReveal";

const timelineData: TimelineItem[] = [
  {
    date: "2024–2025",
    title: "Government Consultation and Industry Feedback",
    description:
      "Government consultation begins to explore the adoption of electronic invoicing across UK businesses. Authorities gather industry feedback to design a modern digital invoicing framework.",
    icon: Users,
  },
  {
    date: "2025–2026",
    title: "Policy Framework and Technical Roadmap",
    description:
      "Policy framework and technical standards are expected to be defined. This phase focuses on building the infrastructure and interoperability models for electronic invoice exchange systems and networks.",
    icon: Settings2,
  },
  {
    date: "2026–2028",
    title: "Business Preparation and System Readiness",
    description:
      "Businesses begin preparing their financial systems for electronic invoicing. Organisations upgrade accounting software, automate workflows, and improve digital compliance readiness.",
    icon: SearchCheck,
  },
];

function Timeline() {
  const head = useReveal<HTMLDivElement>();
  const steps = useReveal<HTMLOListElement>(0.2);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-white via-royal-50/70 to-white py-16 sm:py-20 lg:py-28"
      aria-labelledby="timeline-heading"
    >
      {/* subtle grid + glow */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#3b6cf5 1px, transparent 1px), linear-gradient(90deg, #3b6cf5 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={head.ref}
          className={`mx-auto max-w-5xl text-center transition-all duration-700 ease-out ${
            head.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            The road ahead
          </span>
          <h2
            id="timeline-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:whitespace-nowrap"
          >
            UK{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              e-Invoicing
            </span>{" "}
            Implementation Timeline
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            The United Kingdom is gradually moving toward structured electronic invoicing as part
            of its broader digital tax transformation strategy. Through consultation, policy
            development, and industry collaboration, the government is preparing businesses for a
            transition to modern digital invoicing frameworks.
          </p>
        </div>

        <ol ref={steps.ref} className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16">
          {/* progress line — horizontal on desktop, vertical on mobile */}
          <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-0.5 bg-royal-100 md:block" aria-hidden="true">
            <div
              className={`h-full origin-left bg-gradient-to-r from-royal-600 to-violet-500 transition-transform duration-[1800ms] ease-out ${
                steps.visible ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>
          <div className="absolute bottom-0 left-7 top-0 w-0.5 -translate-x-1/2 bg-royal-100 md:hidden" aria-hidden="true">
            <div
              className={`h-full origin-top bg-gradient-to-b from-royal-600 to-violet-500 transition-transform duration-[1800ms] ease-out ${
                steps.visible ? "scale-y-100" : "scale-y-0"
              }`}
            />
          </div>

          {timelineData.map((item, i) => {
            const Icon = item.icon;
            const delay = `${i * 450}ms`;
            return (
              <li key={item.date} className="relative pl-20 md:pl-0 md:pt-20">
                {/* node */}
                <div
                  style={{ transitionDelay: delay }}
                  className={`absolute left-0 top-0 transition-all duration-500 md:left-1/2 md:-translate-x-1/2 ${
                    steps.visible ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                >
                  <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-royal-600 to-violet-500 text-white shadow-lg shadow-royal-600/30 ring-8 ring-royal-50">
                    {i === 0 && <span className="absolute inset-0 animate-ping-slow rounded-full bg-royal-500/30" />}
                    <Icon className="relative h-6 w-6" strokeWidth={1.9} />
                  </span>
                </div>

                {/* card */}
                <article
                  style={{ transitionDelay: delay }}
                  className={`group relative h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-700 ease-out hover:-translate-y-1.5 hover:border-royal-500/40 hover:shadow-2xl hover:shadow-royal-600/10 ${
                    steps.visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  }`}
                >
                  <span className="absolute -top-2 left-1/2 hidden h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-slate-200 bg-white transition-colors group-hover:border-royal-500/40 md:block" aria-hidden="true" />
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-gradient-to-r from-royal-600 to-violet-500 px-3 py-1 text-xs font-bold text-white">
                      {item.date}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Phase {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-royal-600">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default Timeline;
