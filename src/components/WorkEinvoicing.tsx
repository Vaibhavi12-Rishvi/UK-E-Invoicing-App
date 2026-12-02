import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileCode2,
  FileText,
  Gauge,
  Globe2,
  Landmark,
  Lightbulb,
  Network,
  PackageCheck,
  Send,
  ShieldCheck,
  TrendingUp,
  Truck,
  Workflow,
  XCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const IMAGE = "/images/How-UK-E-Invoicing-Will-Work-Peppol-Access-Points-and-System-to-System-Exchange-Explained.webp";

const toc = [
  { id: "overview", label: "How will it work?" },
  { id: "system-to-system", label: "System-to-system invoicing" },
  { id: "peppol", label: "What is Peppol?" },
  { id: "peppol-uk", label: "Peppol in the UK" },
  { id: "access-point", label: "Peppol Access Points" },
  { id: "exchange", label: "The 5-step exchange" },
  { id: "digital-tax", label: "Digital tax strategy" },
  { id: "benefits", label: "Benefits" },
  { id: "prepare", label: "What to do now" },
  { id: "takeaway", label: "Key takeaway" },
];

const documents: { label: string; icon: LucideIcon }[] = [
  { label: "E-invoices", icon: FileText },
  { label: "Purchase orders", icon: PackageCheck },
  { label: "Credit notes", icon: FileCode2 },
  { label: "Shipping notices", icon: Truck },
];

const apTasks = [
  "Validating invoice structure",
  "Ensuring compliance with standards",
  "Securely transmitting invoices",
  "Delivering invoices to the recipient system",
];

const steps: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Invoice Creation", text: "A supplier generates an invoice in their accounting or ERP system.", icon: FileText },
  { title: "Structured Format Generation", text: "The invoice is automatically converted into a structured format such as XML or UBL.", icon: FileCode2 },
  { title: "Transmission via Access Point", text: "The supplier's system sends the invoice to its Peppol Access Point provider.", icon: Send },
  { title: "Secure Network Delivery", text: "The invoice travels through the Peppol network to the buyer's Access Point.", icon: Network },
  { title: "Automatic System Receipt", text: "The buyer's accounting system receives the invoice and processes the data automatically.", icon: CheckCircle2 },
];

const benefits: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Faster Invoice Processing", text: "Automated workflows allow invoices to be validated and approved much faster than manual processes.", icon: Gauge },
  { title: "Reduced Errors", text: "Structured data eliminates manual re-keying, which significantly reduces invoice mistakes.", icon: XCircle },
  { title: "Improved Cash Flow", text: "Faster processing leads to quicker payments and better financial visibility.", icon: TrendingUp },
  { title: "Stronger Fraud Prevention", text: "Secure networks like Peppol reduce the risk of invoice interception or tampering.", icon: ShieldCheck },
];

const actions = [
  "Reviewing whether current accounting systems support structured invoicing",
  "Checking if software providers plan Peppol integration",
  "Understanding upcoming technical requirements",
  "Monitoring the government's official roadmap expected in 2026",
];

function Reveal({ children, className = "", delay = 0 }: Readonly<{ children: React.ReactNode; className?: string; delay?: number }>) {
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

function H2({ id, children }: Readonly<{ id: string; children: React.ReactNode }>) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
      <span className="mr-3 inline-block h-6 w-1.5 rounded-full bg-gradient-to-b from-royal-600 to-violet-500 align-[-3px]" aria-hidden="true" />
      {children}
    </h2>
  );
}

const P = "mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]";

