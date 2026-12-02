import {
  AlertTriangle, BadgeCheck, Building2, CalendarClock, CheckCircle2, Handshake, Landmark,
  PoundSterling, ShieldCheck, Timer, Users, XCircle, Zap, Bug, ClipboardList, Rocket, Telescope,
} from "lucide-react";
import { ArticleLayout, FeaturedImage, H2, NextUp, P, Reveal, Takeaway } from "./ArticleKit";

const IMAGE =
  "/images/UK-E-Invoicing-Becomes-Mandatory-from-April-2029-What-VAT-Registered-Businesses-Must-Know-01.webp";

const toc = [
  { id: "intro", label: "Overview" },
  { id: "changing", label: "What is changing?" },
  { id: "timeline", label: "Key timeline" },
  { id: "affected", label: "Who is affected?" },
  { id: "why", label: "Why mandatory?" },
  { id: "position", label: "Position before 2029" },
  { id: "now", label: "What to do now" },
  { id: "advantage", label: "Early adoption" },
  { id: "final", label: "Final thoughts" },
];

const validRules = [
  "Be exchanged in a structured, machine-readable format (such as XML or UBL)",
  "Be transmitted directly between accounting systems",
  "Allow automatic processing without manual data entry",
];

const timeline = [
  { date: "January 2026", text: "Collaboration phase begins between government, software providers, and businesses to design the final model." },
  { date: "Budget 2026", text: "Official implementation roadmap will be published, including technical standards." },
  { date: "1 April 2029", text: "Mandatory e-invoicing goes live for all VAT-registered businesses.", highlight: true },
];

const applies = ["All VAT-registered UK businesses", "B2B transactions", "B2G transactions"];

const reasons = [
  { title: "Reduce Processing Costs", text: "Manual invoice processing can cost £5–£15 per invoice. Structured e-invoicing can reduce this to £1–£3.", icon: PoundSterling },
  { title: "Speed Up Payments", text: "Invoices are automatically received and validated, reducing delays and approval bottlenecks.", icon: Zap },
  { title: "Reduce Errors", text: "Manual data entry typically carries error rates of up to 10%. Automation significantly lowers this risk.", icon: Bug },
  { title: "Combat VAT Fraud", text: "Secure digital networks reduce invoice tampering, duplication, and fraud risks.", icon: ShieldCheck },
];

const position = [
  "B2B e-invoicing remains voluntary.",
  "B2G e-invoicing is already mandatory for suppliers to the NHS via Peppol.",
  "VAT-registered businesses must already keep digital records under MTD.",
];

const actions = [
  {
    title: "Review Your Accounting Software",
    icon: ClipboardList,
    text: "Check whether your system (such as Xero, Sage, or QuickBooks) can:",
    list: ["Generate structured XML or UBL invoices", "Receive structured invoices", "Connect to Peppol (directly or via an access point provider)"],
  },
  { title: "Plan a Pilot Phase (2026–2027)", icon: Rocket, text: "Start exchanging structured invoices with selected suppliers before it becomes mandatory." },
  { title: "Monitor the 2026 Roadmap", icon: Telescope, text: "The official standards and technical framework will be confirmed in Budget 2026. Businesses should stay updated on format requirements and compliance rules." },
  { title: "Engage With Suppliers", icon: Handshake, text: "If your suppliers operate in the EU, they may already be preparing for VAT in the Digital Age (ViDA) reforms, which align with structured invoicing models." },
];

const advantages = ["Lower processing costs", "Faster cash flow", "Reduced compliance risk", "Improved audit readiness", "Competitive operational efficiency"];

