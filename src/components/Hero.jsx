import { Link } from "react-router-dom";

// Angles are measured from straight-up; all stay within +/-65deg so that, with the
// sway animation, logos always remain on the visible upper arc.
const outerRing = [
  { name: "Accounting", src: "/images/accounting.png", angle: -60 },
  { name: "Odoo", src: "/images/odoo.png", angle: -20 },
  { name: "Shopify", src: "/images/shopify.png", angle: 22 },
  { name: "Tally", src: "/images/tally.png", angle: 62 },
];
const innerRing = [
  { name: "Xero", src: "/images/xero.png", angle: -42 },
  { name: "QuickBooks", src: "/images/quickbooks.png", angle: 6 },
  { name: "Sage", src: "/images/sage.png", angle: 48 },
];

const stats = [
  { value: "2029", label: "Mandate year" },
  { value: "5-corner", label: "Peppol-style model" },
  { value: "ISO 27001", label: "Certified security" },
  { value: "CMMI 3", label: "Process maturity" },
];

// floating background icons: [position classes, delay, icon path]
const floaters = [
  { pos: "left-[6%] top-[26%]", delay: "0s", d: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z" }, // lock
  { pos: "right-[7%] top-[20%]", delay: "1s", d: "m5 12 4 4 10-10" }, // check
  { pos: "left-[16%] top-[56%]", delay: "2s", d: "M7 3h7l4 4v14H7zM14 3v4h4" }, // doc
  { pos: "right-[14%] top-[52%]", delay: "1.5s", d: "M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" }, // shield
];

function Circuit() {
  return (
    <svg className="absolute inset-0 h-full w-full text-royal-500/[0.13]" aria-hidden="true">
      <defs>
        <pattern id="circuit" width="180" height="180" patternUnits="userSpaceOnUse">
          <path d="M0 40h60l30 30h90M60 0v40M120 180v-50l30-30h30M0 130h40l30 30v20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="40" r="3.5" fill="currentColor" />
          <circle cx="90" cy="70" r="3.5" fill="currentColor" />
          <circle cx="150" cy="100" r="3.5" fill="currentColor" />
          <circle cx="40" cy="130" r="3.5" fill="currentColor" />
        </pattern>
        <radialGradient id="circuit-fade" cx="50%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#fff" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
      <rect width="100%" height="100%" fill="url(#circuit-fade)" />
    </svg>
  );
}

function OrbitItem({ item }) {
  return (
    <div
      className="absolute left-0 top-0"
      style={{ transform: `rotate(${item.angle}deg) translateY(calc(var(--rr) * -1))` }}
    >
      <div style={{ transform: `rotate(${-item.angle}deg)` }}>
        {/* the animated child cancels the ring's sway so logos stay upright */}
        <div className="orbit-upright -ml-[var(--s)] -mt-[var(--s)] grid h-[calc(var(--s)*2)] w-[calc(var(--s)*2)] place-items-center rounded-2xl border border-slate-100 bg-white p-2 shadow-lg shadow-royal-600/10 transition-transform duration-300 hover:scale-110 sm:p-2.5">
          <img src={item.src} alt={item.name} className="max-h-full max-w-full object-contain" loading="lazy" />
        </div>
      </div>
    </div>
  );
}

function Ring({ items, radius, ringClass, swayClass, upClass }) {
  return (
    <div className={`absolute left-0 top-0 ${swayClass}`} style={{ "--rr": radius }}>
      <div className={`absolute -left-[var(--rr)] -top-[var(--rr)] h-[calc(var(--rr)*2)] w-[calc(var(--rr)*2)] rounded-full border border-dashed ${ringClass}`} />
      <div className={upClass}>
        {items.map((i) => (
          <OrbitItem key={i.name} item={i} />
        ))}
      </div>
    </div>
  );
}

function Orbits() {
  return (
    <div
      className="relative mx-auto mt-10 h-[calc(var(--r)+var(--s)+84px)] w-full max-w-4xl overflow-hidden [--r:140px] [--s:22px] [mask-image:linear-gradient(to_bottom,#000_88%,transparent)] sm:[--r:210px] sm:[--s:28px] lg:[--r:300px] lg:[--s:36px]"
      aria-label="Supported integrations"
    >
      {/* orbit centre: sits just above the bottom so the emblem is fully visible */}
      <div className="absolute bottom-[52px] left-1/2 h-0 w-0">
        <Ring
          items={outerRing}
          radius="var(--r)"
          ringClass="border-royal-500/40"
          swayClass="animate-sway"
          upClass="[&_.orbit-upright]:animate-sway-rev"
        />
        <Ring
          items={innerRing}
          radius="calc(var(--r) * 0.66)"
          ringClass="border-royal-500/30"
          swayClass="animate-sway-rev-slow"
          upClass="[&_.orbit-upright]:animate-sway-slow"
        />
        {/* centre emblem */}
        <div className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 animate-ping-slow rounded-full bg-royal-500/25" />
          <div className="relative grid h-24 w-24 place-items-center rounded-full border border-royal-100 bg-white shadow-xl shadow-royal-600/20 sm:h-28 sm:w-28">
            <img src="/images/rishvi-symbol-only.png" alt="Rishvi" className="h-14 w-14 object-contain sm:h-16 sm:w-16" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-royal-50/60 to-white">
      <Circuit />
      <div className="pointer-events-none absolute left-1/2 top-40 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />

      {floaters.map((f) => (
        <span
          key={f.pos}
          style={{ animationDelay: f.delay }}
          className={`absolute hidden h-11 w-11 animate-float place-items-center rounded-xl border border-royal-100 bg-white text-royal-500 shadow-md shadow-royal-600/10 md:grid ${f.pos}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={f.d} />
          </svg>
        </span>
      ))}

      <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16 lg:pt-20">
        <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-royal-100 bg-white/80 px-4 py-1.5 text-xs font-semibold text-royal-600 shadow-sm sm:text-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-royal-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-royal-600" />
          </span>
          UK E-Invoicing Mandate 2029
        </span>

        <h1 className="mt-6 animate-fade-up text-4xl font-extrabold leading-[1.1] tracking-tight text-navy-900 [animation-delay:120ms] sm:text-5xl lg:text-7xl">
          UK E-Invoicing is Coming.
          <span className="mt-1 block animate-gradient bg-gradient-to-r from-royal-600 via-violet-500 to-royal-500 bg-[length:200%_auto] bg-clip-text pb-2 text-transparent">
            Is Your Business Ready?
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-slate-600 [animation-delay:240ms] sm:text-lg">
          The UK is moving toward structured electronic invoicing as part of its digital tax
          transformation. We help businesses prepare their systems, workflows and integrations to
          support compliant e-invoicing before upcoming regulatory changes.
        </p>

        <div className="mt-8 flex animate-fade-up flex-col items-center justify-center gap-3 [animation-delay:360ms] sm:flex-row">
          <Link
            to="/contact"
            className="btn-primary group relative w-full overflow-hidden sm:w-auto"
          >
            <span className="absolute inset-y-0 left-0 w-1/4 animate-shine bg-white/25" aria-hidden="true" />
            <span className="relative">Book a Consultation</span>
            <svg viewBox="0 0 20 20" className="relative h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10h12m0 0-4-4m4 4-4 4" />
            </svg>
          </Link>
          <Link
            to="/#why-us"
            className="btn-outline w-full sm:w-auto"
          >
            Learn About UK e-Invoicing
          </Link>
        </div>

        <div className="animate-fade-up [animation-delay:480ms]">
          <Orbits />
        </div>
      </div>

      {/* stats */}
      <div className="relative mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:pb-24">
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-xl shadow-royal-600/5 backdrop-blur-sm md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              style={{ animationDelay: `${600 + i * 100}ms` }}
              className="animate-fade-up border-slate-100 p-5 text-left transition-colors hover:bg-royal-50/60 sm:p-6 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0 [&:not(:nth-child(2n))]:border-r md:[&:not(:nth-child(2n))]:border-r md:[&:not(:last-child)]:border-r"
            >
              <dd className="text-2xl font-bold text-royal-600 sm:text-3xl">{s.value}</dd>
              <dt className="mt-1 text-sm text-slate-500">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Hero;