function WorkEinvoicing() {
  return (
    <>
      {/* ───────── Page banner ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-royal-600 via-royal-500 to-navy-800 pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex justify-center text-xs font-medium text-white/80">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/resources" className="hover:text-white">Blog</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">How it works</li>
            </ol>
          </nav>
          <span className="mt-6 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
            UK e-Invoicing Series
          </span>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            How UK E-Invoicing Will Work: Peppol, Access Points and System-to-System Exchange Explained
          </h1>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-white/80">
            <CalendarClock className="h-4 w-4" aria-hidden="true" /> Mandate starts 1 April 2029 · 6 min read
          </p>
        </div>
      </section>

      {/* ───────── Article ───────── */}
      <div className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:px-8">
          <article className="min-w-0">
            <Reveal>
              <img
                src={IMAGE}
                alt="How UK E-Invoicing Will Work: Peppol, Access Points and System-to-System Exchange Explained"
                className="aspect-[16/9] w-full rounded-2xl object-cover shadow-xl shadow-royal-600/10"
              />
            </Reveal>

            {/* Intro / overview */}
            <Reveal className="mt-10">
              <p className="text-lg leading-relaxed text-slate-700">
                The UK government has confirmed that mandatory e-invoicing will be introduced for{" "}
                <strong className="text-navy-900">VAT-registered businesses from 1 April 2029</strong>. While many
                businesses now understand that traditional PDF invoices will not meet the new requirements, another
                important question remains:
              </p>
              <div className="mt-6 rounded-2xl border border-royal-100 bg-royal-50/70 p-6">
                <H2 id="overview">How will the UK e-invoicing system actually work?</H2>
                <p className={P}>
                  The upcoming framework will move invoicing away from email-based documents toward a{" "}
                  <strong className="text-navy-900">secure, automated system-to-system exchange</strong>. Businesses will
                  send and receive invoices directly between accounting systems using structured formats.
                </p>
                <p className={P}>
                  In this article, we explain how the UK e-invoicing infrastructure is expected to operate, including the
                  role of the Peppol network, access points, and digital integration.
                </p>
              </div>
            </Reveal>

            {/* System-to-system */}
            <Reveal className="mt-14">
              <H2 id="system-to-system">The Shift Toward System-to-System Invoicing</H2>
              <p className={P}>
                Currently, most businesses exchange invoices through email attachments such as PDFs. This process often
                requires manual data entry, which increases the risk of errors and slows down payment processing.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Today</span>
                  <h3 className="mt-2 text-lg font-bold text-navy-900">Email &amp; PDF</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li className="flex gap-2"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />Manual data entry</li>
                    <li className="flex gap-2"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />Higher risk of errors</li>
                    <li className="flex gap-2"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />Slower payment processing</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-royal-500/30 bg-gradient-to-br from-royal-50 to-white p-6 shadow-lg shadow-royal-600/10">
                  <span className="text-xs font-semibold uppercase tracking-wide text-royal-600">From 2029</span>
                  <h3 className="mt-2 text-lg font-bold text-navy-900">Structured XML / UBL</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />Machine-readable data</li>
                    <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />Processed without human intervention</li>
                    <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />Direct system-to-system exchange</li>
                  </ul>
                </div>
              </div>
              <p className={P}>
                Under the new model, invoices will be exchanged directly between systems in a{" "}
                <strong className="text-navy-900">structured, machine-readable format</strong> such as XML or UBL. This
                allows accounting software to automatically process the data without human intervention.
              </p>
              <p className={P}>
                The goal of this transition is to improve efficiency, reduce costs, and strengthen VAT compliance across
                the UK economy.
              </p>
            </Reveal>

            {/* Peppol */}
            <Reveal className="mt-14">
              <H2 id="peppol">What Is the Peppol Network?</H2>
              <p className={P}>The UK e-invoicing framework is expected to rely heavily on the Peppol infrastructure.</p>
              <p className={P}>
                <a
                  href="https://peppol.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-royal-600 underline-offset-4 hover:underline"
                >
                  Peppol (Pan-European Public Procurement Online)
                </a>{" "}
                is a global network that allows businesses and governments to exchange electronic documents in a secure
                and standardised way.
              </p>
              <p className="mt-6 text-sm font-semibold text-navy-900">It enables organisations to send documents such as:</p>
              <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {documents.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center text-sm font-semibold text-navy-900 transition-all hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-lg hover:shadow-royal-600/10"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-50 text-royal-600">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
              <p className={P}>
                The network operates using common technical standards, allowing different accounting systems to
                communicate seamlessly.
              </p>
              <p className={P}>
                <Globe2 className="mr-2 inline h-5 w-5 text-royal-600" aria-hidden="true" />
                Peppol is already widely used in Europe and other regions for public sector procurement and digital
                invoicing.
              </p>
            </Reveal>

            {/* Peppol in UK */}
            <Reveal className="mt-14">
              <H2 id="peppol-uk">Peppol Is Already Used in the UK</H2>
              <p className={P}>
                Although the nationwide mandate will begin in 2029, the Peppol infrastructure is already in use in parts
                of the UK public sector.
              </p>
              <div className="mt-6 flex gap-4 rounded-2xl border border-royal-100 bg-gradient-to-r from-royal-50 to-white p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-royal-600 to-violet-500 text-white shadow-lg shadow-royal-600/30">
                  <Landmark className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <p className="text-base leading-relaxed text-slate-700">
                  For example, suppliers working with the <strong className="text-navy-900">National Health Service</strong>{" "}
                  must submit invoices electronically through the Peppol network.
                </p>
              </div>
              <p className={P}>
                This means the UK already has operational experience with structured e-invoicing in government
                procurement.
              </p>
            </Reveal>

            {/* Access point */}
            <Reveal className="mt-14">
              <H2 id="access-point">What Is a Peppol Access Point?</H2>
              <p className={P}>
                Businesses do not connect directly to the Peppol network. Instead, they connect through authorised
                service providers called <strong className="text-navy-900">Access Points</strong>.
              </p>
              <p className={P}>A Peppol Access Point acts as a gateway that enables secure document transmission between systems.</p>

              {/* diagram */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-royal-50/60 p-6 sm:p-8">
                <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
                  {[
                    { label: "Your accounting system", icon: Workflow },
                    { label: "Access Point", icon: ShieldCheck, accent: true },
                    { label: "Peppol network", icon: Network },
                  ].map((node, i, arr) => {
                    const Icon = node.icon;
                    return (
                      <div key={node.label} className="flex flex-col items-center gap-3 md:flex-1 md:flex-row">
                        <div
                          className={`flex w-full max-w-[220px] flex-col items-center gap-2 rounded-2xl border p-4 text-center text-sm font-semibold md:w-auto md:flex-none ${
                            node.accent
                              ? "border-transparent bg-gradient-to-br from-royal-600 to-violet-500 text-white shadow-xl shadow-royal-600/30"
                              : "border-slate-200 bg-white text-navy-900"
                          }`}
                        >
                          <Icon className="h-6 w-6" strokeWidth={1.8} />
                          {node.label}
                        </div>
                        {i < arr.length - 1 && (
                          <div className="relative h-8 w-0.5 md:h-0.5 md:w-auto md:flex-1" aria-hidden="true">
                            <svg className="hidden h-2 w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
                              <line x1="0" y1="1" x2="100" y2="1" stroke="#3b6cf5" strokeWidth="2" strokeDasharray="6 6" className="animate-flow" />
                            </svg>
                            <div className="h-full w-full border-l-2 border-dashed border-royal-500 md:hidden" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="mt-8 text-sm font-semibold text-navy-900">These providers handle important tasks such as:</p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {apTasks.map((t) => (
                  <li key={t} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-royal-600" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl border-l-4 border-royal-600 bg-royal-50 px-5 py-4 text-base font-medium text-navy-900">
                In simple terms, the Access Point acts as the bridge between your accounting system and the Peppol network.
              </p>
            </Reveal>

            {/* 5 steps */}
            <div className="mt-14">
              <Reveal>
                <H2 id="exchange">How the System-to-System Exchange Will Work</H2>
                <p className={P}>Once the UK e-invoicing framework is fully implemented, the process will look something like this:</p>
              </Reveal>
              <ol className="relative mt-8 space-y-5">
                <div className="absolute bottom-6 left-6 top-6 w-0.5 bg-gradient-to-b from-royal-600 to-violet-500/30" aria-hidden="true" />
                {steps.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.title}>
                      <Reveal delay={i * 80} className="relative pl-16">
                        <span className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-royal-600 to-violet-500 text-lg font-extrabold text-white shadow-lg shadow-royal-600/30 ring-4 ring-white">
                          {i + 1}
                        </span>
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-xl hover:shadow-royal-600/10">
                          <div className="flex items-center gap-3">
                            <Icon className="h-5 w-5 text-royal-600" strokeWidth={1.9} />
                            <h3 className="text-lg font-bold text-navy-900">
                              <span className="text-royal-600">Step {i + 1} –</span> {s.title}
                            </h3>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{s.text}</p>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
              <Reveal className="mt-6">
                <p className={P}>
                  Because the invoice is structured and machine-readable, it can immediately enter the accounts payable
                  workflow.
                </p>
              </Reveal>
            </div>

            {/* Digital tax */}
            <Reveal className="mt-14">
              <H2 id="digital-tax">Integration With the UK Digital Tax Strategy</H2>
              <p className={P}>
                The e-invoicing initiative is part of the broader digital transformation led by HM Revenue &amp; Customs.
              </p>
              <p className={P}>
                It builds on the foundations established through the Making Tax Digital programme, which already requires
                VAT-registered businesses to maintain digital records and submit tax data electronically.
              </p>
              <p className={P}>
                By combining structured e-invoicing with digital tax reporting, the government aims to create a more
                transparent and efficient tax ecosystem.
              </p>
            </Reveal>

            {/* Benefits */}
            <div className="mt-14">
              <Reveal>
                <H2 id="benefits">Benefits of the UK E-Invoicing Framework</H2>
                <p className={P}>Moving to structured system-to-system invoicing offers several important advantages for businesses.</p>
              </Reveal>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {benefits.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <Reveal key={b.title} delay={i * 80}>
                      <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1.5 hover:border-royal-500/40 hover:shadow-2xl hover:shadow-royal-600/10">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-royal-50 text-royal-600 transition-colors group-hover:bg-gradient-to-br group-hover:from-royal-600 group-hover:to-violet-500 group-hover:text-white">
                          <Icon className="h-6 w-6" strokeWidth={1.8} />
                        </span>
                        <h3 className="mt-4 text-lg font-bold text-navy-900">{b.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.text}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* Prepare */}
            <Reveal className="mt-14">
              <H2 id="prepare">What Businesses Should Do Now</H2>
              <p className={P}>
                Although mandatory e-invoicing will not begin until 2029, businesses should start preparing early.
              </p>
              <p className="mt-6 text-sm font-semibold text-navy-900">Practical steps include:</p>
              <ul className="mt-3 space-y-3">
                {actions.map((a) => (
                  <li key={a} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    {a}
                  </li>
                ))}
              </ul>
              <p className={P}>Early preparation will help avoid rushed implementation closer to the deadline.</p>
            </Reveal>

            {/* Key takeaway */}
            <Reveal className="mt-14">
              <div
                id="takeaway"
                className="relative scroll-mt-24 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-700 p-8 text-white shadow-2xl shadow-royal-600/20 sm:p-10"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-500/30 blur-3xl" aria-hidden="true" />
                <span className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-royal-100">
                  <Lightbulb className="h-4 w-4" /> Key takeaway
                </span>
                <p className="relative mt-4 text-lg leading-relaxed sm:text-xl">
                  The{" "}
                  <Link to="/" className="font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white">
                    UK e-invoicing
                  </Link>{" "}
                  framework will introduce a modern system where invoices move directly between business systems through
                  secure networks such as Peppol.
                </p>
                <p className="relative mt-4 text-base leading-relaxed text-white/80">
                  Instead of emailing PDF invoices, businesses will rely on{" "}
                  <strong className="text-white">structured, automated data exchange</strong> supported by Access Point
                  providers and integrated accounting software.
                </p>
                <p className="relative mt-4 text-base leading-relaxed text-white/80">
                  Understanding this framework now will help businesses transition smoothly before the April 2029 mandate
                  takes effect.
                </p>
              </div>
            </Reveal>

            {/* Coming next */}
            <Reveal className="mt-10">
              <div className="flex flex-col gap-5 rounded-2xl border border-royal-100 bg-royal-50/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <h2 className="text-xl font-extrabold text-navy-900">Coming Next in This Series</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    In the next article, we will explore{" "}
                    <strong className="text-navy-900">
                      the UK e-invoicing timeline and what businesses should do between 2026 and 2029 to prepare for compliance.
                    </strong>
                  </p>
                </div>
                <Link to="/#contact" className="btn-primary shrink-0">
                  Connect for more! <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </article>

          {/* Sticky table of contents */}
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
              <Link to="/#contact" className="btn-primary btn-sm mt-5 w-full">
                Book Now!
              </Link>
            </nav>
          </aside>
        </div>
      </div>
    </>
  );
}

export default WorkEinvoicing;
