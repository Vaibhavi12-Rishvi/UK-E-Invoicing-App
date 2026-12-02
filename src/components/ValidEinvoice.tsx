import { CheckCircle2, FileCode2, FileText, Network, Send, Inbox, ShieldCheck, Workflow, XCircle, TrendingDown, Gauge, Bug, Lock, Landmark } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArticleLayout, H2, NextUp, P, Reveal, Takeaway } from "./ArticleKit";

const toc = [
  { id: "intro", label: "PDFs don't count" },
  { id: "what-is", label: "What is an e-invoice?" },
  { id: "pdf", label: "Why PDF isn't compliant" },
  { id: "compare", label: "Structured vs unstructured" },
  { id: "format", label: "Which format will the UK use?" },
  { id: "how", label: "How it will work" },
  { id: "businesses", label: "What it means for you" },
  { id: "why", label: "Why the UK is moving" },
  { id: "takeaway", label: "Key takeaway" },
];

const eInvoiceTraits = [
  "Is created in a machine-readable format (such as XML or UBL)",
  "Is transmitted directly between accounting systems",
  "Can be automatically processed without manual data entry",
];
const pdfProblems = [
  "Requires manual data entry into accounting software",
  "Cannot be automatically validated",
  "Increases risk of human error",
  "Does not enable full automation",
];
const unstructured = ["Sent by email", "Data is visually readable but not machine-readable", "Requires manual processing", "Higher error rate", "Slower approval cycle"];
const structured = ["Sent system-to-system", "Machine-readable data format", "Automatically imported into accounts payable system", "Validated instantly", "Faster processing and payment"];

const formats: { label: string; icon: LucideIcon }[] = [
  { label: "XML-based invoice structures", icon: FileCode2 },
  { label: "UBL (Universal Business Language)", icon: Workflow },
  { label: "Integration through Peppol Access Points", icon: Network },
];

const steps: { text: string; icon: LucideIcon }[] = [
  { text: "The supplier creates an invoice in structured XML format.", icon: FileCode2 },
  { text: "The invoice is transmitted via a secure network (likely Peppol).", icon: Send },
  { text: "The buyer's accounting system automatically receives the invoice.", icon: Inbox },
  { text: "Data is validated instantly.", icon: ShieldCheck },
  { text: "Approval workflow begins automatically.", icon: CheckCircle2 },
];

const capabilities = ["Generate structured invoices", "Receive structured invoices", "Connect to a compliant exchange network"];

const objectives: { title: string; icon: LucideIcon }[] = [
  { title: "Reduce processing costs by up to 60–80%", icon: TrendingDown },
  { title: "Improve payment speeds", icon: Gauge },
  { title: "Reduce manual data entry errors", icon: Bug },
  { title: "Strengthen VAT compliance", icon: Landmark },
  { title: "Combat invoice fraud", icon: Lock },
];

const mustBe = ["Structured", "Machine-readable", "System-to-system transmitted", "Automatically processable"];

