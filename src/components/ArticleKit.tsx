import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock, Lightbulb } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

export const P = "mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]";

export function Reveal({ children, className = "", delay = 0 }: Readonly<{ children: ReactNode; className?: string; delay?: number }>) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.1);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

export function H2({ id, children }: Readonly<{ id: string; children: ReactNode }>) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
      <span className="mr-3 inline-block h-6 w-1.5 rounded-full bg-gradient-to-b from-royal-600 to-violet-500 align-[-3px]" aria-hidden="true" />
      {children}
    </h2>
  );
}

export function Banner({ title, crumb, meta }: Readonly<{ title: string; crumb: string; meta: string }>) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-royal-600 via-royal-500 to-navy-800 pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex justify-center text-xs font-medium text-white/80">
          <ol className="flex flex-wrap items-center justify-center gap-2">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/resources" className="hover:text-white">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">{crumb}</li>
          </ol>
        </nav>
        <span className="mt-6 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
          UK e-Invoicing Series
        </span>
        <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-5 flex items-center justify-center gap-2 text-sm text-white/80">
          <CalendarClock className="h-4 w-4" aria-hidden="true" /> {meta}
        </p>
      </div>
    </section>
  );
}

export interface TocItem { id: string; label: string }

/** Banner + two-column article layout with a sticky table of contents. */
export function ArticleLayout({
  title, crumb, meta, toc, children,
}: Readonly<{ title: string; crumb: string; meta: string; toc: TocItem[]; children: ReactNode }>) {
  return (
    <>
      <Banner title={title} crumb={crumb} meta={meta} />
      <div className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:px-8">
          <article className="min-w-0">{children}</article>
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-royal-600/5">
              <p className="text-xs font-semibold uppercase tracking-wide text-royal-600">On this page</p>
              <ul className="mt-4 space-y-1">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-royal-50 hover:text-royal-600"
                    >
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
              <Link to="/#contact" className="btn-primary btn-sm mt-5 w-full">Book Now!</Link>
            </nav>
          </aside>
        </div>
      </div>
    </>
  );
}

export function FeaturedImage({ src, alt }: Readonly<{ src: string; alt: string }>) {
  return (
    <Reveal>
      <img src={src} alt={alt} className="aspect-[16/9] w-full rounded-2xl object-cover shadow-xl shadow-royal-600/10" />
    </Reveal>
  );
}

export function Takeaway({ id = "takeaway", children }: Readonly<{ id?: string; children: ReactNode }>) {
  return (
    <Reveal className="mt-14">
      <div id={id} className="relative scroll-mt-24 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-700 p-8 text-white shadow-2xl shadow-royal-600/20 sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-500/30 blur-3xl" aria-hidden="true" />
        <span className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-royal-100">
          <Lightbulb className="h-4 w-4" /> Key takeaway
        </span>
        <div className="relative mt-4 space-y-4 text-base leading-relaxed text-white/85 sm:text-lg">{children}</div>
      </div>
    </Reveal>
  );
}

export function NextUp({ title, children }: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <Reveal className="mt-10">
      <div className="flex flex-col gap-5 rounded-2xl border border-royal-100 bg-royal-50/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="text-xl font-extrabold text-navy-900">{title}</h2>
          <div className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{children}</div>
        </div>
        <Link to="/#contact" className="btn-primary shrink-0">
          Connect for more! <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Reveal>
  );
}
