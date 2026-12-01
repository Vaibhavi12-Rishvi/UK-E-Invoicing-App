import { BadgeCheck, Gauge, Lock } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const certifications = [
  {
    name: "ISO 27001:2022",
    image: "/images/9138d2_05c1b6701b7b4277a30a1bfc8b2ce527mv2-1 (1).webp",
    alt: "ISO 27001:2022 certification badge",
    label: "Information security management",
    description:
      "An internationally recognised standard for protecting sensitive data and managing information security risk.",
  },
  {
    name: "CMMI Level 3",
    image: "/images/CMMI-3-2048x1075.webp",
    alt: "CMMI Level 3 certification badge",
    label: "Process maturity",
    description:
      "Defined, repeatable delivery processes that keep projects predictable, well-governed and consistently high quality.",
  },
];

const pillars = [
  { icon: Lock, label: "Data protection" },
  { icon: Gauge, label: "Operational excellence" },
  { icon: BadgeCheck, label: "Trusted digital transactions" },
];

function CertCard({ cert, index }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 150}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
    >
      <article className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-royal-500/40 hover:shadow-2xl hover:shadow-royal-600/10 sm:p-8">
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-royal-600 to-violet-500" aria-hidden="true" />

        {/* badge on a softly spinning gradient halo */}
        <div className="relative mx-auto grid h-52 w-52 place-items-center sm:h-60 sm:w-60">
          <span
            className="absolute inset-0 animate-orbit-slow rounded-full opacity-60 blur-[2px]"
            style={{ background: "conic-gradient(from 0deg, #2450d8, #8b5cf6, #e3ebff, #2450d8)" }}
            aria-hidden="true"
          />
          <span className="absolute inset-[5px] rounded-full bg-white" aria-hidden="true" />
          <img
            src={cert.image}
            alt={cert.alt}
            className="relative h-36 w-36 object-contain transition-transform duration-500 group-hover:scale-110 sm:h-44 sm:w-44"
            loading="lazy"
          />
        </div>

        <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-600">
          <BadgeCheck className="h-3.5 w-3.5" /> Certified
        </span>
        <h3 className="mt-3 text-xl font-bold text-navy-900">{cert.name}</h3>
        <p className="text-sm font-medium text-royal-600">{cert.label}</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-600">{cert.description}</p>
      </article>
    </div>
  );
}

function Security() {
  const { ref: headRef, visible: headVisible } = useReveal();

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-28" aria-labelledby="security-heading">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-royal-500/5 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={headRef}
          className={`mx-auto max-w-5xl text-center transition-all duration-700 ease-out ${headVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
          <span className="inline-flex rounded-full border border-royal-100 bg-royal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-royal-600">
            Trust & assurance
          </span>
          <h2 id="security-heading" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:whitespace-nowrap lg:text-5xl">
            Enterprise-Level{" "}
            <span className="animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text text-transparent">
              Security & Compliance
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Security and reliability are at the core of our digital solutions. Our processes and systems
            follow internationally recognised standards to ensure data protection, operational
            excellence, and trusted digital transactions.
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {pillars.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-navy-900 shadow-sm">
                <Icon className="h-4 w-4 text-royal-600" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {certifications.map((c, i) => (
            <CertCard key={c.name} cert={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Security;