function Mandatory() {
  return (
    <ArticleLayout
      title="UK E-Invoicing Becomes Mandatory from April 2029: What VAT-Registered Businesses Must Know"
      crumb="Mandatory from 2029"
      meta="Mandate starts 1 April 2029 · 5 min read"
      toc={toc}
    >
      <FeaturedImage src={IMAGE} alt="UK E-Invoicing Becomes Mandatory from April 2029: What VAT-Registered Businesses Must Know" />

      <Reveal className="mt-10">
        <div id="intro" className="scroll-mt-24">
          <p className="text-lg leading-relaxed text-slate-700">
            The UK government has confirmed in the Autumn Budget 2025 that electronic invoicing (e-invoicing) will become
            mandatory for all VAT-registered businesses from <strong className="text-navy-900">1 April 2029</strong>.
          </p>
          <p className={P}>
            This major reform will apply to both Business-to-Business (B2B) and Business-to-Government (B2G)
            transactions and marks a shift from voluntary digital invoicing to a fully structured, system-to-system model.
          </p>
          <p className="mt-6 flex gap-3 rounded-xl border-l-4 border-royal-600 bg-royal-50 px-5 py-4 font-semibold text-navy-900">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" />
            For businesses across the UK, this is not just a technology update &mdash; it is a compliance transformation.
          </p>
        </div>
      </Reveal>

      <Reveal className="mt-14">
        <H2 id="changing">What Is Changing?</H2>
        <p className={P}>
          Currently, many businesses send invoices as PDFs via email. Under the new rules, this will{" "}
          <strong className="text-navy-900">no longer qualify as an e-invoice</strong>.
        </p>
        <h3 className="mt-8 text-xl font-bold text-navy-900">What will count as a valid e-invoice?</h3>
        <p className={P}>An e-invoice must:</p>
        <ul className="mt-4 space-y-3">
          {validRules.map((r) => (
            <li key={r} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 sm:text-base">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />{r}
            </li>
          ))}
        </ul>
        <p className={P}>
          The UK government is expected to align the framework with the Peppol network, which is already used within the
          UK public sector, including the National Health Service (NHS).
        </p>
        <p className={P}>
          This initiative builds upon the foundation created by Making Tax Digital (MTD), introduced by HM Revenue &amp; Customs (HMRC).
        </p>
      </Reveal>

      <div className="mt-14">
        <Reveal><H2 id="timeline">Key Timeline for UK E-Invoicing</H2></Reveal>
        <ol className="relative mt-8 space-y-5">
          <div className="absolute bottom-4 left-[11px] top-4 w-0.5 bg-gradient-to-b from-royal-600 to-violet-500" aria-hidden="true" />
          {timeline.map((t, i) => (
            <li key={t.date}>
              <Reveal delay={i * 100} className="relative pl-10">
                <span className={`absolute left-0 top-5 grid h-6 w-6 place-items-center rounded-full ring-4 ring-white ${t.highlight ? "bg-gradient-to-br from-royal-600 to-violet-500" : "bg-royal-500"}`}>
                  {t.highlight ? <BadgeCheck className="h-4 w-4 text-white" /> : <span className="h-2 w-2 rounded-full bg-white" />}
                </span>
                <div className={`rounded-2xl border p-5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-royal-600/10 ${t.highlight ? "border-royal-500/40 bg-gradient-to-br from-royal-50 to-white" : "border-slate-200 bg-white"}`}>
                  <p className="flex items-center gap-2 text-sm font-bold text-royal-600"><CalendarClock className="h-4 w-4" />{t.date}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">{t.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="mt-14">
        <H2 id="affected">Who Will Be Affected?</H2>
        <p className={P}>The mandate applies to:</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {applies.map((a, i) => {
            const Icon = [Building2, Users, Landmark][i];
            return (
              <li key={a} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-navy-900">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-royal-50 text-royal-600"><Icon className="h-5 w-5" /></span>
                {a}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <XCircle className="h-5 w-5 shrink-0 text-slate-400" /> It does not apply to non-VAT registered businesses.
        </p>
      </Reveal>

      <div className="mt-14">
        <Reveal><H2 id="why">Why Is the UK Introducing Mandatory E-Invoicing?</H2><p className={P}>The reform is designed to:</p></Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <Reveal key={r.title} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1.5 hover:border-royal-500/40 hover:shadow-2xl hover:shadow-royal-600/10">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-royal-50 text-royal-600 transition-colors group-hover:bg-gradient-to-br group-hover:from-royal-600 group-hover:to-violet-500 group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <span className="text-3xl font-extrabold text-royal-100">{i + 1}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy-900">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Reveal className="mt-14">
        <H2 id="position">Current Position Before 2029</H2>
        <p className={P}>At present:</p>
        <ul className="mt-4 space-y-3">
          {position.map((p) => (
            <li key={p} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 sm:text-base">
              <Timer className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" />{p}
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-xl border-l-4 border-royal-600 bg-royal-50 px-5 py-4 font-medium text-navy-900">
          This means the infrastructure groundwork is already in place.
        </p>
      </Reveal>

      <div className="mt-14">
        <Reveal>
          <H2 id="now">What Should Businesses Do Now?</H2>
          <p className={P}>Although 2029 may seem far away, early preparation will reduce cost and disruption.</p>
        </Reveal>
        <div className="mt-6 space-y-4">
          {actions.map((a, i) => {
            const Icon = a.icon;
            return (
              <Reveal key={a.title} delay={i * 70}>
                <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-royal-500/40 hover:shadow-xl hover:shadow-royal-600/10 sm:p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-royal-600 to-violet-500 text-white shadow-lg shadow-royal-600/30">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy-900"><span className="text-royal-600">{i + 1}.</span> {a.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">{a.text}</p>
                    {a.list && (
                      <ul className="mt-3 space-y-2">
                        {a.list.map((l) => (
                          <li key={l} className="flex items-start gap-2 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />{l}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Reveal className="mt-14">
        <H2 id="advantage">Strategic Advantage of Early Adoption</H2>
        <p className={P}>Businesses that move early will benefit from:</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {advantages.map((a) => (
            <li key={a} className="inline-flex items-center gap-2 rounded-full border border-royal-100 bg-royal-50 px-4 py-2 text-sm font-semibold text-royal-700">
              <CheckCircle2 className="h-4 w-4" />{a}
            </li>
          ))}
        </ul>
        <p className="mt-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          Waiting until 2029 may result in rushed implementation, higher costs, and compliance risk.
        </p>
      </Reveal>

      <Takeaway id="final">
        <h2 id="final-heading" className="text-xl font-extrabold text-white">Final Thoughts</h2>
        <p>The UK&rsquo;s move to mandatory e-invoicing represents a significant step toward a fully digital tax system. For VAT-registered businesses, preparation should begin now.</p>
        <p className="text-base text-white/80">By reviewing systems, engaging suppliers, and monitoring upcoming guidance from HMRC, businesses can turn this compliance requirement into a strategic opportunity.</p>
        <p className="text-base text-white/80">The 2029 deadline is fixed &mdash; but how smoothly your transition happens depends on the actions you take today.</p>
      </Takeaway>

      <NextUp title="Ready to prepare?">
        Talk to our e-invoicing specialists about system integration, Peppol connectivity and compliance readiness.
      </NextUp>
    </ArticleLayout>
  );
}

export default Mandatory;