function ValidEinvoice() {
  return (
    <ArticleLayout
      title="What Is a Valid E-Invoice in the UK? Why PDF Invoices Will Not Be Compliant from 2029"
      crumb="Valid e-invoice"
      meta="Mandate starts 1 April 2029 · 5 min read"
      toc={toc}
    >
      {/* Hero card (no photo supplied for this article) */}
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-600 p-8 text-white shadow-xl shadow-royal-600/15 sm:p-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-violet-500/30 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-8 sm:grid-cols-2">
            <div className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur">
              <div className="flex items-center gap-2 text-sm font-semibold text-rose-300"><XCircle className="h-5 w-5" /> invoice.pdf</div>
              <p className="mt-2 text-xs text-white/70">Emailed attachment · needs re-keying</p>
            </div>
            <div className="rounded-xl border border-emerald-300/30 bg-emerald-400/10 p-5 backdrop-blur">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300"><CheckCircle2 className="h-5 w-5" /> invoice.xml (UBL)</div>
              <p className="mt-2 text-xs text-white/70">System-to-system · validated instantly</p>
            </div>
          </div>
          <p className="relative mt-6 text-lg font-bold sm:text-2xl">A PDF sent by email is not an e-invoice.</p>
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <div id="intro" className="scroll-mt-24 rounded-2xl border border-royal-100 bg-royal-50/70 p-6">
          <p className="text-lg leading-relaxed text-slate-700">
            Following the Autumn Budget 2025 announcement, the UK government confirmed that mandatory e-invoicing will
            apply to <strong className="text-navy-900">all VAT-registered businesses from 1 April 2029</strong>.
          </p>
          <p className={P}>
            One of the biggest misconceptions is that sending a PDF invoice by email counts as e-invoicing.{" "}
            <strong className="text-navy-900">It does not.</strong>
          </p>
          <p className={P}>
            From 2029, a valid e-invoice must follow a structured, machine-readable format and be exchanged
            system-to-system. Simply emailing a PDF or Word document will not meet compliance requirements.
          </p>
          <p className={P}>This article explains what qualifies as a valid e-invoice in the UK and what businesses must prepare for.</p>
        </div>
      </Reveal>

      <Reveal className="mt-14">
        <H2 id="what-is">What Is an E-Invoice?</H2>
        <p className={P}>An e-invoice is not just a digital invoice. It is a structured electronic document that:</p>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {eInvoiceTraits.map((t) => (
            <li key={t} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 transition-all hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-lg hover:shadow-royal-600/10">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" />{t}
            </li>
          ))}
        </ul>
        <p className={P}>This approach eliminates the need for retyping invoice data and reduces errors significantly.</p>
        <p className={P}>The UK framework is expected to align with the Peppol network, which already supports public sector invoicing.</p>
      </Reveal>

      <Reveal className="mt-14">
        <H2 id="pdf">Why a PDF Invoice Is Not Compliant</H2>
        <p className={P}>A PDF is considered an unstructured document. Although it is digital, it:</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {pdfProblems.map((t) => (
            <li key={t} className="flex gap-3 rounded-xl border border-rose-100 bg-rose-50/60 p-4 text-sm text-slate-700">
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />{t}
            </li>
          ))}
        </ul>
        <p className={P}>
          Under the 2029 mandate, only structured invoices that allow automated system processing will qualify.
          Businesses currently emailing invoices as PDFs will need to upgrade their processes.
        </p>
      </Reveal>

      <Reveal className="mt-14">
        <H2 id="compare">Structured vs Unstructured Invoices: What&rsquo;s the Difference?</H2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"><FileText className="h-4 w-4" /> Unstructured</span>
            <h3 className="mt-2 text-lg font-bold text-navy-900">PDF / Word</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {unstructured.map((t) => <li key={t} className="flex gap-2"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />{t}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-royal-500/30 bg-gradient-to-br from-royal-50 to-white p-6 shadow-lg shadow-royal-600/10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-royal-600"><FileCode2 className="h-4 w-4" /> Structured</span>
            <h3 className="mt-2 text-lg font-bold text-navy-900">E-Invoice (XML / UBL)</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {structured.map((t) => <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />{t}</li>)}
            </ul>
          </div>
        </div>
        <p className={P}>Structured invoicing allows software to &ldquo;understand&rdquo; the invoice data without human involvement.</p>
      </Reveal>

      <Reveal className="mt-14">
        <H2 id="format">What Format Will the UK Use?</H2>
        <p className={P}>The government will publish final technical standards in Budget 2026. However, the likely format will include:</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {formats.map(({ label, icon: Icon }) => (
            <li key={label} className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-5 text-center text-sm font-semibold text-navy-900 transition-all hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-lg hover:shadow-royal-600/10">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-50 text-royal-600"><Icon className="h-5 w-5" strokeWidth={1.9} /></span>
              {label}
            </li>
          ))}
        </ul>
        <p className={P}>
          The National Health Service already requires suppliers to submit invoices via Peppol, demonstrating that the
          infrastructure is operational. This transition also builds on the foundation created by Making Tax Digital,
          implemented by HM Revenue &amp; Customs.
        </p>
      </Reveal>

      <div className="mt-14">
        <Reveal>
          <H2 id="how">How a Compliant E-Invoice Will Work (From 2029)</H2>
        </Reveal>
        <ol className="relative mt-8 space-y-4">
          <div className="absolute bottom-6 left-6 top-6 w-0.5 bg-gradient-to-b from-royal-600 to-violet-500/30" aria-hidden="true" />
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.text}>
                <Reveal delay={i * 80} className="relative pl-16">
                  <span className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-royal-600 to-violet-500 text-lg font-extrabold text-white shadow-lg shadow-royal-600/30 ring-4 ring-white">{i + 1}</span>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-xl hover:shadow-royal-600/10 sm:p-5">
                    <Icon className="h-5 w-5 shrink-0 text-royal-600" strokeWidth={1.9} />
                    <p className="text-sm font-medium text-navy-900 sm:text-base">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
        <Reveal className="mt-6">
          <p className="rounded-xl border-l-4 border-royal-600 bg-royal-50 px-5 py-4 font-semibold text-navy-900">
            No manual entry. No rekeying. No email attachments.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <H2 id="businesses">What This Means for Businesses</H2>
        <p className={P}>If your business is VAT-registered, you must ensure your accounting system can:</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />{c}
            </li>
          ))}
        </ul>
        <p className={P}>
          Popular accounting systems such as Xero, Sage, and QuickBooks are expected to enhance functionality before
          2029, but businesses should verify compatibility early. Waiting until the final deadline may result in rushed
          implementation and higher costs.
        </p>
      </Reveal>

      <div className="mt-14">
        <Reveal>
          <H2 id="why">Why the UK Is Moving to Structured E-Invoicing</H2>
          <p className={P}>The objectives are clear:</p>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {objectives.map((o, i) => {
            const Icon = o.icon;
            return (
              <Reveal key={o.title} delay={i * 70}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1.5 hover:border-royal-500/40 hover:shadow-2xl hover:shadow-royal-600/10">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-50 text-royal-600 transition-colors group-hover:bg-gradient-to-br group-hover:from-royal-600 group-hover:to-violet-500 group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-navy-900 sm:text-base">{o.title}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal>
          <p className={P}>Structured digital exchange significantly reduces tampering and duplication risks compared to email-based invoices.</p>
        </Reveal>
      </div>

      <Takeaway>
        <p><strong className="text-white">From 1 April 2029, a PDF sent by email will not qualify as an e-invoice in the UK.</strong></p>
        <p className="text-base text-white/80">A valid e-invoice must be:</p>
        <ul className="grid gap-2 text-base sm:grid-cols-2">
          {mustBe.map((m) => <li key={m} className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />{m}</li>)}
        </ul>
        <p className="text-base text-white/80">Businesses should start reviewing their systems now to ensure readiness before the mandate becomes compulsory.</p>
      </Takeaway>

      <NextUp title="Coming Next in This Series">
        In our next article, we will explain{" "}
        <strong className="text-navy-900">how the UK e-invoicing framework is expected to work, including Peppol Access Points and system integration requirements.</strong>{" "}
        Stay tuned!
      </NextUp>
    </ArticleLayout>
  );
}

export default ValidEinvoice;
